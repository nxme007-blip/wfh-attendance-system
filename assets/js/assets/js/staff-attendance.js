(function () {
    const STYLE_ID = 'staffWfhIntoPresentStyle';
    let busy = false;

    function injectStyle() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
            .wfh-sub-tag {
                display: inline-block;
                margin-left: 6px;
                padding: 1px 7px;
                border-radius: 999px;
                font-size: 0.78rem;
                font-weight: 600;
                background: #eff6ff;
                color: #1d4ed8;
                border: 1px solid #bfdbfe;
                vertical-align: middle;
            }
            .staff-card-hidden {
                display: none !important;
            }
        `;
        document.head.appendChild(style);
    }

    function isWfhStatusText(txt) {
        const t = (txt || '').toLowerCase();
        return t.includes('wfh') || t.includes('ราชการ') || t.includes('นอกสถานที่');
    }

    function hideWfhCardAndMergeIntoPresent() {
        const cards = Array.from(document.querySelectorAll('.card, [class*="card"], [class*="stat"]'));
        let presentCard = null;
        let wfhCard = null;

        cards.forEach((card) => {
            if (card.offsetParent === null && !card.classList.contains('staff-card-hidden')) return;
            const raw = (card.innerText || '').trim();
            if (raw.includes('งานราชการข้างนอก') || (raw.includes('WFH') && raw.includes('ราชการ'))) {
                wfhCard = card;
            } else if (/^มา(\s|\n|$)/.test(raw) || raw.startsWith('มา\n')) {
                presentCard = card;
            }
        });

        const getNum = (card) => {
            if (!card) return 0;
            const el = card.querySelector('h1, h2, h3, h4, .fw-bold, .fs-2, .fs-3, [class*="count"]');
            const n = parseInt((el ? el.textContent : card.innerText || '').replace(/[^\d]/g, ''), 10);
            return Number.isNaN(n) ? 0 : n;
        };

        if (wfhCard) {
            wfhCard.classList.add('staff-card-hidden');
        }

        if (presentCard) {
            const numEl = presentCard.querySelector('h1, h2, h3, h4, .fw-bold, .fs-2, .fs-3, [class*="count"]');
            const wfhCount = getNum(wfhCard);
            const basePresent = Number(presentCard.dataset.basePresent || getNum(presentCard));
            if (!presentCard.dataset.basePresent) {
                presentCard.dataset.basePresent = String(basePresent);
            }
            const merged = basePresent + (presentCard.dataset.mergedApplied === '1' ? 0 : wfhCount);

            if (numEl) {
                numEl.dataset.mergedValue = String(merged);
                numEl.innerHTML = `${merged} <span class="wfh-sub-tag">WFH ${wfhCount}</span>`;
            }
            presentCard.dataset.mergedApplied = '1';
        }
    }

    function relabelTableWfhBadges() {
        const rows = Array.from(document.querySelectorAll('table tbody tr'));
        rows.forEach((tr) => {
            const cells = Array.from(tr.children);
            const statusCell = cells[cells.length - 1];
            if (!statusCell) return;
            const txt = (statusCell.textContent || '').trim();
            if (isWfhStatusText(txt) && statusCell.dataset.wfhRelabeled !== '1') {
                statusCell.dataset.wfhRelabeled = '1';
                statusCell.dataset.group = 'มา';
                statusCell.innerHTML = `<span class="badge bg-primary-subtle text-primary border border-primary-subtle">WFH</span>`;
            }
        });
    }

    function syncStatusSelect() {
        const selects = Array.from(document.querySelectorAll('select'));
        selects.forEach((sel) => {
            const labelText = (sel.parentElement?.innerText || '').toLowerCase();
            if (!labelText.includes('สถานะ')) return;
            Array.from(sel.options).forEach((opt) => {
                if (isWfhStatusText(opt.textContent) || isWfhStatusText(opt.value)) {
                    opt.hidden = true;
                    opt.disabled = true;
                }
            });
        });
    }

    function applyAll() {
        if (busy) return;
        busy = true;
        try {
            injectStyle();
            hideWfhCardAndMergeIntoPresent();
            relabelTableWfhBadges();
            syncStatusSelect();
        } finally {
            busy = false;
        }
    }

    const observer = new MutationObserver(() => applyAll());
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            applyAll();
            if (document.body) observer.observe(document.body, { childList: true, subtree: true });
        });
    } else {
        applyAll();
        if (document.body) observer.observe(document.body, { childList: true, subtree: true });
    }