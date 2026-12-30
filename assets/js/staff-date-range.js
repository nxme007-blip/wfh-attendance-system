(function () {
    const STYLE_ID = 'staffDateRangeCapsuleStyle';
    let isEnhancing = false;
    let timer = null;

    function toIsoDate(dateObj) {
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, '0');
        const d = String(dateObj.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
            .staff-range-host {
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 8px;
                width: 100%;
            }
            .staff-range-capsule {
                display: inline-flex;
                align-items: center;
                gap: 10px;
                padding: 6px 8px 6px 14px;
                border: 1px solid #cbd5e1;
                border-radius: 16px;
                background: #ffffff;
                box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
                max-width: 100%;
            }
            .staff-range-capsule input[type="date"] {
                border: none;
                background: transparent;
                padding: 4px 2px;
                font-size: 0.95rem;
                color: #1e293b;
                outline: none;
                width: 142px;
            }
            .staff-range-sep {
                color: #64748b;
                font-size: 0.92rem;
                user-select: none;
                white-space: nowrap;
            }
            .staff-range-clear {
                width: 38px;
                height: 38px;
                border-radius: 12px;
                border: 1px solid #fecdd3;
                background: #fff1f2;
                color: #e11d48;
                font-size: 1.05rem;
                font-weight: 700;
                line-height: 1;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                flex-shrink: 0;
            }
            .staff-range-clear:hover {
                background: #ffe4e6;
            }
            .staff-range-presets {
                display: inline-flex;
                align-items: center;
                gap: 6px;
            }
            .staff-range-preset-btn {
                border: 1px solid #cbd5e1;
                background: #ffffff;
                color: #334155;
                border-radius: 10px;
                padding: 3px 10px;
                font-size: 0.84rem;
                cursor: pointer;
            }
            .staff-range-preset-btn.is-active,
            .staff-range-preset-btn:hover {
                border-color: #3b82f6;
                color: #1d4ed8;
                background: #eff6ff;
            }
        `;
        document.head.appendChild(style);
    }

    function findDateInput() {
        const byId = document.getElementById('filterDate') || document.getElementById('checkDate');
        if (byId && byId.type === 'date') return byId;

        const labels = Array.from(document.querySelectorAll('label, .form-label'));
        for (const lbl of labels) {
            if ((lbl.textContent || '').includes('วันที่ตรวจสอบ')) {
                const container = lbl.parentElement;
                const input = container && container.querySelector('input[type="date"]');
                if (input) return input;
            }
        }
        return document.querySelector('input[type="date"]');
    }

    function dispatchChange(el) {
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function filterTableByRange(startIso, endIso) {
        if (!startIso && !endIso) {
            window.__staffDateRange = null;
            return;
        }
        window.__staffDateRange = { startIso: startIso || endIso, endIso: endIso || startIso };

        const rows = Array.from(document.querySelectorAll('table tbody tr'));
        rows.forEach((tr) => {
            const rowDate = (tr.dataset.date || tr.getAttribute('data-date') || '').trim();
            if (!rowDate) return;
            const afterStart = !startIso || rowDate >= startIso;
            const beforeEnd = !endIso || rowDate <= endIso;
            tr.style.display = afterStart && beforeEnd ? '' : 'none';
        });
    }

    function enhanceDateFilter() {
        if (isEnhancing) return;
        const primaryInput = findDateInput();
        if (!primaryInput || primaryInput.dataset.rangeEnhanced === '1') return;

        isEnhancing = true;
        try {
            injectStyles();
            primaryInput.dataset.rangeEnhanced = '1';

            const label = document.querySelector(`label[for="${primaryInput.id}"]`) ||
                primaryInput.closest('div')?.previousElementSibling;
            if (label && (label.textContent || '').includes('วันที่ตรวจสอบ')) {
                label.textContent = 'ช่วงวันที่ตรวจสอบ';
            }

            const endInput = document.createElement('input');
            endInput.type = 'date';
            endInput.id = `${primaryInput.id || 'filterDate'}End`;
            endInput.value = primaryInput.value || '';

            const clearBtn = document.createElement('button');
            clearBtn.type = 'button';
            clearBtn.className = 'staff-range-clear';
            clearBtn.title = 'ล้างช่วงวันที่';
            clearBtn.textContent = '×';

            const capsule = document.createElement('div');
            capsule.className = 'staff-range-capsule';

            const sep = document.createElement('span');
            sep.className = 'staff-range-sep';
            sep.textContent = 'ถึง';

            const parent = primaryInput.parentElement;
            if (!parent) return;

            parent.insertBefore(capsule, primaryInput);
            capsule.appendChild(primaryInput);
            capsule.appendChild(sep);
            capsule.appendChild(endInput);
            capsule.appendChild(clearBtn);

            const presetsWrap = document.createElement('div');
            presetsWrap.className = 'staff-range-presets';

            const presets = [
                { label: 'วันนี้', days: 0 },
                { label: '7 วัน', days: 6 },
                { label: '30 วัน', days: 29 }
            ];

            const presetButtons = presets.map((p) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'staff-range-preset-btn';
                btn.textContent = p.label;
                btn.addEventListener('click', () => {
                    const today = new Date();
                    const start = new Date(today);
                    start.setDate(today.getDate() - p.days);
                    primaryInput.value = toIsoDate(start);
                    endInput.value = toIsoDate(today);
                    presetButtons.forEach((b) => b.classList.remove('is-active'));
                    btn.classList.add('is-active');
                    dispatchChange(primaryInput);
                    filterTableByRange(primaryInput.value, endInput.value);
                });
                presetsWrap.appendChild(btn);
                return btn;
            });

            const host = document.createElement('div');
            host.className = 'staff-range-host';
            capsule.parentNode.insertBefore(host, capsule);
            host.appendChild(capsule);
            host.appendChild(presetsWrap);

            const syncRange = () => {
                if (endInput.value && primaryInput.value && endInput.value < primaryInput.value) {
                    endInput.value = primaryInput.value;
                }
                presetButtons.forEach((b) => b.classList.remove('is-active'));
                dispatchChange(primaryInput);
                filterTableByRange(primaryInput.value, endInput.value);
            };

            primaryInput.addEventListener('change', syncRange);
            endInput.addEventListener('change', syncRange);

            clearBtn.addEventListener('click', () => {
                primaryInput.value = '';
                endInput.value = '';
                window.__staffDateRange = null;
                presetButtons.forEach((b) => b.classList.remove('is-active'));
                dispatchChange(primaryInput);
                document.querySelectorAll('table tbody tr').forEach((tr) => {
                    tr.style.display = '';
                });
            });
        } finally {
            isEnhancing = false;
        }
    }

    function scheduleEnhance(delay = 120) {
        clearTimeout(timer);
        timer = setTimeout(enhanceDateFilter, delay);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            enhanceDateFilter();
            setTimeout(enhanceDateFilter, 500);
        });
    } else {
        enhanceDateFilter();
        setTimeout(enhanceDateFilter, 500);
    }

    const observer = new MutationObserver(() => {
        if (!isEnhancing) scheduleEnhance(180);
    });
    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
    }
})();