(function () {
    const DEPARTMENTS = [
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

    const DEPT_ALIASES = {
        'บริหารทั่วไป': 'กลุ่มบริหารทั่วไป',
        'พัฒนาองค์กร': 'กลุ่มพัฒนาองค์กร',
        'ยุทธศาสตร์และแผนงาน': 'กลุ่มยุทธศาสตร์และแผนงาน',
        'พัฒนานวัตกรรมและวิจัย': 'กลุ่มพัฒนานวัตกรรมและวิจัย',
        'สื่อสารความเสี่ยงโรคและภัยสุขภาพ': 'กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ',
        'ระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข': 'กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข',
        'โรคติดต่อ': 'กลุ่มโรคติดต่อ',
        'โรคติดต่อเรื้อรัง': 'กลุ่มโรคติดต่อเรื้อรัง',
        'โรคไม่ติดต่อ': 'กลุ่มโรคไม่ติดต่อ',
        'โรคจากการประกอบอาชีพและสิ่งแวดล้อม': 'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม',
        'โรคติดต่อนำโดยแมลง': 'กลุ่มโรคติดต่อนำโดยแมลง',
        'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1': 'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 จังหวัดกำแพงเพชร',
        'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2': 'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 จังหวัดนครสวรรค์'
    };

    const STATUS_META = {
        present: { label: 'มา', className: 'bg-success text-white' },
        wfh: { label: 'งานราชการข้างนอก / WFH', className: 'bg-primary text-white' },
        leave: { label: 'ลา', className: 'bg-warning text-dark' },
        absent: { label: 'ไม่มา', className: 'bg-danger text-white' },
        none: { label: 'ไม่ได้ลงบันทึก', className: 'bg-secondary text-white' }
    };

    let activeStatusFilter = 'all';
    let isRendering = false;
    let tableObserver = null;
    let renderTimer = null;

    function injectStyles() {
        if (document.getElementById('staffAttendanceBadgeStyles')) return;
        const style = document.createElement('style');
        style.id = 'staffAttendanceBadgeStyles';
        style.textContent = `
            .staff-name-cell-wrap {
                display: inline-flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 8px;
            }
            .staff-dept-tag {
                display: inline-flex;
                align-items: center;
                padding: 2px 10px;
                border-radius: 999px;
                font-size: 0.78rem;
                font-weight: 500;
                line-height: 1.35;
                background: #eef2ff;
                color: #1e3a8a;
                border: 1px solid #c7d2fe;
                white-space: nowrap;
            }
        `;
        document.head.appendChild(style);
    }

    function normalizeName(raw) {
        return String(raw || '').replace(/\s+/g, ' ').trim();
    }

    function normalizeDept(raw) {
        const text = String(raw || '').trim();
        if (!text || text.includes('ทุกกลุ่มงาน')) return '';
        return DEPT_ALIASES[text] || text;
    }

    function normalizeDateKey(raw) {
        const s = String(raw || '').trim();
        if (!s) return '';
        const isoMatch = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
        if (isoMatch) {
            let y = parseInt(isoMatch[1], 10);
            if (y > 2400) y -= 543;
            return `${y}-${isoMatch[2].padStart(2, '0')}-${isoMatch[3].padStart(2, '0')}`;
        }
        const slashMatch = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (slashMatch) {
            let y = parseInt(slashMatch[3], 10);
            if (y > 2400) y -= 543;
            const p1 = parseInt(slashMatch[1], 10);
            const p2 = parseInt(slashMatch[2], 10);
            if (p1 > 12) return `${y}-${String(p2).padStart(2, '0')}-${String(p1).padStart(2, '0')}`;
            return `${y}-${String(p1).padStart(2, '0')}-${String(p2).padStart(2, '0')}`;
        }
        return s;
    }

    function getStaffSource() {
        const sources = [
            window.staffList,
            window.personnelList,
            window.employees,
            window.staffRecords
        ];
        for (const src of sources) {
            if (Array.isArray(src) && src.length) return src;
        }
        return [];
    }

    function buildDeptIndex() {
        const index = new Map();
        const staffList = getStaffSource();
        staffList.forEach((item) => {
            if (!item || typeof item !== 'object') return;
            const name = normalizeName(
                item.fullName || item.name || item.fullname || item.staffName || item['ชื่อ-สกุล'] || item['ชื่อ-นามสกุล']
            );
            const dept = normalizeDept(
                item.dept || item.department || item.group || item.groupName || item['กลุ่มงาน']
            );
            if (name && dept) index.set(name, dept);
        });

        [window.wfhRecords, window.scanRecords].forEach((records) => {
            if (!Array.isArray(records)) return;
            records.forEach((rec) => {
                if (!rec || typeof rec !== 'object') return;
                const name = normalizeName(
                    rec.fullName || rec.name || rec.staffName || rec['ชื่อ-สกุล'] || rec['ชื่อ-นามสกุล']
                );
                const dept = normalizeDept(
                    rec.dept || rec.department || rec.group || rec.groupName || rec['กลุ่มงาน']
                );
                if (name && dept && !index.has(name)) {
                    index.set(name, dept);
                }
            });
        });

        return index;
    }

    function classifyStaffStatus(name, dateKey) {
        const wfhList = Array.isArray(window.wfhRecords) ? window.wfhRecords : [];
        const scanList = Array.isArray(window.scanRecords) ? window.scanRecords : [];

        const matchDate = (rec) => {
            if (!dateKey) return true;
            const recDate = normalizeDateKey(rec.date || rec.workDate || rec.recordDate || rec['วันที่'] || '');
            return !recDate || recDate === dateKey;
        };

        const matchName = (rec) => {
            const recName = normalizeName(
                rec.fullName || rec.name || rec.staffName || rec['ชื่อ-สกุล'] || rec['ชื่อ-นามสกุล'] || ''
            );
            return recName === name;
        };

        const wfhRec = wfhList.find((r) => matchName(r) && matchDate(r));
        if (wfhRec) {
            const typeText = String(wfhRec.type || wfhRec.status || wfhRec['ประเภท'] || '').toLowerCase();
            if (typeText.includes('ลา') || typeText.includes('leave')) return 'leave';
            return 'wfh';
        }

        const scanRec = scanList.find((r) => matchName(r) && matchDate(r));
        if (scanRec) {
            const statusText = String(scanRec.status || scanRec['สถานะ'] || '').toLowerCase();
            if (statusText.includes('ขาด') || statusText.includes('ไม่มา') || statusText.includes('absent')) {
                return 'absent';
            }
            return 'present';
        }

        return 'none';
    }

    function findTargetTableBody() {
        const tables = Array.from(document.querySelectorAll('table'));
        for (const table of tables) {
            const headers = Array.from(table.querySelectorAll('thead th')).map((th) => (th.textContent || '').trim());
            const tbody = table.querySelector('tbody');
            if (tbody && headers.some((h) => h.includes('ชื่อ')) && headers.some((h) => h.includes('สถานะ'))) {
                return tbody;
            }
        }
        return document.getElementById('staffAttendanceBody') || document.querySelector('table tbody');
    }

    function populateDeptSelect() {
        const select = document.getElementById('filterDept') ||
            document.querySelector('select[id*="dept" i], select[id*="group" i]');
        if (!select || select.tagName !== 'SELECT') return;
        const existing = new Set(Array.from(select.options).map((o) => o.value.trim()));
        DEPARTMENTS.forEach((dept) => {
            if (!existing.has(dept)) {
                const opt = document.createElement('option');
                opt.value = dept;
                opt.textContent = dept;
                select.appendChild(opt);
            }
        });
    }

    function renderStaffAttendance() {
        if (isRendering) return;
        const tbody = findTargetTableBody();
        if (!tbody) return;

        isRendering = true;
        if (tableObserver) tableObserver.disconnect();

        try {
            const deptIndex = buildDeptIndex();
            const searchEl = document.getElementById('filterSearch') ||
                document.querySelector('input[placeholder*="ชื่อ"]');
            const deptEl = document.getElementById('filterDept') ||
                document.querySelector('select[id*="dept" i], select[id*="group" i]');
            const statusEl = document.getElementById('filterStatus') ||
                document.querySelector('select[id*="status" i]');
            const dateEl = document.getElementById('filterDate') ||
                document.querySelector('input[type="date"]');

            const keyword = normalizeName(searchEl ? searchEl.value : '').toLowerCase();
            const selectedDept = normalizeDept(deptEl ? deptEl.value : '');
            const selectedStatus = (statusEl && statusEl.value && statusEl.value !== 'all' && statusEl.value !== 'ทั้งหมด')
                ? statusEl.value
                : activeStatusFilter;
            const dateKey = normalizeDateKey(dateEl ? dateEl.value : '');

            const staffSource = getStaffSource();
            let rowsData = [];

            if (staffSource.length) {
                rowsData = staffSource.map((item) => {
                    const name = normalizeName(
                        item.fullName || item.name || item.fullname || item.staffName || item['ชื่อ-สกุล'] || item['ชื่อ-นามสกุล'] || ''
                    );
                    const dept = normalizeDept(
                        item.dept || item.department || item.group || item.groupName || item['กลุ่มงาน']
                    ) || deptIndex.get(name) || 'ไม่ระบุกลุ่มงาน';
                    const status = item.statusKey || classifyStaffStatus(name, dateKey);
                    return { name, dept, status };
                }).filter((r) => r.name);
            } else {
                rowsData = Array.from(tbody.querySelectorAll('tr')).map((tr) => {
                    const tds = Array.from(tr.children).filter((el) => el.tagName === 'TD');
                    if (tds.length < 3) return null;
                    const name = normalizeName(
                        (tds[1].querySelector('.staff-name-text')?.textContent || tds[1].textContent || '').split('กลุ่ม')[0]
                    );
                    const dept = normalizeDept(tr.dataset.dept || tds[1].dataset.dept || deptIndex.get(name)) || 'ไม่ระบุกลุ่มงาน';
                    const statusText = (tds[2].textContent || '').trim();
                    let status = 'none';
                    if (statusText.includes('มา') && !statusText.includes('ไม่มา')) status = 'present';
                    else if (statusText.includes('WFH') || statusText.includes('ราชการ')) status = 'wfh';
                    else if (statusText.includes('ลา')) status = 'leave';
                    else if (statusText.includes('ไม่มา')) status = 'absent';
                    return { name, dept, status };
                }).filter(Boolean);
            }

            const counts = { all: rowsData.length, present: 0, wfh: 0, leave: 0, absent: 0, none: 0 };
            rowsData.forEach((r) => {
                if (counts[r.status] !== undefined) counts[r.status] += 1;
            });

            const filtered = rowsData.filter((r) => {
                const matchKeyword = !keyword || r.name.toLowerCase().includes(keyword) || r.dept.toLowerCase().includes(keyword);
                const matchDept = !selectedDept || r.dept === selectedDept;
                const matchStatus = !selectedStatus || selectedStatus === 'all' || r.status === selectedStatus;
                return matchKeyword && matchDept && matchStatus;
            });

            const fragment = document.createDocumentFragment();
            if (!filtered.length) {
                const emptyTr = document.createElement('tr');
                emptyTr.innerHTML = '<td colspan="3" class="text-center py-4 text-muted">ไม่พบข้อมูลบุคลากรที่ตรงกับเงื่อนไข</td>';
                fragment.appendChild(emptyTr);
            } else {
                filtered.forEach((person, idx) => {
                    const tr = document.createElement('tr');
                    tr.dataset.dept = person.dept;
                    tr.dataset.status = person.status;

                    const tdIndex = document.createElement('td');
                    tdIndex.className = 'fw-semibold text-secondary';
                    tdIndex.textContent = String(idx + 1);

                    const tdName = document.createElement('td');
                    tdName.dataset.dept = person.dept;

                    const nameWrap = document.createElement('span');
                    nameWrap.className = 'staff-name-cell-wrap';

                    const nameText = document.createElement('span');
                    nameText.className = 'staff-name-text fw-medium text-dark';
                    nameText.textContent = person.name;

                    const deptBadge = document.createElement('span');
                    deptBadge.className = 'staff-dept-tag';
                    deptBadge.textContent = person.dept;

                    nameWrap.appendChild(nameText);
                    nameWrap.appendChild(deptBadge);
                    tdName.appendChild(nameWrap);

                    const tdStatus = document.createElement('td');
                    tdStatus.className = 'text-end';

                    const meta = STATUS_META[person.status] || STATUS_META.none;
                    const statusBadge = document.createElement('span');
                    statusBadge.className = `badge rounded-pill px-3 py-2 ${meta.className}`;
                    statusBadge.textContent = meta.label;
                    tdStatus.appendChild(statusBadge);

                    tr.appendChild(tdIndex);
                    tr.appendChild(tdName);
                    tr.appendChild(tdStatus);
                    fragment.appendChild(tr);
                });
            }

            tbody.innerHTML = '';
            tbody.appendChild(fragment);

            updateSummaryCards(counts);
        } finally {
            isRendering = false;
            if (tableObserver) {
                tableObserver.observe(tbody, { childList: true, subtree: false });
            }
        }
    }

    function updateSummaryCards(counts) {
        const cards = Array.from(document.querySelectorAll('.card, [class*="summary-card"]'));
        const mapByText = [
            { match: 'ทั้งหมด', val: counts.all },
            { match: 'มา', val: counts.present, exclude: 'ไม่มา' },
            { match: 'WFH', val: counts.wfh },
            { match: 'ลา', val: counts.leave, exclude: 'ไม่มา' },
            { match: 'ไม่มา', val: counts.absent },
            { match: 'ไม่ได้ลงบันทึก', val: counts.none }
        ];

        cards.forEach((card) => {
            const text = (card.textContent || '').trim();
            const found = mapByText.find((m) => {
                if (m.exclude && text.includes(m.exclude)) return false;
                return text.includes(m.match);
            });
            if (!found) return;
            const numEl = card.querySelector('h2, h3, h4, .fs-2, .fs-3, .fw-bold');
            if (numEl && /^\d[\d,]*$/.test((numEl.textContent || '').trim())) {
                numEl.textContent = String(found.val);
            }
        });
    }

    function bindEvents() {
        const ids = ['filterSearch', 'filterDept', 'filterStatus', 'filterDate'];
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.addEventListener('input', () => scheduleRender(80));
            el.addEventListener('change', () => scheduleRender(40));
        });

        const cards = Array.from(document.querySelectorAll('.card, [class*="summary-card"]'));
        cards.forEach((card) => {
            const text = (card.textContent || '').trim();
            let key = null;
            if (text.includes('ทั้งหมด')) key = 'all';
            else if (text.includes('ไม่ได้ลงบันทึก')) key = 'none';
            else if (text.includes('ไม่มา')) key = 'absent';
            else if (text.includes('WFH') || text.includes('ราชการ')) key = 'wfh';
            else if (text.includes('ลา')) key = 'leave';
            else if (text.includes('มา')) key = 'present';
            if (!key) return;

            card.style.cursor = 'pointer';
            card.addEventListener('click', () => {
                activeStatusFilter = key;
                const statusSelect = document.getElementById('filterStatus');
                if (statusSelect) {
                    const optionMatch = Array.from(statusSelect.options).find((o) =>
                        o.value === key || (key === 'all' && (o.value === '' || o.value === 'all' || o.value.includes('ทั้งหมด')))
                    );
                    if (optionMatch) statusSelect.value = optionMatch.value;
                }
                renderStaffAttendance();
            });
        });
    }

    function scheduleRender(delay = 100) {
        clearTimeout(renderTimer);
        renderTimer = setTimeout(renderStaffAttendance, delay);
    }

    function init() {
        injectStyles();
        populateDeptSelect();
        bindEvents();
        renderStaffAttendance();

        const tbody = findTargetTableBody();
        if (tbody && !tableObserver) {
            tableObserver = new MutationObserver(() => {
                if (!isRendering) scheduleRender(120);
            });
            tableObserver.observe(tbody, { childList: true, subtree: false });
        }

        window.renderStaffAttendance = renderStaffAttendance;
    }

    document.addEventListener('DOMContentLoaded', () => {
        init();
        setTimeout(renderStaffAttendance, 600);
        setTimeout(renderStaffAttendance, 1800);
    });
})();