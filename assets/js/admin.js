const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzQgsA5UW5SpkDTFbhJ9zxFPFQE65TtpR-oxZER8ccAJgrbEdSRbR097fVVb6vmHVz6/exec';
const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1Afzw_VLVZu8d4s32S86LIC2CIguu6ebgvhdAvFj2u98/edit?gid=422064014#gid=422064014';

const TARGET_DEPARTMENTS = [
    'กลุ่มบริหารทั่วไป',
    'กลุ่มพัฒนาองค์กร',
    'กลุ่มยุทธศาสตร์และแผนงาน',
    'กลุ่มพัฒนานวัตกรรมและวิจัย',
    'กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ',
    'กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข',
    'กลุ่มโรคติดต่อ',
    'กลุ่มโรคติดต่อเรื้อรัง',
    'กลุ่มโรคไม่ติดต่อ',
    'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม',
    'กลุ่มโรคติดต่อนำโดยแมลง',
    'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 จังหวัดกำแพงเพชร',
    'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 จังหวัดนครสวรรค์'
];

let wfhRecords = [];
let scanRecords = [];
let staffRecords = [];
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

function normalizePersonName(name) {
    return String(name || '')
        .replace(/^(ว่าที่ร้อยตรี|ว่าที่\s*ร\.ต\.|ดร\.|นพ\.|พญ\.|นาย|นางสาว|นาง|น\.ส\.)\s*/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function normalizeDateKey(dateStr) {
    const raw = String(dateStr || '').trim();
    if (!raw || raw === '-') return '';

    const dmyMatch = raw.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (dmyMatch) {
        const day = dmyMatch[1].padStart(2, '0');
        const month = dmyMatch[2].padStart(2, '0');
        let year = parseInt(dmyMatch[3], 10);
        if (year > 2400) year -= 543;
        return `${year}-${month}-${day}`;
    }

    const thaiMonths = {
        'มกราคม': '01', 'ม.ค.': '01',
        'กุมภาพันธ์': '02', 'ก.พ.': '02',
        'มีนาคม': '03', 'มี.ค.': '03',
        'เมษายน': '04', 'เม.ย.': '04',
        'พฤษภาคม': '05', 'พ.ค.': '05',
        'มิถุนายน': '06', 'มิ.ย.': '06',
        'กรกฎาคม': '07', 'ก.ค.': '07',
        'สิงหาคม': '08', 'ส.ค.': '08',
        'กันยายน': '09', 'ก.ย.': '09',
        'ตุลาคม': '10', 'ต.ค.': '10',
        'พฤศจิกายน': '11', 'พ.ย.': '11',
        'ธันวาคม': '12', 'ธ.ค.': '12'
    };

    const parts = raw.split(/\s+/);
    if (parts.length >= 3 && thaiMonths[parts[1]]) {
        const day = String(parts[0]).padStart(2, '0');
        const month = thaiMonths[parts[1]];
        let year = parseInt(parts[2], 10);
        if (year > 2400) year -= 543;
        return `${year}-${month}-${day}`;
    }

    return raw.toLowerCase();
}

function cleanTimeValue(val) {
    const t = String(val || '').trim();
    if (!t || t.toLowerCase() === 'nan' || t === 'undefined' || t === 'null') {
        return '-';
    }
    return t;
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
        const dateKey = normalizeDateKey(item.record_date);
        const key = `${cleanName}||${dateKey}`;

        if (!map.has(key)) {
            map.set(key, {
                id: item.id || '-',
                department: item.department || '-',
                fullname: item.fullname || '-',
                date: item.record_date || '-',
                dateKey: dateKey,
                wfh_type: item.work_type || '-',
                duty_type: item.duty_type || '-',
                wfh_time: item.record_time || '-',
                scan_in: '-',
                scan_out: '-',
                scan_note: '-',
                hasWfh: true,
                hasScan: false
            });
        } else {
            const existing = map.get(key);
            existing.id = item.id || existing.id;
            existing.wfh_type = item.work_type || existing.wfh_type;
            existing.duty_type = item.duty_type || existing.duty_type;
            existing.wfh_time = item.record_time || existing.wfh_time;
            existing.hasWfh = true;
        }
    });

    scanList.forEach(item => {
        const cleanName = normalizePersonName(item.fullname);
        const dateKey = normalizeDateKey(item.scan_date);
        const key = `${cleanName}||${dateKey}`;
        const timeIn = cleanTimeValue(item.time_in);
        const timeOut = cleanTimeValue(item.time_out);
        const note = cleanTimeValue(item.note);

        if (!map.has(key)) {
            map.set(key, {
                id: item.id || '-',
                department: item.scan_group || '-',
                fullname: item.fullname || '-',
                date: item.scan_date || '-',
                dateKey: dateKey,
                wfh_type: '-',
                duty_type: '-',
                wfh_time: '-',
                scan_in: timeIn,
                scan_out: timeOut,
                scan_note: note,
                hasWfh: false,
                hasScan: true
            });
        } else {
            const existing = map.get(key);
            if (timeIn !== '-') existing.scan_in = timeIn;
            if (timeOut !== '-') existing.scan_out = timeOut;
            if (note !== '-') existing.scan_note = note;
            if (existing.date === '-') existing.date = item.scan_date || '-';
            existing.hasScan = true;
        }
    });

    return Array.from(map.values()).map(row => {
        let statusBadge = '';
        let statusText = '';
        const hasPunchTime = (row.scan_in !== '-' && row.scan_in !== '---') || (row.scan_out !== '-' && row.scan_out !== '---');
        const noteText = String(row.scan_note || '').trim();
        const isGray = !hasPunchTime && !row.hasWfh && noteText !== '-' && (noteText.includes('นอกสำนักงาน') || noteText.includes('ราชการ'));

        if (hasPunchTime && row.hasWfh) {
            statusBadge = '<span class="badge bg-warning text-dark">สแกนนิ้ว + แจ้ง WFH/ราชการ</span>';
            statusText = 'สแกนนิ้ว + แจ้ง WFH/ราชการ';
        } else if (hasPunchTime) {
            statusBadge = '<span class="badge bg-success">เข้าสำนักงาน (สแกนนิ้ว)</span>';
            statusText = 'เข้าสำนักงาน (สแกนนิ้ว)';
        } else if (isGray) {
            statusBadge = `<span class="badge bg-secondary">${escapeHtml(noteText)}</span>`;
            statusText = noteText;
        } else if (row.hasWfh) {
            statusBadge = '<span class="badge bg-primary">ปฏิบัติงาน WFH / ไปราชการ</span>';
            statusText = 'ปฏิบัติงาน WFH / ไปราชการ';
        } else if (noteText !== '-' && noteText.includes('ลา')) {
            statusBadge = `<span class="badge bg-info text-dark">${escapeHtml(noteText)}</span>`;
            statusText = noteText;
        } else if (noteText !== '-') {
            statusBadge = `<span class="badge bg-danger">${escapeHtml(noteText)}</span>`;
            statusText = noteText;
        } else {
            statusBadge = '<span class="badge bg-light text-dark border">ไม่พบข้อมูลเวลา</span>';
            statusText = 'ไม่พบข้อมูลเวลา';
        }

        return { ...row, statusBadge, statusText, isGray };
    });
}

