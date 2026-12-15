(function () {
    const THAI_MONTHS = {
        'มกราคม': '01', 'ม.ค.': '01',
        'กุมภาพันธ์': '02', 'ก.พ.': '02',
        'มีนาคม': '03', 'มี.ค.': '03',
        'เมษายน': '04', 'เม.ย.': '04',
        'พฤษภาคม': '05', 'พ.ค.': '05',
        'มิถุนายน': '06', 'มิ.ย.': '06',
        'กรกฎาคม': '07', 'ก.ค.': '07',
        'สิงหาคม': '08', 'ส.ค.': '08',
        'กันยายน': '09', 'ก.ย.': '09',
        'ตุลาคม': '10', 'ต.ค.': '10',
        'พฤศจิกายน': '11', 'พ.ย.': '11',
        'ธันวาคม': '12', 'ธ.ค.': '12'
    };

    const THAI_MONTH_NAMES_FULL = [
        'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];

    let startDateIso = '';
    let endDateIso = '';

    function parseDateToIso(raw) {
        const s = String(raw || '').trim();
        if (!s || s === '-') return '';

        const isoMatch = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
        if (isoMatch) {
            let y = parseInt(isoMatch[1], 10);
            if (y > 2400) y -= 543;
            return `${y}-${isoMatch[2].padStart(2, '0')}-${isoMatch[3].padStart(2, '0')}`;
        }

        const slashMatch = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
        if (slashMatch) {
            let y = parseInt(slashMatch[3], 10);
            if (y > 2400) y -= 543;
            const p1 = parseInt(slashMatch[1], 10);
            const p2 = parseInt(slashMatch[2], 10);
            // รองรับทั้ง dd/mm/yyyy และ mm/dd/yyyy
            if (p1 > 12) {
                return `${y}-${String(p2).padStart(2, '0')}-${String(p1).padStart(2, '0')}`;
            }
            return `${y}-${String(p1).padStart(2, '0')}-${String(p2).padStart(2, '0')}`;
        }

        const parts = s.split(/\s+/);
        if (parts.length >= 3 && THAI_MONTHS[parts[1]]) {
            const day = String(parts[0]).padStart(2, '0');
            const month = THAI_MONTHS[parts[1]];
            let year = parseInt(parts[2], 10);
            if (year > 2400) year -= 543;
            return `${year}-${month}-${day}`;
        }

        return '';
    }

    function formatIsoToThaiShort(isoStr) {
        if (!isoStr) return '';
        const [y, m, d] = isoStr.split('-').map(Number);
        if (!y || !m || !d) return isoStr;
        const monthName = THAI_MONTH_NAMES_FULL[m - 1] || '';
        return `${d} ${monthName} ${y + 543}`;
    }

    function formatRangeSummary(startIso, endIso) {
        if (!startIso && !endIso) return '';
        const s = startIso || endIso;
        const e = endIso || startIso;
        const [sy, sm, sd] = s.split('-').map(Number);
        const [ey, em, ed] = e.split('-').map(Number);

        if (s === e) {
            return `${sd} ${THAI_MONTH_NAMES_FULL[sm - 1]} ${sy + 543}`;
        }
        if (sy === ey && sm === em) {
            return `${sd}-${ed} ${THAI_MONTH_NAMES_FULL[sm - 1]} ${sy + 543}`;
        }
        return `${formatIsoToThaiShort(s)} - ${formatIsoToThaiShort(e)}`;
    }

    function isDateInSelectedRange(displayDate, dateKey) {
        if (!startDateIso && !endDateIso) return true;

        let targetIso = parseDateToIso(displayDate) || parseDateToIso(dateKey);
        if (!targetIso) return false;

        let minIso = startDateIso || endDateIso;
        let maxIso = endDateIso || startDateIso;
        if (minIso > maxIso) {
            const tmp = minIso;
            minIso = maxIso;
            maxIso = tmp;
        }

        return targetIso >= minIso && targetIso <= maxIso;
    }

    function applyRangeFilterToVisibleTable() {
        const tbody = document.getElementById('recordsTableBody');
        const badgeEl = document.getElementById('tableCountBadge');
        if (!tbody) return;

        // กรองแถวในตาราง Dashboard ที่แสดงอยู่ตามช่วงวันที่
        if (Array.isArray(window.currentVisibleRows) && typeof window.renderActiveView === 'function') {
            // ถ้ามีข้อมูลต้นฉบับให้กรองจากแถวปัจจุบัน
        }

        const rows = Array.from(tbody.querySelectorAll('tr'));
        if (!rows.length) return;

        let visibleCount = 0;
        rows.forEach((tr) => {
            if (tr.children.length <= 1) return;
            const cells = Array.from(tr.children).map((td) => (td.textContent || '').trim());
            // ค้นหาข้อความที่คล้ายวันที่ในแถว
            const dateCell = cells.find((txt) =>
                /\d{1,2}\s+(มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม)/.test(txt) ||
                /^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}$/.test(txt) ||
                /^\d{4}-\d{2}-\d{2}$/.test(txt)
            ) || '';

            const matched = isDateInSelectedRange(dateCell, '');
            tr.style.display = matched ? '' : 'none';
            if (matched) {
                visibleCount += 1;
                const firstCell = tr.querySelector('td:first-child');
                if (firstCell && /^\d+$/.test(firstCell.textContent.trim())) {
                    firstCell.textContent = String(visibleCount);
                }
            }
        });

        if (badgeEl && (startDateIso || endDateIso)) {
            badgeEl.textContent = `${visibleCount.toLocaleString('th-TH')} รายการ`;
        }
    }

    function upgradeDateFieldToRange() {
        const origDateInput = document.getElementById('filterDate');
        if (!origDateInput || origDateInput.dataset.rangeUpgraded === '1') return;
        origDateInput.dataset.rangeUpgraded = '1';

        const parentCol = origDateInput.closest('.col-md-2, .col-md-3, .col-md-4, .col-sm-6, .col-12') || origDateInput.parentElement;

        // ซ่อน input เดิมไว้เป็นตัวกลางเก็บค่าช่วงวันที่
        origDateInput.type = 'text';
        origDateInput.style.display = 'none';

        const rangeBox = document.createElement('div');
        rangeBox.id = 'dateRangePickerWrapper';
        rangeBox.className = 'd-flex flex-column gap-1';
        rangeBox.innerHTML = `
            <div class="d-flex align-items-center gap-1">
                <input type="date" id="rangeStartDate" class="form-control form-control-sm" title="ตั้งแต่วันที่">
                <span class="text-muted small px-1">ถึง</span>
                <input type="date" id="rangeEndDate" class="form-control form-control-sm" title="ถึงวันที่">
                <button type="button" id="btnClearDateRange" class="btn btn-sm btn-outline-secondary" title="ล้างช่วงวันที่">
                    <i class="bi bi-x-lg"></i>×
                </button>
            </div>
            <div id="rangeSummaryBadge" class="small text-primary fw-semibold" style="min-height: 18px;"></div>
        `;

        origDateInput.parentNode.insertBefore(rangeBox, origDateInput.nextSibling);
        if (parentCol && parentCol.classList.contains('col-md-2')) {
            parentCol.classList.remove('col-md-2');
            parentCol.classList.add('col-md-4');
        }

        const startEl = document.getElementById('rangeStartDate');
        const endEl = document.getElementById('rangeEndDate');
        const clearEl = document.getElementById('btnClearDateRange');
        const summaryEl = document.getElementById('rangeSummaryBadge');

        const syncAndFilter = () => {
            startDateIso = startEl.value || '';
            endDateIso = endEl.value || '';

            if (startDateIso && !endDateIso) {
                endDateIso = startDateIso;
                endEl.value = startDateIso;
            }

            const textSummary = formatRangeSummary(startDateIso, endDateIso);
            summaryEl.textContent = textSummary ? `เลือกช่วง: ${textSummary}` : '';

            origDateInput.value = textSummary;
            origDateInput.dispatchEvent(new Event('input', { bubbles: true }));
            applyRangeFilterToVisibleTable();
        };

        startEl.addEventListener('change', syncAndFilter);
        endEl.addEventListener('change', syncAndFilter);
        clearEl.addEventListener('click', () => {
            startDateIso = '';
            endDateIso = '';
            startEl.value = '';
            endEl.value = '';
            summaryEl.textContent = '';
            origDateInput.value = '';
            origDateInput.dispatchEvent(new Event('input', { bubbles: true }));
            if (typeof window.renderActiveView === 'function') {
                window.renderActiveView();
            }
        });

        const tbody = document.getElementById('recordsTableBody');
        if (tbody) {
            const observer = new MutationObserver(() => {
                if (startDateIso || endDateIso) {
                    applyRangeFilterToVisibleTable();
                }
            });
            observer.observe(tbody, { childList: true });
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        upgradeDateFieldToRange();
        setTimeout(upgradeDateFieldToRange, 600);
        setTimeout(upgradeDateFieldToRange, 1800);
    });
})();