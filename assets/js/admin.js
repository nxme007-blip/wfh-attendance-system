const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw5d-ueU4VKS2vdGv_ynf25F7lQoxP1QbFOXy7cFivYlQEDrAmywiw_jAc9PMphb10T/exec';
const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1Afzw_VLVZu8d4s32S86LIC2CIguu6ebgvhdAvFj2u98/edit?gid=422064014#gid=422064014';

let allRecords = [];
let filteredRecords = [];

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function initSheetLinkAndFooter() {
    const sheetBtn = document.getElementById('btnOpenSheet');
    if (sheetBtn) {
        sheetBtn.href = GOOGLE_SHEET_URL;
    }

    const footerYear = document.getElementById('footerYear');
    if (footerYear) {
        footerYear.textContent = new Intl.DateTimeFormat('th-TH', {
            timeZone: 'Asia/Bangkok',
            year: 'numeric'
        }).format(new Date());
    }
}

function populateDepartmentFilter(records) {
    const select = document.getElementById('filterDepartment');
    if (!select) return;

    const currentVal = select.value;
    const departments = [...new Set(records.map(r => (r.department || '').trim()).filter(Boolean))].sort();

    select.innerHTML = '<option value="">-- ทุกกลุ่มงาน --</option>';
    departments.forEach(dept => {
        const opt = document.createElement('option');
        opt.value = dept;
        opt.textContent = dept;
        if (dept === currentVal) opt.selected = true;
        select.appendChild(opt);
    });
}

function updateSummaryCards(records) {
    const totalEl = document.getElementById('statTotalRecords');
    const deptEl = document.getElementById('statDepartments');
    const staffEl = document.getElementById('statStaffCount');

    const uniqueDepts = new Set(records.map(r => (r.department || '').trim()).filter(Boolean));
    const uniqueStaff = new Set(records.map(r => (r.fullname || '').trim()).filter(Boolean));

    if (totalEl) totalEl.textContent = records.length.toLocaleString('th-TH');
    if (deptEl) deptEl.textContent = uniqueDepts.size.toLocaleString('th-TH');
    if (staffEl) staffEl.textContent = uniqueStaff.size.toLocaleString('th-TH');
}

function renderTable(records) {
    const tbody = document.getElementById('recordsTableBody');
    const badge = document.getElementById('tableCountBadge');
    if (!tbody) return;

    if (badge) {
        badge.textContent = `${records.length.toLocaleString('th-TH')} รายการ`;
    }

    if (!records.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-5 text-muted">ไม่พบข้อมูลที่ตรงกับเงื่อนไข</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = records.map((row, index) => `
        <tr>
            <td class="ps-3 fw-semibold">${index + 1}</td>
            <td class="font-prompt text-primary fw-semibold">${escapeHtml(row.id)}</td>
            <td>${escapeHtml(row.department)}</td>
            <td class="fw-semibold text-dark">${escapeHtml(row.fullname)}</td>
            <td>${escapeHtml(row.work_type)}</td>
            <td>${escapeHtml(row.duty_type)}</td>
            <td>${escapeHtml(row.record_date)}</td>
            <td class="pe-3">${escapeHtml(row.record_time)}</td>
        </tr>
    `).join('');
}

function applyFilters() {
    const keyword = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
    const dept = (document.getElementById('filterDepartment')?.value || '').trim();
    const dateFilter = (document.getElementById('filterDate')?.value || '').trim().toLowerCase();

    filteredRecords = allRecords.filter(row => {
        const matchKeyword = !keyword ||
            String(row.fullname || '').toLowerCase().includes(keyword) ||
            String(row.id || '').toLowerCase().includes(keyword);
        const matchDept = !dept || String(row.department || '').trim() === dept;
        const matchDate = !dateFilter ||
            String(row.record_date || '').toLowerCase().includes(dateFilter) ||
            String(row.created_at || '').toLowerCase().includes(dateFilter);

        return matchKeyword && matchDept && matchDate;
    });

    renderTable(filteredRecords);
}

async function loadRecordsFromSheet() {
    const tbody = document.getElementById('recordsTableBody');
    if (tbody) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-5 text-muted">กำลังดึงข้อมูลจากฐานข้อมูล...</td>
            </tr>
        `;
    }

    try {
        const res = await fetch(`${GAS_WEB_APP_URL}?action=getRecords`);
        const data = await res.json();

        if (!data || data.status !== 'success') {
            throw new Error(data && data.message ? data.message : 'ไม่สามารถดึงข้อมูลได้');
        }

        allRecords = Array.isArray(data.records) ? data.records : [];
        filteredRecords = [...allRecords];

        populateDepartmentFilter(allRecords);
        updateSummaryCards(allRecords);
        applyFilters();
    } catch (err) {
        if (tbody) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center py-5 text-danger">เกิดข้อผิดพลาด: ${escapeHtml(err.message)}</td>
                </tr>
            `;
        }
        Swal.fire({
            icon: 'error',
            title: 'โหลดข้อมูลไม่สำเร็จ',
            text: err.message || 'กรุณาตรวจสอบการ Deploy ของ Google Apps Script',
            confirmButtonText: 'ตกลง',
            confirmButtonColor: '#0f294a'
        });
    }
}

function exportFilteredToCsv() {
    if (!filteredRecords.length) {
        Swal.fire({
            icon: 'info',
            title: 'ไม่มีข้อมูลสำหรับส่งออก',
            text: 'กรุณาตรวจสอบตัวกรองหรือรอให้ข้อมูลโหลดเสร็จก่อน',
            confirmButtonText: 'ตกลง',
            confirmButtonColor: '#0f294a'
        });
        return;
    }

    const headers = ['id', 'department', 'fullname', 'work_type', 'duty_type', 'record_date', 'record_time', 'created_at'];
    const csvLines = [
        headers.join(','),
        ...filteredRecords.map(r =>
            headers.map(h => `"${String(r[h] || '').replace(/"/g, '""')}"`).join(',')
        )
    ];

    const bom = '\uFEFF';
    const blob = new Blob([bom + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `WFH_Records_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', () => {
    initSheetLinkAndFooter();
    loadRecordsFromSheet();

    document.getElementById('btnRefreshData')?.addEventListener('click', loadRecordsFromSheet);
    document.getElementById('btnExportCsv')?.addEventListener('click', exportFilteredToCsv);
    document.getElementById('searchInput')?.addEventListener('input', applyFilters);
    document.getElementById('filterDepartment')?.addEventListener('change', applyFilters);
    document.getElementById('filterDate')?.addEventListener('input', applyFilters);
});