function getCombinedWfhAndGrayRecords() {
    const fromWfh = wfhRecords.map(r => ({
        id: r.id || '-',
        department: r.department || '-',
        fullname: r.fullname || '-',
        work_type: r.work_type || '-',
        duty_type: r.duty_type || '-',
        record_date: r.record_date || '-',
        record_time: r.record_time || '-',
        source_type: 'WFH'
    }));

    const fromGray = unifiedRecords
        .filter(r => r.isGray)
        .map(r => ({
            id: r.id || '-',
            department: r.department || '-',
            fullname: r.fullname || '-',
            work_type: r.wfh_type !== '-' ? r.wfh_type : 'มีคำสั่ง Work From Home แต่ไปปฏิบัติราชการทั้งในและนอกสำนักงาน',
            duty_type: r.duty_type !== '-' ? r.duty_type : (r.scan_note !== '-' ? r.scan_note : 'ประชุม / อบรม / เดินทางไปราชการ (นอกสำนักงาน)'),
            record_date: r.date || '-',
            record_time: r.wfh_time || '-',
            source_type: 'GRAY_OUT_OF_OFFICE'
        }));

    return [...fromWfh, ...fromGray];
}

function buildDepartmentStaffSummary() {
    const deptNamesMap = new Map();

    TARGET_DEPARTMENTS.forEach(dept => {
        deptNamesMap.set(dept, new Set());
    });

    const addPersonToDept = (deptRaw, fullnameRaw) => {
        const dept = String(deptRaw || '').trim();
        const cleanPerson = normalizePersonName(fullnameRaw);
        if (!dept || !cleanPerson) return;

        if (!deptNamesMap.has(dept)) {
            deptNamesMap.set(dept, new Set());
        }
        deptNamesMap.get(dept).add(cleanPerson);
    };

    staffRecords.forEach(s => addPersonToDept(s.department, s.fullname));
    wfhRecords.forEach(r => addPersonToDept(r.department, r.fullname));
    scanRecords.forEach(r => addPersonToDept(r.scan_group, r.fullname));

    return Array.from(deptNamesMap.entries()).map(([department, peopleSet], index) => ({
        order: index + 1,
        department: department,
        staff_count: peopleSet.size,
        members_preview: Array.from(peopleSet).join(', ') || '-'
    }));
}

