(function () {
    const STYLE_ID = 'staffWfhScanMergeStyle';
    let busy = false;

    function injectStyle() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
            .staff-wfh-hidden {
                display: none !important;
            }
            .staff-scan-wfh-pill {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                margin-left: 8px;
                padding: 2px 8px;
                border-radius: 999px;
                font-size: 0.78rem;
                font-weight: 600;
                background: #eff6ff;
                color: #1d4ed8;
                border: 1px solid #bfdbfe;
                vertical-align: middle;
            }
        `;
        document.head.appendChild(style);
    }

    function isWfhText(str) {
        const s = (str || '').toLowerCase();
        return s.includes('wfh') || s.includes('ราชการ') || s.includes('นอกสถานที่');
    }

    function extractNum(el) {
        if (!el) return 0;
        const n = parseInt((el.textContent || '').replace(/[^\d]/g, ''), 10);
        return Number.isNaN(n) ? 0 : n;
    }

    function mergeWfhIntoScanCard() {
        const cardCandidates = Array.from(document.querySelectorAll('.card, [class*="card"], [class*="stat"]'));
        let wfhCard = null;
        let scanCard = null;

        for (const el of cardCandidates) {
            const text = (el.innerText || '').trim();
            if (!text) continue;
            if (!wfhCard && (text.includes('งานราชการข้างนอก') || (text.includes('WFH') && text.includes('ราชการ')))) {
                wfhCard = el;
            }
            if (!scanCard && (/^มา(\s|\n|$)/.test(text) || text.includes('สแกนนิ้ว'))) {
                scanCard = el;
            }
        }

        const wfhNumEl = wfhCard
            ? wfhCard.querySelector('h1, h2, h3, h4, .fw-bold, .fs-2, .fs-3, [class*="count"]')
            : null;
        const wfhCount = extractNum(wfhNumEl || wfhCard);

        if (wfhCard) {
            wfhCard.classList.add('staff-wfh-hidden');
        }

        if (scanCard) {
            const numEl = scanCard.querySelector('h1, h2, h3, h4, .fw-bold, .fs-2, .fs-3, [class*="count"]');
            if (numEl) {
                if (!numEl.dataset.basePresent) {
                    numEl.dataset.basePresent = String(extractNum(numEl));
                }
                const basePresent = Number(numEl.dataset.basePresent || 0);
                const total = basePresent + wfhCount;
                numEl.innerHTML = `${total}<span class="staff-scan-wfh-pill">WFH ${wfhCount}</span>`;
            }
        }

        // ซ่อนปุ่ม/แท็บ/ตัวเลือก WFH แยกในตัวกรอง ถ้ามี
        document.querySelectorAll('button, a, .nav-link, .btn').forEach((btn) => {
            const t = (btn.textContent || '').trim();
            if (t === 'ข้อมูลสแกนนิ้ว') return;
            if (isWfhText(t) && !t.includes('ทั้งหมด')) {
                btn.classList.add('staff-wfh-hidden');
            }
        });
    }

    function relabelRows() {
        document.querySelectorAll('table tbody tr').forEach((tr) => {
            const lastCell = tr.lastElementChild;
            if (!lastCell || lastCell.dataset.wfhDone === '1') return;
            const t = (lastCell.textContent || '').trim();
            if (isWfhText(t)) {
                lastCell.dataset.wfhDone = '1';
                lastCell.dataset.statusGroup = 'มา';
                lastCell.innerHTML = `<span class="badge bg-primary-subtle text-primary border border-primary-subtle">มา · WFH</span>`;
            }
        });
    }

    function run() {
        if (busy) return;
        busy = true;
        try {
            injectStyle();
            mergeWfhIntoScanCard();
            relabelRows();
        } finally {
            busy = false;
        }
    }

    const obs = new MutationObserver(run);
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            run();
            if (document.body) obs.observe(document.body, { childList: true, subtree: true });
        });
    } else {
        run();
        if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    }
})();