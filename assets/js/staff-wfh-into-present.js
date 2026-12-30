(function () {
    const STYLE_ID = 'staffWfhMergedStyle';
    let running = false;

    function injectStyle() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
            .wfh-merged-hide { display: none !important; }
            .wfh-merged-pill {
                display: inline-flex;
                align-items: center;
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

    function isWfhOrTrip(text) {
        const t = (text || '').toLowerCase();
        return t.includes('wfh') || t.includes('ราชการ') || t.includes('นอกสถานที่');
    }

    function getNumber(el) {
        if (!el) return 0;
        const n = parseInt((el.textContent || '').replace(/[^\d]/g, ''), 10);
        return Number.isNaN(n) ? 0 : n;
    }

    function mergeCards() {
        const cards = Array.from(document.querySelectorAll('.card, [class*="card"], [class*="stat"]'));
        let wfhCard = null;
        let presentCard = null;

        for (const el of cards) {
            const txt = (el.innerText || '').trim();
            if (!txt) continue;
            if (!wfhCard && (txt.includes('งานราชการข้างนอก') || (txt.includes('WFH') && txt.includes('ราชการ')))) {
                wfhCard = el;
            }
            if (!presentCard && /^มา(\s|\n|$)/.test(txt)) {
                presentCard = el;
            }
        }

        const wfhNumEl = wfhCard
            ? wfhCard.querySelector('h1, h2, h3, h4, .fw-bold, .fs-2, .fs-3, [class*="count"]')
            : null;
        const wfhCount = getNumber(wfhNumEl || wfhCard);

        if (wfhCard) {
            wfhCard.classList.add('wfh-merged-hide');
        }

        if (presentCard) {
            const numEl = presentCard.querySelector('h1, h2, h3, h4, .fw-bold, .fs-2, .fs-3, [class*="count"]');
            if (numEl) {
                if (!numEl.dataset.basePresent) {
                    numEl.dataset.basePresent = String(getNumber(numEl));
                }
                const total = Number(numEl.dataset.basePresent || 0) + wfhCount;
                numEl.innerHTML = `${total}<span class="wfh-merged-pill">WFH ${wfhCount}</span>`;
            }
        }

        // เอาตัวเลือก WFH ออกจาก dropdown สถานะ
        document.querySelectorAll('select option').forEach((opt) => {
            if (isWfhOrTrip(opt.textContent) || isWfhOrTrip(opt.value)) {
                opt.hidden = true;
                opt.disabled = true;
            }
        });
    }

    function mergeRows() {
        document.querySelectorAll('table tbody tr').forEach((tr) => {
            const cell = tr.lastElementChild;
            if (!cell || cell.dataset.wfhMerged === '1') return;
            const txt = (cell.textContent || '').trim();
            if (isWfhOrTrip(txt)) {
                cell.dataset.wfhMerged = '1';
                cell.dataset.status = 'มา';
                cell.innerHTML = `<span class="badge bg-primary-subtle text-primary border border-primary-subtle">มา · WFH</span>`;
            }
        });
    }

    function apply() {
        if (running) return;
        running = true;
        try {
            injectStyle();
            mergeCards();
            mergeRows();
        } finally {
            running = false;
        }
    }

    const observer = new MutationObserver(apply);
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            apply();
            if (document.body) observer.observe(document.body, { childList: true, subtree: true });
        });
    } else {
        apply();
        if (document.body) observer.observe(document.body, { childList: true, subtree: true });
    }
})();