function updateSummaryCards() {
    const combinedWfhCount = getCombinedWfhAndGrayRecords().length;
    const deptSummary = buildDepartmentStaffSummary();

    const totalStaffCount = deptSummary.reduce((sum, item) => sum + item.staff_count, 0);

    document.getElementById('statWfhCount').textContent = combinedWfhCount.toLocaleString('th-TH');
    document.getElementById('statScanCount').textContent = scanRecords.length.toLocaleString('th-TH');
    document.getElementById('statDeptCount').textContent = deptSummary.length.toLocaleString('th-TH');
    document.getElementById('statStaffCount').textContent = totalStaffCount.toLocaleString('th-TH');

    const select = document.getElementById('filterDepartment');
    const currentVal = select.value;
    select.innerHTML = '<option value="">-- ทุกกลุ่มงาน --</option>';
    deptSummary.map(d => d.department).forEach(dept => {
        const opt = document.createElement('option');
        opt.value = dept;
        opt.textContent = dept;
        if (dept === currentVal) opt.selected = true;
        select.appendChild(opt);
    });
}

function setActiveTabUI(tabName) {
    activeTab = tabName;
    document.querySelectorAll('#viewTabs button[data-tab]').forEach(b => {
        if (b.getAttribute('data-tab') === tabName) {
            b.classList.add('active');
            b.classList.remove('bg-white', 'border', 'text-dark');
        } else {
            b.classList.remove('active');
            b.classList.add('bg-white', 'border', 'text-dark');
        }
    });

    const staffCard = document.getElementById('cardStaffDirectory');
    if (staffCard) {
        if (tabName === 'staff') {
            staffCard.classList.add('border', 'border-primary', 'border-2');
        } else {
            staffCard.classList.remove('border', 'border-primary', 'border-2');
        }
    }
}

