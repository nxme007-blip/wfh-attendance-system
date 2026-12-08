const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw5d-ueU4VKS2vdGv_ynf25F7lQoxP1QbFOXy7cFivYlQEDrAmywiw_jAc9PMphb10T/exec';
const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1Afzw_VLVZu8d4s32S86LIC2CIguu6ebgvhdAvFj2u98/edit?gid=422064014#gid=422064014';

let wfhRecords = [];
let scanRecords = [];
let unifiedRecords = [];
let activeTab = 'unified';
let currentVisibleRows = [];

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// ตัดคำนำหน้าชื่อออกชั่วคราวตอนจับคู่ เพื่อให้ "นางสาวธิดารัตน์..." จับคู่กับ "ธิดารัตน์..." ได้แม่นยำ
function normalizePersonName(name) {
    return String(name || '')
        .replace(/^(ว่าที่ร้อยตรี|ว่าที่\s*ร\.ต\.|ดร\.|นพ\.|พญ\.|นาย|นางสาว|นาง|น\.ส\.)\s*/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function initPageBasics() {
    const sheetBtn = document.getElementById('btnOpenSheet');
    if (sheetBtn) sheetBtn.href = GOOGLE_SHEET_URL;

    const footerYear = document.getElementById('footerYear');
    if (footerYear) {
        footerYear.textContent = new Intl.DateTimeFormat('th-TH', {
            timeZone: 'Asia/Bangkok',
            year: 'numeric'
        }).format(new Date());
    }
}

function buildUnifiedRecords(wfhList, scanList) {
    const map = new Map();

    wfhList.forEach(item => {
        const cleanName = normalizePersonName(item.fullname);
        const dateKey = String(item.record_date || '').trim();
        const key = `${cleanName}||${dateKey}`;

        if (!map.has(key)) {
            map.set(key, {
                department: item.department || '-',
                fullname: item.fullname || '-',
                date: dateKey || '-',
                wfh_type: item.work_type || '-',
                duty_type: item.duty_type || '-',
                wfh_time: item.record_time || '-',
                scan_in: '-',
                scan_out: '-',
                hasWfh: true,
                hasScan: false
            });
        } else {
            const existing = map.get(key);
            existing.wfh_type = item.work_type || existing.wfh_type;
            existing.duty_type = item.duty_type || existing.duty_type;
            existing.wfh_time = item.record_time || existing.wfh_time;
            existing.hasWfh = true;
        }
    });

    scanList.forEach(item => {
        const cleanName = normalizePersonName(item.fullname);
        const dateKey = String(item.scan_date || '').trim();
        const key = `${cleanName}||${dateKey}`;

        if (!map.has(key)) {
            map.set(key, {
                department: item.scan_group || '-',
                fullname: item.fullname || '-',
                date: dateKey || '-',
                wfh_type: '-',
                duty_type: '-',
                wfh_time: '-',
                scan_in: item.time_in || '-',
                scan_out: item.time_out || '-',
                hasWfh: false,
                hasScan: true
            });
        } else {
            const existing = map.get(key);
            existing.scan_in = item.time_in || existing.scan_in;
            existing.scan_out = item.time_out || existing.scan_out;
            existing.hasScan = true;
        }
    });

    return Array.from(map.values()).map(row => {
        let statusBadge = '';
        let statusText = '';

        if (row.hasScan && row.hasWfh) {
            statusBadge = '<span class="badge bg-warning text-dark">สแกนนิ้ว + แจ้ง WFH/ราชการ</span>';
            statusText = 'สแกนนิ้ว + แจ้ง WFH/ราชการ';
        } else if (row.hasScan) {
            statusBadge = '<span class="badge bg-success">เข้าสำนักงาน (สแกนนิ้ว)</span>';
            statusText = 'เข้าสำนักงาน (สแกนนิ้ว)';
        } else {
            statusBadge = '<span class="badge bg-primary">ปฏิบัติงาน WFH / ไปราชการ</span>';
            statusText = 'ปฏิบัติงาน WFH / ไปราชการ';
        }

        return { ...row, statusBadge, statusText };
    });
}

function updateSummaryCards() {
    const allDepts = new Set([
        ...wfhRecords.map(r => (r.department || '').trim()),
        ...scanRecords.map(r => (r.scan_group || '').trim())
    ].filter(Boolean));

    const allPeople = new Set([
        ...wfhRecords.map(r => normalizePersonName(r.fullname)),
        ...scanRecords.map(r => normalizePersonName(r.fullname))
    ].filter(Boolean));

    document.getElementById('statWfhCount').textContent = wfhRecords.length.toLocaleString('th-TH');
    document.getElementById('statScanCount').textContent = scanRecords.length.toLocaleString('th-TH');
    document.getElementById('statDeptCount').textContent = allDepts.size.toLocaleString('th-TH');
    document.getElementById('statStaffCount').textContent = allPeople.size.toLocaleString('th-TH');

    const select = document.getElementById('filterDepartment');
    const currentVal = select.value;
    select.innerHTML = '<option value="">-- ทุกกลุ่มงาน --</option>';
    [...allDepts].sort().forEach(dept => {
        const opt = document.createElement('option');
        opt.value = dept;
        opt.textContent = dept;
        if (dept === currentVal) opt.selected = true;
        select.appendChild(opt);
    });
}

function renderActiveView() {
    const keyword = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
    const dept = (document.getElementById('filterDepartment')?.value || '').trim();
    const dateFilter = (document.getElementById('filterDate')?.value || '').trim().toLowerCase();

    const thead = document.getElementById('recordsTableHead');
    const tbody = document.getElementById('recordsTableBody');
    const titleEl = document.getElementById('tableTitle');
    const badgeEl = document.getElementById('tableCountBadge');

    if (activeTab === 'unified') {
        titleEl.innerHTML = '<i class="bi bi-layers-fill me-2 text-primary"></i>ตารางเปรียบเทียบสถานะการปฏิบัติงาน (WFH + สแกนนิ้ว)';
        thead.innerHTML = `
            <tr>
                <th class="ps-3">ลำดับ</th>
                <th>กลุ่มงาน</th>
                <th>ชื่อ-สกุล</th>
                <th>วันที่</th>
                <th>สถานะรวม</th>
                <th>สแกนเข้า - ออก</th>
                <th>รูปแบบ WFH / ปฏิบัติราชการ</th>
                <th class="pe-3">เวลาบันทึก WFH</th>
            </tr>
        `;

        const filtered = unifiedRecords.filter(r => {
            const matchName = !keyword || String(r.fullname).toLowerCase().includes(keyword);
            const matchDept = !dept || String(r.department).trim() === dept;
            const matchDate = !dateFilter || String(r.date).toLowerCase().includes(dateFilter);
            return matchName && matchDept && matchDate;
        });

        currentVisibleRows = filtered;
        badgeEl.textContent = `${filtered.length.toLocaleString('th-TH')} รายการ`;

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="8" class="text-center py-5 text-muted">ไม่พบข้อมูลที่ตรงกับเงื่อนไข</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map((r, i) => `
            <tr>
                <td class="ps-3 fw-semibold">${i + 1}</td>
                <td>${escapeHtml(r.department)}</td>
                <td class="fw-semibold text-dark">${escapeHtml(r.fullname)}</td>
                <td>${escapeHtml(r.date)}</td>
                <td>${r.statusBadge}</td>
                <td class="fw-semibold text-success">${escapeHtml(r.scan_in)} - ${escapeHtml(r.scan_out)}</td>
                <td>${escapeHtml(r.wfh_type)} ${r.duty_type !== '-' ? `<div class="text-muted">${escapeHtml(r.duty_type)}</div>` : ''}</td>
                <td class="pe-3">${escapeHtml(r.wfh_time)}</td>
            </tr>
        `).join('');

    } else if (activeTab === 'wfh') {
        titleEl.innerHTML = '<i class="bi bi-laptop me-2 text-primary"></i>รายการบันทึกเวลา WFH / ปฏิบัติราชการทั้งหมด';
        thead.innerHTML = `
            <tr>
                <th class="ps-3">ลำดับ</th>
                <th>รหัสรายการ</th>
                <th>กลุ่มงาน</th>
                <th>ชื่อ-สกุล</th>
                <th>ประเภทการปฏิบัติงาน</th>
                <th>ประเภทการปฏิบัติราชการ</th>
                <th>วันที่บันทึก</th>
                <th class="pe-3">เวลาบันทึก</th>
            </tr>
        `;

        const filtered = wfhRecords.filter(r => {
            const matchName = !keyword || String(r.fullname || '').toLowerCase().includes(keyword) || String(r.id || '').toLowerCase().includes(keyword);
            const matchDept = !dept || String(r.department || '').trim() === dept;
            const matchDate = !dateFilter || String(r.record_date || '').toLowerCase().includes(dateFilter);
            return matchName && matchDept && matchDate;
        });

        currentVisibleRows = filtered;
        badgeEl.textContent = `${filtered.length.toLocaleString('th-TH')} รายการ`;

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="8" class="text-center py-5 text-muted">ไม่พบข้อมูลบันทึก WFH</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map((r, i) => `
            <tr>
                <td class="ps-3 fw-semibold">${i + 1}</td>
                <td class="font-prompt text-primary fw-semibold">${escapeHtml(r.id)}</td>
                <td>${escapeHtml(r.department)}</td>
                <td class="fw-semibold text-dark">${escapeHtml(r.fullname)}</td>
                <td>${escapeHtml(r.work_type)}</td>
                <td>${escapeHtml(r.duty_type)}</td>
                <td>${escapeHtml(r.record_date)}</td>
                <td class="pe-3">${escapeHtml(r.record_time)}</td>
            </tr>
        `).join('');

    } else if (activeTab === 'scan') {
        titleEl.innerHTML = '<i class="bi bi-fingerprint me-2 text-success"></i>ข้อมูลสแกนนิ้วมือ (FingerScan_Records)';
        thead.innerHTML = `
            <tr>
                <th class="ps-3">ลำดับ</th>
                <th>วันที่สแกน</th>
                <th>กลุ่มงาน</th>
                <th>ชื่อ-สกุล</th>
                <th>เวลาเข้า</th>
                <th>เวลาออก</th>
                <th class="pe-3">หมายเหตุ</th>
            </tr>
        `;

        const filtered = scanRecords.filter(r => {
            const matchName = !keyword || String(r.fullname || '').toLowerCase().includes(keyword);
            const matchDept = !dept || String(r.scan_group || '').trim() === dept;
            const matchDate = !dateFilter || String(r.scan_date || '').toLowerCase().includes(dateFilter);
            return matchName && matchDept && matchDate;
        });

        currentVisibleRows = filtered;
        badgeEl.textContent = `${filtered.length.toLocaleString('th-TH')} รายการ`;

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center py-5 text-muted">ยังไม่มีข้อมูลในแท็บ FingerScan_Records (สามารถนำข้อมูลมาวางในชีตได้ทันที)</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map((r, i) => `
            <tr>
                <td class="ps-3 fw-semibold">${i + 1}</td>
                <td>${escapeHtml(r.scan_date)}</td>
                <td>${escapeHtml(r.scan_group)}</td>
                <td class="fw-semibold text-dark">${escapeHtml(r.fullname)}</td>
                <td class="text-success fw-semibold">${escapeHtml(r.time_in)}</td>
                <td class="text-danger fw-semibold">${escapeHtml(r.time_out)}</td>
                <td class="pe-3">${escapeHtml(r.note || '-')}</td>
            </tr>
        `).join('');
    }
}

async function loadAllDashboardData() {
    const tbody = document.getElementById('recordsTableBody');
    if (tbody) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-5 text-muted">กำลังดึงข้อมูลจากฐานข้อมูล...</td></tr>';
    }

    try {
        const res = await fetch(`${GAS_WEB_APP_URL}?action=getAllData`);
        const data = await res.json();

        if (!data || data.status !== 'success') {
            throw new Error(data && data.message ? data.message : 'ไม่สามารถดึงข้อมูลได้');
        }

        wfhRecords = Array.isArray(data.records) ? data.records : [];
        scanRecords = Array.isArray(data.scanRecords) ? data.scanRecords : [];
        unifiedRecords = buildUnifiedRecords(wfhRecords, scanRecords);

        updateSummaryCards();
        renderActiveView();
    } catch (err) {
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="8" class="text-center py-5 text-danger">เกิดข้อผิดพลาด: ${escapeHtml(err.message)}</td></tr>`;
        }
    }
}

function exportCurrentTabToCsv() {
    if (!currentVisibleRows.length) {
        Swal.fire({
            icon: 'info',
            title: 'ไม่มีข้อมูลสำหรับส่งออก',
            confirmButtonText: 'ตกลง',
            confirmButtonColor: '#0f294a'
        });
        return;
    }

    const keys = Object.keys(currentVisibleRows[0]).filter(k => k !== 'statusBadge' && k !== 'hasWfh' && k !== 'hasScan');
    const csvLines = [
        keys.join(','),
        ...currentVisibleRows.map(row => keys.map(k => `"${String(row[k] || '').replace(/"/g, '""')}"`).join(','))
    ];

    const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Attendance_${activeTab}_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', () => {
    initPageBasics();
    loadAllDashboardData();

    document.querySelectorAll('#viewTabs button[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#viewTabs button[data-tab]').forEach(b => {
                b.classList.remove('active');
                b.classList.add('bg-white', 'border', 'text-dark');
            });
            btn.classList.add('active');
            btn.classList.remove('bg-white', 'border', 'text-dark');
            activeTab = btn.getAttribute('data-tab');
            renderActiveView();
        });
    });

    document.getElementById('btnRefreshData')?.addEventListener('click', loadAllDashboardData);
    document.getElementById('btnExportCsv')?.addEventListener('click', exportCurrentTabToCsv);
    document.getElementById('searchInput')?.addEventListener('input', renderActiveView);
    document.getElementById('filterDepartment')?.addEventListener('change', renderActiveView);
    document.getElementById('filterDate')?.addEventListener('input', renderActiveView);
});