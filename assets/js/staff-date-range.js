(function () {
    const STYLE_ID = 'staffDateRangeInlineStyle';
    let isMounting = false;
    let observer = null;

    function injectStyle() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
            .staff-range-row {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                flex-wrap: wrap;
            }
            .staff-range-row input[type="date"] {
                min-width: 145px;
            }
            .staff-range-sep {
                color: #64748b;
                font-size: 0.9rem;
                white-space: nowrap;
            }
            .staff-range-clear-btn {
                border: 1px solid #fecdd3;
                background: #fff1f2;
                color: #e11d48;
                border-radius: 8px;
                padding: 4px 10px;
                font-size: 0.85rem;
                cursor: pointer;
                white-space: nowrap;
            }
            .staff-range-clear-btn:hover {
                background: #ffe4e6;
            }
        `;
        document.head.appendChild(style);
    }

    function parseDateNum(raw) {
        if (!raw) return null;
        const s = String(raw).trim();

        // YYYY-MM-DD
        let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
        if (m) {
            let y = Number(m[1]);
            if (y > 2400) y -= 543;
            return y * 10000 + Number(m[2]) * 100 + Number(m[3]);
        }

        // MM/DD/YYYY หรือ DD/MM/YYYY
        m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
        if (m) {
            let y = Number(m[3]);
            if (y > 2400) y -= 543;
            const a = Number(m[1]);
            const b = Number(m[2]);
            const month = a > 12 ? b : a;
            const day = a > 12 ? a : b;
            return y * 10000 + month * 100 + day;
        }

        return null;
    }

    function isStaffAttendanceSectionVisible() {
        const els = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, div, span'));
        return els.some((el) => {
            if (el.children.length > 0) return false;
            if ((el.textContent || '').trim() !== 'สถานะการปฏิบัติงานบุคลากร') return false;
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0;
        });
    }

    function findStartDateInput() {
        const candidates = [
            document.getElementById('staffDateFilter'),
            document.getElementById('staffAttendanceDate'),
            document.getElementById('attendanceDate'),
            document.getElementById('filterDate'),
            ...Array.from(document.querySelectorAll('input[type="date"]'))
        ].filter(Boolean);

        for (const el of candidates) {
            if (el.id === 'staffDateEndInput') continue;
            if (el.closest('.staff-range-row') && el.dataset.staffRangeStart === '1') return el;
            const parentText = el.parentElement?.parentElement?.innerText || '';
            if (el.offsetParent !== null && (parentText.includes('วันที่ตรวจสอบ') || parentText.includes('สถานะการปฏิบัติงานบุคลากร'))) {
                return el;
            }
        }
        return null;
    }

    function updateSummaryCards(rows) {
        const visibleRows = rows.filter((tr) => tr.style.display !== 'none');
        const counts = {
            total: visibleRows.length,
            present: 0,
            wfh: 0,
            leave: 0,
            absent: 0,
            missing: 0
        };

        visibleRows.forEach((tr) => {
            const text = tr.innerText || '';
            if (text.includes('ไม่ได้ลงบันทึก')) counts.missing += 1;
            else if (text.includes('WFH') || text.includes('ราชการ')) counts.wfh += 1;
            else if (text.includes('ลา')) counts.leave += 1;
            else if (text.includes('ไม่มา')) counts.absent += 1;
            else if (text.includes('มา')) counts.present += 1;
        });

        const cards = Array.from(document.querySelectorAll('.card, [class*="card"], [class*="stat"]'));
        cards.forEach((card) => {
            if (card.offsetParent === null) return;
            const txt = card.innerText || '';
            const numEl = card.querySelector('h1, h2, h3, h4, .fw-bold, .fs-2, .fs-3, [class*="count"]');
            if (!numEl || numEl.children.length > 0) return;

            if (txt.includes('ทั้งหมด') && txt.includes('140')) numEl.textContent = String(counts.total);
            else if (txt.startsWith('มา') || /\bมา\b/.test(txt)) numEl.textContent = String(counts.present);
            else if (txt.includes('WFH') || txt.includes('ราชการ')) numEl.textContent = String(counts.wfh);
            else if (txt.includes('ลา') && !txt.includes('ไม่ได้ลงบันทึก')) numEl.textContent = String(counts.leave);
            else if (txt.includes('ไม่มา')) numEl.textContent = String(counts.absent);
            else if (txt.includes('ไม่ได้ลงบันทึก')) numEl.textContent = String(counts.missing);
        });
    }

    function applyDateRangeFilter(startInput, endInput) {
        const startNum = parseDateNum(startInput.value);
        const endNum = parseDateNum(endInput.value || startInput.value);

        window.__staffDateRange = startNum || endNum
            ? { start: startInput.value || '', end: endInput.value || startInput.value || '' }
            : null;

        const rows = Array.from(document.querySelectorAll('table tbody tr'));
        rows.forEach((tr) => {
            if (!startNum && !endNum) {
                tr.style.display = '';
                return;
            }
            const rawDate =
                tr.dataset.date ||
                tr.getAttribute('data-date') ||
                tr.textContent.match(/\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{4}/)?.[0] ||
                '';
            const rowNum = parseDateNum(rawDate);
            if (!rowNum) return;

            const okStart = !startNum || rowNum >= startNum;
            const okEnd = !endNum || rowNum <= endNum;
            tr.style.display = okStart && okEnd ? '' : 'none';
        });

        updateSummaryCards(rows);
    }

    function mount() {
        if (isMounting || !isStaffAttendanceSectionVisible()) return;
        const startInput = findStartDateInput();
        if (!startInput || startInput.dataset.staffRangeStart === '1') return;

        isMounting = true;
        if (observer) observer.disconnect();

        try {
            injectStyle();
            startInput.dataset.staffRangeStart = '1';

            const label =
                startInput.closest('.col, .col-md-3, .col-lg-3, [class*="col-"], div')?.querySelector('label, .form-label') ||
                startInput.parentElement?.previousElementSibling;
            if (label && (label.textContent || '').includes('วันที่ตรวจสอบ')) {
                label.textContent = 'ช่วงวันที่ตรวจสอบ (ถึง)';
            }

            const endInput = document.createElement('input');
            endInput.type = 'date';
            endInput.id = 'staffDateEndInput';
            endInput.className = startInput.className || 'form-control';
            endInput.value = startInput.value || '';

            const sep = document.createElement('span');
            sep.className = 'staff-range-sep';
            sep.textContent = 'ถึง';

            const clearBtn = document.createElement('button');
            clearBtn.type = 'button';
            clearBtn.className = 'staff-range-clear-btn';
            clearBtn.textContent = 'ล้าง';

            const row = document.createElement('div');
            row.className = 'staff-range-row';

            const parent = startInput.parentElement;
            if (!parent) return;

            parent.insertBefore(row, startInput);
            row.appendChild(startInput);
            row.appendChild(sep);
            row.appendChild(endInput);
            row.appendChild(clearBtn);

            const onChange = () => {
                if (startInput.value && endInput.value && endInput.value < startInput.value) {
                    endInput.value = startInput.value;
                }
                applyDateRangeFilter(startInput, endInput);
            };

            startInput.addEventListener('change', onChange);
            endInput.addEventListener('change', onChange);

            clearBtn.addEventListener('click', () => {
                startInput.value = '';
                endInput.value = '';
                applyDateRangeFilter(startInput, endInput);
                startInput.dispatchEvent(new Event('change', { bubbles: true }));
            });
        } finally {
            isMounting = false;
            if (observer && document.body) {
                observer.observe(document.body, { childList: true, subtree: true });
            }
        }
    }

    observer = new MutationObserver(() => mount());

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            mount();
            if (document.body) observer.observe(document.body, { childList: true, subtree: true });
        });
    } else {
        mount();
        if (document.body) observer.observe(document.body, { childList: true, subtree: true });
    }
})();