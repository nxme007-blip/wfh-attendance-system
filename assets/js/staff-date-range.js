(function () {
    function isStaffViewVisible() {
        const heading = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, div')).find(
            (el) => el.children.length === 0 && (el.textContent || '').trim() === 'สถานะการปฏิบัติงานบุคลากร'
        );
        if (!heading) return false;
        const rect = heading.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
    }

    function findDateInputInStaffSection() {
        const directIds = ['staffDateFilter', 'staffAttendanceDate', 'attendanceDate', 'filterDate'];
        for (const id of directIds) {
            const el = document.getElementById(id);
            if (el && el.type === 'date' && el.offsetParent !== null) return el;
        }

        const labels = Array.from(document.querySelectorAll('label, .form-label, div, span'));
        for (const lbl of labels) {
            if (lbl.children.length === 0 && (lbl.textContent || '').trim() === 'วันที่ตรวจสอบ') {
                const box = lbl.parentElement;
                const input = box && box.querySelector('input[type="date"]');
                if (input && input.offsetParent !== null) return input;
            }
        }
        return null;
    }

    function mountRange() {
        if (!isStaffViewVisible()) return;
        const startInput = findDateInputInStaffSection();
        if (!startInput || startInput.dataset.rangeDone === '1') return;
        startInput.dataset.rangeDone = '1';

        const label = startInput.parentElement?.querySelector('label, .form-label');
        if (label) label.textContent = 'ช่วงวันที่ตรวจสอบ';

        const wrap = document.createElement('div');
        wrap.className = 'd-flex align-items-center gap-2 flex-wrap';

        const sep = document.createElement('span');
        sep.className = 'text-muted small';
        sep.textContent = 'ถึง';

        const endInput = document.createElement('input');
        endInput.type = 'date';
        endInput.id = 'staffDateEnd';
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

        const syncAndTrigger = () => {
            if (startInput.value && endInput.value && endInput.value < startInput.value) {
                endInput.value = startInput.value;
            }
            window.__staffAttendanceDateRange = {
                start: startInput.value || '',
                end: endInput.value || startInput.value || ''
            };
            startInput.dispatchEvent(new Event('input', { bubbles: true }));
            startInput.dispatchEvent(new Event('change', { bubbles: true }));
        };

        startInput.addEventListener('change', syncAndTrigger);
        endInput.addEventListener('change', syncAndTrigger);

        clearBtn.addEventListener('click', () => {
            startInput.value = '';
            endInput.value = '';
            window.__staffAttendanceDateRange = null;
            startInput.dispatchEvent(new Event('input', { bubbles: true }));
            startInput.dispatchEvent(new Event('change', { bubbles: true }));
        });
    }

    const observer = new MutationObserver(() => mountRange());
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            mountRange();
            observer.observe(document.body, { childList: true, subtree: true });
        });
    } else {
        mountRange();
        if (document.body) observer.observe(document.body, { childList: true, subtree: true });
    }
})();