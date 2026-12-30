(function () {
    const ALL_13_DEPARTMENTS = [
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

    const DEPT_ALIAS_MAP = {
        'บริหารทั่วไป': 'กลุ่มบริหารทั่วไป',
        'กลุ่มบริหารทั่วไป': 'กลุ่มบริหารทั่วไป',
        'พัฒนาองค์กร': 'กลุ่มพัฒนาองค์กร',
        'กลุ่มพัฒนาองค์กร': 'กลุ่มพัฒนาองค์กร',
        'ยุทธศาสตร์และแผนงาน': 'กลุ่มยุทธศาสตร์และแผนงาน',
        'กลุ่มยุทธศาสตร์และแผนงาน': 'กลุ่มยุทธศาสตร์และแผนงาน',
        'พนว': 'กลุ่มพัฒนานวัตกรรมและวิจัย',
        'พัฒนานวัตกรรมและวิจัย': 'กลุ่มพัฒนานวัตกรรมและวิจัย',
        'กลุ่มพัฒนานวัตกรรมและวิจัย': 'กลุ่มพัฒนานวัตกรรมและวิจัย',
        'สื่อสารความเสี่ยงโรคและภัยสุขภาพ': 'กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ',
        'กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ': 'กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ',
        'ระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข': 'กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข',
        'กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข': 'กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข',
        'โรคติดต่อ': 'กลุ่มโรคติดต่อ',
        'กลุ่มโรคติดต่อ': 'กลุ่มโรคติดต่อ',
        'โรคติดต่อเรื้อรัง': 'กลุ่มโรคติดต่อเรื้อรัง',
        'กลุ่มโรคติดต่อเรื้อรัง': 'กลุ่มโรคติดต่อเรื้อรัง',
        'โรคไม่ติดต่อ': 'กลุ่มโรคไม่ติดต่อ',
        'กลุ่มโรคไม่ติดต่อ': 'กลุ่มโรคไม่ติดต่อ',
        'envocc': 'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม',
        'โรคจากการประกอบอาชีพและสิ่งแวดล้อม': 'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม',
        'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม': 'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม',
        'แมลง': 'กลุ่มโรคติดต่อนำโดยแมลง',
        'โรคติดต่อนำโดยแมลง': 'กลุ่มโรคติดต่อนำโดยแมลง',
        'กลุ่มโรคติดต่อนำโดยแมลง': 'กลุ่มโรคติดต่อนำโดยแมลง',
        'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1': 'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 จังหวัดกำแพงเพชร',
        'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 จังหวัดกำแพงเพชร': 'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 จังหวัดกำแพงเพชร',
        'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2': 'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 จังหวัดนครสวรรค์',
        'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 จังหวัดนครสวรรค์': 'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 จังหวัดนครสวรรค์'
    };

    let isPatching = false;
    let patchTimer = null;
    let observer = null;

    function normalizeDeptName(raw) {
        const clean = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!clean) return '';
        const lower = clean.toLowerCase();
        if (DEPT_ALIAS_MAP[lower]) return DEPT_ALIAS_MAP[lower];
        if (DEPT_ALIAS_MAP[clean]) return DEPT_ALIAS_MAP[clean];

        if (lower.includes('envocc') || clean.includes('ประกอบอาชีพ')) {
            return 'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม';
        }
        if (clean === 'พนว' || clean.includes('นวัตกรรม')) {
            return 'กลุ่มพัฒนานวัตกรรมและวิจัย';
        }
        if (clean === 'แมลง' || clean.includes('นำโดยแมลง')) {
            return clean.includes('3.1')
                ? 'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 จังหวัดกำแพงเพชร'
                : clean.includes('3.2')
                    ? 'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 จังหวัดนครสวรรค์'
                    : 'กลุ่มโรคติดต่อนำโดยแมลง';
        }
        if (clean.includes('บริหารทั่วไป')) return 'กลุ่มบริหารทั่วไป';
        if (clean.includes('พัฒนาองค์กร')) return 'กลุ่มพัฒนาองค์กร';
        if (clean.includes('ยุทธศาสตร์')) return 'กลุ่มยุทธศาสตร์และแผนงาน';
        if (clean.includes('สื่อสารความเสี่ยง')) return 'กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ';
        if (clean.includes('ระบาดวิทยา')) return 'กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข';
        if (clean.includes('ติดต่อเรื้อรัง')) return 'กลุ่มโรคติดต่อเรื้อรัง';
        if (clean.includes('ไม่ติดต่อ')) return 'กลุ่มโรคไม่ติดต่อ';
        if (clean.includes('โรคติดต่อ')) return 'กลุ่มโรคติดต่อ';

        return clean;
    }

    function findDeptSelect() {
        const candidates = [
            document.getElementById('filterDept'),
            document.getElementById('deptFilter'),
            document.getElementById('adminDeptFilter'),
            ...Array.from(document.querySelectorAll('select'))
        ].filter(Boolean);

        for (const el of candidates) {
            const text = Array.from(el.options || []).map((o) => o.textContent || '').join(' ');
            if (text.includes('ทุกกลุ่มงาน') || text.includes('EnvOcc') || text.includes('บริหารทั่วไป')) {
                return el;
            }
        }
        return null;
    }

    function populateDeptDropdown(selectEl) {
        if (!selectEl) return;
        const previousValue = normalizeDeptName(selectEl.value);

        selectEl.innerHTML = '';

        const allOpt = document.createElement('option');
        allOpt.value = '';
        allOpt.textContent = '-- ทุกกลุ่มงาน (13 กลุ่มงาน) --';
        selectEl.appendChild(allOpt);

        ALL_13_DEPARTMENTS.forEach((dept) => {
            const opt = document.createElement('option');
            opt.value = dept;
            opt.textContent = dept;
            selectEl.appendChild(opt);
        });

        if (previousValue && ALL_13_DEPARTMENTS.includes(previousValue)) {
            selectEl.value = previousValue;
        } else {
            selectEl.value = '';
        }
    }

    function normalizeTableDeptCells() {
        const tables = Array.from(document.querySelectorAll('table'));
        tables.forEach((table) => {
            const headers = Array.from(table.querySelectorAll('thead th')).map((th) => (th.textContent || '').trim());
            const deptColIndex = headers.findIndex((h) => h.includes('กลุ่มงาน'));
            if (deptColIndex === -1) return;

            table.querySelectorAll('tbody tr').forEach((tr) => {
                const cells = Array.from(tr.children).filter((el) => el.tagName === 'TD');
                const cell = cells[deptColIndex];
                if (!cell) return;

                const normalized = normalizeDeptName(cell.textContent);
                if (normalized) {
                    cell.textContent = normalized;
                    tr.dataset.dept = normalized;
                }
            });
        });
    }

    function updateDeptCountCard() {
        const cards = Array.from(document.querySelectorAll('.card, [class*="card"], [class*="stat"]'));
        cards.forEach((card) => {
            const text = card.textContent || '';
            if (!text.includes('จำนวนกลุ่มงาน')) return;

            const numEl = card.querySelector('h1, h2, h3, h4, .fw-bold, .fs-2, .fs-3, [class*="count"], [class*="value"]');
            if (numEl && numEl.children.length === 0) {
                numEl.textContent = String(ALL_13_DEPARTMENTS.length);
            }
        });
    }

    function patchFilterLogic(selectEl) {
        if (!selectEl || selectEl.dataset.deptPatched === '1') return;
        selectEl.dataset.deptPatched = '1';

        selectEl.addEventListener('change', () => {
            const selected = normalizeDeptName(selectEl.value);
            const tables = Array.from(document.querySelectorAll('table'));

            tables.forEach((table) => {
                const headers = Array.from(table.querySelectorAll('thead th')).map((th) => (th.textContent || '').trim());
                const deptColIndex = headers.findIndex((h) => h.includes('กลุ่มงาน'));
                if (deptColIndex === -1) return;

                table.querySelectorAll('tbody tr').forEach((tr) => {
                    const cells = Array.from(tr.children).filter((el) => el.tagName === 'TD');
                    if (!cells.length) return;
                    const rowDept = normalizeDeptName(tr.dataset.dept || (cells[deptColIndex] ? cells[deptColIndex].textContent : ''));
                    const visible = !selected || rowDept === selected;
                    tr.style.display = visible ? '' : 'none';
                });
            });

            schedulePatch(120);
        });
    }

    function runPatch() {
        if (isPatching) return;
        isPatching = true;
        if (observer) observer.disconnect();

        try {
            const selectEl = findDeptSelect();
            if (selectEl) {
                populateDeptDropdown(selectEl);
                patchFilterLogic(selectEl);
            }
            normalizeTableDeptCells();
            updateDeptCountCard();
        } finally {
            isPatching = false;
            if (observer && document.body) {
                observer.observe(document.body, { childList: true, subtree: true });
            }
        }
    }

    function schedulePatch(delay = 120) {
        clearTimeout(patchTimer);
        patchTimer = setTimeout(runPatch, delay);
    }

    window.ALL_13_DEPARTMENTS = ALL_13_DEPARTMENTS;
    window.normalizeDeptName = normalizeDeptName;

    function init() {
        runPatch();
        if (!observer && document.body) {
            observer = new MutationObserver(() => {
                if (!isPatching) schedulePatch(180);
            });
            observer.observe(document.body, { childList: true, subtree: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            init();
            setTimeout(runPatch, 600);
            setTimeout(runPatch, 1600);
        });
    } else {
        init();
        setTimeout(runPatch, 600);
        setTimeout(runPatch, 1600);
    }
})();