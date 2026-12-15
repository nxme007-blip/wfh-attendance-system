(function () {
    const FULL_DEPARTMENTS = [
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

    function ensureAllDepartmentsInSelect() {
        const deptSelect = document.getElementById('filterDept') ||
            document.querySelector('select[id*="dept" i], select[id*="group" i], select[name*="dept" i], select[name*="group" i]');
        if (!deptSelect || deptSelect.tagName !== 'SELECT') return;

        const existingValues = new Set(Array.from(deptSelect.options).map((opt) => opt.value.trim()));
        FULL_DEPARTMENTS.forEach((dept) => {
            if (!existingValues.has(dept)) {
                const opt = document.createElement('option');
                opt.value = dept;
                opt.textContent = dept;
                deptSelect.appendChild(opt);
                existingValues.add(dept);
            }
        });
    }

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

        const targetIso = parseDateToIso(displayDate) || parseDateToIso(dateKey);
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

        const rows = Array.from(tbody.querySelectorAll('tr'));
        if (!rows.length) return;

        let visibleCount = 0;
        rows.forEach((tr) => {
            if (tr.children.length <= 1) return;
            const cells = Array.from(tr.children).map((td) => (td.textContent || '').trim());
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

    function adjustFilterGridProportions(dateCol) {
        const rowEl = dateCol ? dateCol.closest('.row') : null;
        if (!rowEl) return;

        const cols = Array.from(rowEl.children).filter((el) =>
            el.classList && (
                el.classList.contains('col-md-2') ||
                el.classList.contains('col-md-3') ||
                el.classList.contains('col-md-4') ||
                el.classList.contains('col-md-5') ||
                el.classList.contains('col-md-6') ||
                el.classList.contains('col-lg-3') ||
                el.classList.contains('col-lg-4') ||
                el.classList.contains('col-lg-5')
            )
        );
        if (cols.length === 3) {
            cols[0].className = 'col-12 col-lg-4';
            cols[1].className = 'col-12 col-lg-3';
            cols[2].className = 'col-12 col-lg-5';
        }
    }

    function upgradeDateFieldToRange() {
        ensureAllDepartmentsInSelect();

        const origDateInput = document.getElementById('filterDate');
        if (!origDateInput || origDateInput.dataset.rangeUpgraded === '1') return;
        origDateInput.dataset.rangeUpgraded = '1';

        const parentCol = origDateInput.closest('[class*="col-"]') || origDateInput.parentElement;
        adjustFilterGridProportions(parentCol);

        const labelEl = parentCol ? parentCol.querySelector('label') : null;
        if (labelEl) {
            labelEl.textContent = 'ช่วงวันที่ (ตั้งแต่วันที่ - ถึงวันที่)';
        }

        origDateInput.type = 'text';
        origDateInput.style.display = 'none';

        const rangeBox = document.createElement('div');
        rangeBox.id = 'dateRangePickerWrapper';
        rangeBox.className = 'w-100';
        rangeBox.innerHTML = `
            <div class="d-flex align-items-center gap-2 flex-nowrap">
                <input type="date" id="rangeStartDate" class="form-control" style="min-width: 0; flex: 1 1 0;" title="ตั้งแต่วันที่">
                <span class="text-muted small fw-semibold flex-shrink-0">ถึง</span>
                <input type="date" id="rangeEndDate" class="form-control" style="min-width: 0; flex: 1 1 0;" title="ถึงวันที่">
                <button type="button" id="btnClearDateRange" class="btn btn-outline-danger flex-shrink-0 px-2 fw-bold" title="ล้างช่วงวันที่" aria-label="ล้างช่วงวันที่">
                    ×
                </button>
            </div>
            <div id="rangeSummaryBadge" class="small text-primary fw-semibold mt-1" style="min-height: 18px;"></div>
        `;

        origDateInput.parentNode.insertBefore(rangeBox, origDateInput.nextSibling);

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
            summaryEl.textContent = textSummary ? `ช่วงที่เลือก: ${textSummary}` : '';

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