function renderActiveView() {
    const keyword = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
    const dept = (document.getElementById('filterDepartment')?.value || '').trim();
    const dateFilterRaw = (document.getElementById('filterDate')?.value || '').trim();
    const dateFilterLower = dateFilterRaw.toLowerCase();
    const dateFilterKey = normalizeDateKey(dateFilterRaw);

    const thead = document.getElementById('recordsTableHead');
    const tbody = document.getElementById('recordsTableBody');
    const titleEl = document.getElementById('tableTitle');
    const badgeEl = document.getElementById('tableCountBadge');

    const matchesDate = (displayDate, key) => {
        if (!dateFilterRaw) return true;
        const dLower = String(displayDate || '').toLowerCase();
        if (dLower.includes(dateFilterLower)) return true;
        if (dateFilterKey && key && key.includes(dateFilterKey)) return true;
        return false;
    };

    if (activeTab === 'unified') {
        titleEl.innerHTML = '<i class="bi bi-layers-fill me-2 text-primary"></i>ตารางเปรียบเทียบสถานะการปฏิบัติงาน (WFH + สแกนนิ้ว)';
        thead.innerHTML = `
            <tr>
                <th class="ps-3">ลำดับ</th>
                <th>กลุ่มงาน</th>
                <th>ชื่อ-สกุล</th>
                <th>วันที่</th>
                <th>สถานะ</th>
                <th>สแกนเข้า - ออก</th>
                <th class="pe-3">หมายเหตุสแกนนิ้ว</th>
            </tr>
        `;

        const filtered = unifiedRecords.filter(r => {
            const matchName = !keyword || String(r.fullname).toLowerCase().includes(keyword);
            const matchDept = !dept || String(r.department).trim() === dept;
            return matchName && matchDept && matchesDate(r.date, r.dateKey);
        });

        currentVisibleRows = filtered;
        badgeEl.textContent = `${filtered.length.toLocaleString('th-TH')} รายการ`;

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center py-5 text-muted">ไม่พบข้อมูลที่ตรงกับเงื่อนไข</td></tr>';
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
                <td class="pe-3">${escapeHtml(r.scan_note)}</td>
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

        const combinedList = getCombinedWfhAndGrayRecords();
        const filtered = combinedList.filter(r => {
            const matchName = !keyword || String(r.fullname || '').toLowerCase().includes(keyword) || String(r.id || '').toLowerCase().includes(keyword);
            const matchDept = !dept || String(r.department || '').trim() === dept;
            return matchName && matchDept && matchesDate(r.record_date, normalizeDateKey(r.record_date));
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
            return matchName && matchDept && matchesDate(r.scan_date, normalizeDateKey(r.scan_date));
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
                <td class="text-success fw-semibold">${escapeHtml(cleanTimeValue(r.time_in))}</td>
                <td class="text-danger fw-semibold">${escapeHtml(cleanTimeValue(r.time_out))}</td>
                <td class="pe-3">${escapeHtml(cleanTimeValue(r.note))}</td>
            </tr>
        `).join('');

    } else if (activeTab === 'staff') {
        titleEl.innerHTML = '<i class="bi bi-people-fill me-2 text-primary"></i>รายชื่อกลุ่มงานและจำนวนบุคลากรทั้งหมด (13 กลุ่มงาน)';
        thead.innerHTML = `
            <tr>
                <th class="ps-3">ลำดับ</th>
                <th>กลุ่มงาน</th>
                <th>จำนวนบุคลากร</th>
                <th class="pe-3">รายชื่อบุคลากรในกลุ่ม</th>
            </tr>
        `;

        const deptSummary = buildDepartmentStaffSummary();
        const filtered = deptSummary.filter(r => {
            const matchDept = !dept || String(r.department || '').trim() === dept;
            const matchKeyword = !keyword ||
                String(r.department || '').toLowerCase().includes(keyword) ||
                String(r.members_preview || '').toLowerCase().includes(keyword);
            return matchDept && matchKeyword;
        });

        currentVisibleRows = filtered;
        badgeEl.textContent = `${filtered.length.toLocaleString('th-TH')} กลุ่ม`;

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="4" class="text-center py-5 text-muted">ไม่พบกลุ่มงานตามเงื่อนไขที่ค้นหา</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map((r, i) => `
            <tr>
                <td class="ps-3 fw-semibold">${i + 1}</td>
                <td class="fw-semibold text-dark">${escapeHtml(r.department)}</td>
                <td><span class="badge bg-primary">${r.staff_count.toLocaleString('th-TH')} คน</span></td>
                <td class="pe-3 text-muted">${escapeHtml(r.members_preview)}</td>
            </tr>
        `).join('');
    }
}

function fetchGasJsonp(url) {
    return new Promise((resolve, reject) => {
        const callbackName = 'gasCallback_' + Date.now() + '_' + Math.floor(Math.random() * 100000);
        const script = document.createElement('script');
        const separator = url.includes('?') ? '&' : '?';

        const cleanup = () => {
            if (window[callbackName]) {
                delete window[callbackName];
            }
            if (script && script.parentNode) {
                script.parentNode.removeChild(script);
            }
        };

        const timer = setTimeout(() => {
            cleanup();
            reject(new Error('หมดเวลาการเชื่อมต่อกับ Google Apps Script'));
        }, 15000);

        window[callbackName] = (payload) => {
            clearTimeout(timer);
            cleanup();
            resolve(payload);
        };

        script.src = `${url}${separator}callback=${encodeURIComponent(callbackName)}`;
        script.async = true;
        script.onerror = () => {
            clearTimeout(timer);
            cleanup();
            reject(new Error('ไม่สามารถโหลดสคริปต์จาก Google Apps Script ได้'));
        };

        document.body.appendChild(script);
    });
}

async function loadAllDashboardData() {
    const tbody = document.getElementById('recordsTableBody');
    if (tbody) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-5 text-muted">กำลังดึงข้อมูลจากฐานข้อมูล...</td></tr>';
    }

    try {
        const endpoint = `${GAS_WEB_APP_URL}?action=getAllData`;
        let data;

        try {
            const res = await fetch(endpoint);
            data = await res.json();
        } catch (fetchErr) {
            data = await fetchGasJsonp(endpoint);
        }

        if (!data || data.status !== 'success') {
            throw new Error(data && data.message ? data.message : 'ไม่สามารถดึงข้อมูลได้');
        }

        const rawWfh = Array.isArray(data.records)
            ? data.records
            : Array.isArray(data.wfh)
                ? data.wfh
                : Array.isArray(data.data)
                    ? data.data
                    : [];

        const rawScan = Array.isArray(data.scanRecords)
            ? data.scanRecords
            : Array.isArray(data.fingerScan)
                ? data.fingerScan
                : [];

        const rawStaff = Array.isArray(data.staffRecords)
            ? data.staffRecords
            : Array.isArray(data.staff)
                ? data.staff
                : [];

        wfhRecords = rawWfh;
        scanRecords = rawScan;
        staffRecords = rawStaff;
        unifiedRecords = buildUnifiedRecords(wfhRecords, scanRecords);

        updateSummaryCards();
        renderActiveView();
    } catch (err) {
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="7" class="text-center py-5 text-danger">เกิดข้อผิดพลาด: ${escapeHtml(err.message)}</td></tr>`;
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

    const keys = Object.keys(currentVisibleRows[0]).filter(k => !['statusBadge', 'hasWfh', 'hasScan', 'dateKey', 'isGray'].includes(k));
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
            setActiveTabUI(btn.getAttribute('data-tab'));
            renderActiveView();
        });
    });

    const staffCard = document.getElementById('cardStaffDirectory') || document.getElementById('statStaffCount')?.closest('.card');
    if (staffCard) {
        staffCard.style.cursor = 'pointer';
        staffCard.addEventListener('click', () => {
            setActiveTabUI('staff');
            renderActiveView();
            document.getElementById('recordsTableHead')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    document.getElementById('btnRefreshData')?.addEventListener('click', loadAllDashboardData);
    document.getElementById('btnExportCsv')?.addEventListener('click', exportCurrentTabToCsv);
    document.getElementById('searchInput')?.addEventListener('input', renderActiveView);
    document.getElementById('filterDepartment')?.addEventListener('change', renderActiveView);
    document.getElementById('filterDate')?.addEventListener('input', renderActiveView);
});