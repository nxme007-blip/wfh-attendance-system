(function () {
    function parseAnyDate(val) {
        if (!val) return null;
        const s = String(val).trim();

        // YYYY-MM-DD
        let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
        if (m) {
            let y = Number(m[1]);
            if (y > 2400) y -= 543;
            return new Date(y, Number(m[2]) - 1, Number(m[3]));
        }

        // DD/MM/YYYY หรือ MM/DD/YYYY (รองรับ พ.ศ.)
        m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
        if (m) {
            let y = Number(m[3]);
            if (y > 2400) y -= 543;
            const a = Number(m[1]);
            const b = Number(m[2]);
            const day = a > 12 ? a : b;
            const month = a > 12 ? b : a;
            return new Date(y, month - 1, day);
        }

        const d = new Date(s);
        return Number.isNaN(d.getTime()) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
    }

    function toDayNum(dateObj) {
        if (!dateObj) return null;
        return dateObj.getFullYear() * 10000 + (dateObj.getMonth() + 1) * 100 + dateObj.getDate();
    }

    function findStaffDateInput() {
        const byId = document.getElementById('staffDateFilter') || document.getElementById('filterDate');
        if (byId && byId.type === 'date') return byId;

        const labels = Array.from(document.querySelectorAll('label, .form-label'));
        for (const lbl of labels) {
            if ((lbl.textContent || '').includes('วันที่ตรวจสอบ')) {
                const input = lbl.parentElement && lbl.parentElement.querySelector('input[type="date"]');
                if (input) return input;
            }
        }
        return null;
    }

    function applyRangeFilter(startInput, endInput) {
        const startNum = toDayNum(parseAnyDate(startInput.value));
        const endNum = toDayNum(parseAnyDate(endInput.value));

        const rows = Array.from(document.querySelectorAll('table tbody tr'));
        rows.forEach((tr) => {
            const rawDate =
                tr.dataset.date ||
                tr.getAttribute('data-date') ||
                tr.textContent.match(/\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{4}/)?.[0] ||
                '';

            if (!startNum && !endNum) {
                tr.style.display = '';
                return;
            }

            const rowNum = toDayNum(parseAnyDate(rawDate));
            if (!rowNum) {
                tr.style.display = '';
                return;
            }

            const okStart = !startNum || rowNum >= startNum;
            const okEnd = !endNum || rowNum <= endNum;
            tr.style.display = okStart && okEnd ? '' : 'none';
        });
    }

    function mountRangeInputs() {
        const startInput = findStaffDateInput();
        if (!startInput || startInput.dataset.rangeMounted === '1') return;
        startInput.dataset.rangeMounted = '1';

        const label =
            document.querySelector(`label[for="${startInput.id}"]`) ||
            startInput.closest('div')?.previousElementSibling;
        if (label && (label.textContent || '').includes('วันที่ตรวจสอบ')) {
            label.textContent = 'ช่วงวันที่ตรวจสอบ (ถึง)';
        }

        const wrap = document.createElement('div');
        wrap.className = 'd-flex align-items-center gap-2 flex-wrap';

        const sep = document.createElement('span');
        sep.className = 'text-muted small';
        sep.textContent = 'ถึง';

        const endInput = document.createElement('input');
        endInput.type = 'date';
        endInput.id = 'staffDateEndFilter';
        endInput.className = startInput.className || 'form-control';
        endInput.value = startInput.value || '';

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'btn btn-outline-secondary btn-sm';
        clearBtn.textContent = 'ล้าง';

        startInput.parentNode.insertBefore(wrap, startInput);
        wrap.appendChild(startInput);
        wrap.appendChild(sep);
        wrap.appendChild(endInput);
        wrap.appendChild(clearBtn);

        const onChange = () => {
            if (startInput.value && endInput.value && endInput.value < startInput.value) {
                endInput.value = startInput.value;
            }
            startInput.dispatchEvent(new Event('change', { bubbles: true }));
            applyRangeFilter(startInput, endInput);
        };

        startInput.addEventListener('change', onChange);
        endInput.addEventListener('change', onChange);

        clearBtn.addEventListener('click', () => {
            startInput.value = '';
            endInput.value = '';
            startInput.dispatchEvent(new Event('change', { bubbles: true }));
            applyRangeFilter(startInput, endInput);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(mountRangeInputs, 200));
    } else {
        setTimeout(mountRangeInputs, 200);
    }
})();