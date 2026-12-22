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
    let isApplyingFilter = false;
    let observerTimer = null;
    let tableObserver = null;

    function injectFilterStyles() {
        if (document.getElementById('dateRangeFilterStyle')) return;
        const style = document.createElement('style');
        style.id = 'dateRangeFilterStyle';
        style.textContent = `
            #dateRangePickerWrapper .range-group {
                display: flex;
                align-items: center;
                gap: 8px;
                background: #f8fafc;
                border: 1px solid #cbd5e1;
                border-radius: 12px;
                padding: 4px 6px 4px 10px;
                transition: border-color .15s ease, box-shadow .15s ease;
            }
            #dateRangePickerWrapper .range-group:focus-within {
                background: #ffffff;
                border-color: #0f294a;
                box-shadow: 0 0 0 3px rgba(15, 41, 74, 0.12);
            }
            #dateRangePickerWrapper input[type="date"] {
                border: 0;
                background: transparent;
                padding: 6px 4px;
                min-width: 0;
                flex: 1 1 0;
                font-size: 0.9rem;
                color: #1e293b;
                box-shadow: none !important;
            }
            #dateRangePickerWrapper .range-sep {
                font-size: 0.82rem;
                font-weight: 600;
                color: #64748b;
                flex-shrink: 0;
                user-select: none;
            }
            #dateRangePickerWrapper .btn-clear-range {
                width: 34px;
                height: 34px;
                border-radius: 9px;
                border: 1px solid #fecaca;
                background: #fef2f2;
                color: #dc2626;
                font-weight: 700;
                font-size: 1rem;
                line-height: 1;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                cursor: pointer;
                transition: all .15s ease;
            }
            #dateRangePickerWrapper .btn-clear-range:hover {
                background: #dc2626;
                border-color: #dc2626;
                color: #ffffff;
            }
            #dateRangePickerWrapper .range-meta {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                margin-top: 6px;
                min-height: 20px;
                font-size: 0.8rem;
            }
            #dateRangePickerWrapper .range-chip {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 2px 10px;
                border-radius: 999px;
                background: #eff6ff;
                color: #1d4ed8;
                font-weight: 600;
            }
            #dateRangePickerWrapper .range-presets {
                display: inline-flex;
                gap: 4px;
                margin-left: auto;
            }
            #dateRangePickerWrapper .range-preset-btn {
                border: 1px solid #e2e8f0;
                background: #ffffff;
                color: #475569;
                border-radius: 8px;
                padding: 1px 8px;
                font-size: 0.75rem;
                cursor: pointer;
                transition: all .15s ease;
            }
            #dateRangePickerWrapper .range-preset-btn:hover {
                border-color: #0f294a;
                color: #0f294a;
                background: #f1f5f9;
            }
        `;
        document.head.appendChild(style);
    }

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
        const s = String(raw || '').replace(/\u00a0/g, ' ').trim();
        if (!s || s === '-') return '';

        const isoMatch = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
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
            if (p1 > 12) return `${y}-${String(p2).padStart(2, '0')}-${String(p1).padStart(2, '0')}`;
            if (p2 > 12) return `${y}-${String(p1).padStart(2, '0')}-${String(p2).padStart(2, '0')}`;
            return `${y}-${String(p2).padStart(2, '0')}-${String(p1).padStart(2, '0')}`;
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

    function formatIsoToThaiFull(isoStr) {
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

        if (s === e) return `${sd} ${THAI_MONTH_NAMES_FULL[sm - 1]} ${sy + 543}`;
        if (sy === ey && sm === em) return `${sd}-${ed} ${THAI_MONTH_NAMES_FULL[sm - 1]} ${sy + 543}`;
        return `${formatIsoToThaiFull(s)} - ${formatIsoToThaiFull(e)}`;
    }

    function normalizeVisibleTableDates(tbody) {
        if (!tbody) return;
        const datePattern = /^(\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}|\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}|\d{1,2}\s+(มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม)\s+\d{4})$/;

        tbody.querySelectorAll('tr').forEach((tr) => {
            if (tr.dataset.rangeEmptyRow === '1') return;
            Array.from(tr.children).forEach((td) => {
                if (td.dataset.dateNormalized === '1') return;
                const raw = (td.textContent || '').trim();
                if (!datePattern.test(raw)) return;
                const iso = parseDateToIso(raw);
                if (!iso) return;
                const formatted = formatIsoToThaiFull(iso);
                if (formatted && td.textContent !== formatted) {
                    td.textContent = formatted;
                    td.dataset.dateNormalized = '1';
                }
            });
        });
    }

    function isDateInSelectedRange(displayDate) {
        if (!startDateIso && !endDateIso) return true;
        const targetIso = parseDateToIso(displayDate);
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

    function removeRangeEmptyRow(tbody) {
        const existing = tbody.querySelector('tr[data-range-empty-row="1"]');
        if (existing) existing.remove();
    }

    function runSafeDomUpdate(fn) {
        if (isApplyingFilter) return;
        isApplyingFilter = true;
        if (tableObserver) tableObserver.disconnect();
        try {
            fn();
        } finally {
            isApplyingFilter = false;
            const tbody = document.getElementById('recordsTableBody');
            if (tbody && tableObserver) {
                tableObserver.observe(tbody, { childList: true });
            }
        }
    }

    function applyRangeFilterToVisibleTable() {
        const tbody = document.getElementById('recordsTableBody');
        const badgeEl = document.getElementById('tableCountBadge');
        if (!tbody) return;

        runSafeDomUpdate(() => {
            normalizeVisibleTableDates(tbody);
            removeRangeEmptyRow(tbody);

            const dataRows = Array.from(tbody.querySelectorAll('tr')).filter((tr) => {
                if (tr.dataset.rangeEmptyRow === '1') return false;
                const firstTd = tr.querySelector('td');
                if (!firstTd) return false;
                if (firstTd.hasAttribute('colspan') && parseInt(firstTd.getAttribute('colspan'), 10) >= 3) {
                    return false;
                }
                return tr.children.length > 1;
            });

            if (!dataRows.length) return;

            if (!startDateIso && !endDateIso) {
                dataRows.forEach((tr) => { tr.style.display = ''; });
                return;
            }

            let visibleCount = 0;
            const colCount = dataRows[0].children.length || 7;

            dataRows.forEach((tr) => {
                const cells = Array.from(tr.children).map((td) => (td.textContent || '').trim());
                const dateCell = cells.find((txt) =>
                    /\d{1,2}\s+(มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม)/.test(txt) ||
                    /^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}$/.test(txt) ||
                    /^\d{4}[\/\-]\d{2}[\/\-]\d{2}$/.test(txt)
                ) || '';

                const matched = isDateInSelectedRange(dateCell);
                tr.style.display = matched ? '' : 'none';
                if (matched) {
                    visibleCount += 1;
                    const firstCell = tr.querySelector('td:first-child');
                    if (firstCell && /^\d+$/.test(firstCell.textContent.trim())) {
                        firstCell.textContent = String(visibleCount);
                    }
                }
            });

            if (visibleCount === 0) {
                const emptyTr = document.createElement('tr');
                emptyTr.dataset.rangeEmptyRow = '1';
                emptyTr.innerHTML = `<td colspan="${colCount}" class="text-center py-4 text-muted">ไม่พบข้อมูลในช่วง ${formatRangeSummary(startDateIso, endDateIso)}</td>`;
                tbody.appendChild(emptyTr);
            }

            if (badgeEl) {
                badgeEl.textContent = `${visibleCount.toLocaleString('th-TH')} รายการ`;
            }
        });
    }

    function adjustFilterGridProportions(dateCol) {
        const rowEl = dateCol ? dateCol.closest('.row') : null;
        if (!rowEl) return;

        const cols = Array.from(rowEl.children).filter((el) =>
            el.classList && (
                el.classList.contains('col-md-2') || el.classList.contains('col-md-3') ||
                el.classList.contains('col-md-4') || el.classList.contains('col-md-5') ||
                el.classList.contains('col-md-6') || el.classList.contains('col-lg-3') ||
                el.classList.contains('col-lg-4') || el.classList.contains('col-lg-5')
            )
        );
        if (cols.length === 3) {
            cols[0].className = 'col-12 col-lg-3';
            cols[1].className = 'col-12 col-lg-3';
            cols[2].className = 'col-12 col-lg-6';
        }
    }

    function getTodayIsoBangkok() {
        return new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Bangkok',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(new Date());
    }

    function shiftIsoDays(isoStr, deltaDays) {
        const [y, m, d] = isoStr.split('-').map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d + deltaDays, 12, 0, 0));
        return dt.toISOString().slice(0, 10);
    }

    function upgradeDateFieldToRange() {
        injectFilterStyles();
        ensureAllDepartmentsInSelect();

        const tbody = document.getElementById('recordsTableBody');
        if (tbody) {
            runSafeDomUpdate(() => normalizeVisibleTableDates(tbody));
        }

        const origDateInput = document.getElementById('filterDate');
        if (!origDateInput || origDateInput.dataset.rangeUpgraded === '1') return;
        origDateInput.dataset.rangeUpgraded = '1';

        const parentCol = origDateInput.closest('[class*="col-"]') || origDateInput.parentElement;
        adjustFilterGridProportions(parentCol);

        const labelEl = parentCol ? parentCol.querySelector('label') : null;
        if (labelEl) {
            labelEl.className = 'form-label small fw-semibold text-secondary mb-1';
            labelEl.textContent = 'ช่วงวันที่ตรวจสอบ';
        }

        const searchInput = document.getElementById('filterSearch');
        const deptSelect = document.getElementById('filterDept');
        [searchInput, deptSelect].forEach((el) => {
            if (el) {
                el.style.minHeight = '44px';
                el.style.borderRadius = '12px';
            }
        });

        origDateInput.type = 'text';
        origDateInput.style.display = 'none';

        const rangeBox = document.createElement('div');
        rangeBox.id = 'dateRangePickerWrapper';
        rangeBox.className = 'w-100';
        rangeBox.innerHTML = `
            <div class="range-group">
                <input type="date" id="rangeStartDate" title="ตั้งแต่วันที่" aria-label="ตั้งแต่วันที่">
                <span class="range-sep">ถึง</span>
                <input type="date" id="rangeEndDate" title="ถึงวันที่" aria-label="ถึงวันที่">
                <button type="button" id="btnClearDateRange" class="btn-clear-range" title="ล้างช่วงวันที่" aria-label="ล้างช่วงวันที่">×</button>
            </div>
            <div class="range-meta">
                <span id="rangeSummaryBadge" class="range-chip" style="display:none;"></span>
                <div class="range-presets">
                    <button type="button" class="range-preset-btn" data-days="0">วันนี้</button>
                    <button type="button" class="range-preset-btn" data-days="6">7 วัน</button>
                    <button type="button" class="range-preset-btn" data-days="29">30 วัน</button>
                </div>
            </div>
        `;

        origDateInput.parentNode.insertBefore(rangeBox, origDateInput.nextSibling);

        const startEl = document.getElementById('rangeStartDate');
        const endEl = document.getElementById('rangeEndDate');
        const clearEl = document.getElementById('btnClearDateRange');
        const summaryEl = document.getElementById('rangeSummaryBadge');

        const syncAndFilter = () => {
            startDateIso = startEl.value || '';
            endDateIso = endEl.value || '';

            if (startDateIso && endDateIso && startDateIso > endDateIso) {
                const tmp = startDateIso;
                startDateIso = endDateIso;
                endDateIso = tmp;
                startEl.value = startDateIso;
                endEl.value = endDateIso;
            } else if (startDateIso && !endDateIso) {
                endDateIso = startDateIso;
                endEl.value = startDateIso;
            }

            const textSummary = formatRangeSummary(startDateIso, endDateIso);
            if (textSummary) {
                summaryEl.textContent = `ช่วง: ${textSummary}`;
                summaryEl.style.display = 'inline-flex';
            } else {
                summaryEl.textContent = '';
                summaryEl.style.display = 'none';
            }

            origDateInput.value = '';
            applyRangeFilterToVisibleTable();
        };

        startEl.addEventListener('change', syncAndFilter);
        endEl.addEventListener('change', syncAndFilter);

        rangeBox.querySelectorAll('.range-preset-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const days = parseInt(btn.getAttribute('data-days') || '0', 10);
                const today = getTodayIsoBangkok();
                endEl.value = today;
                startEl.value = days === 0 ? today : shiftIsoDays(today, -days);
                syncAndFilter();
            });
        });

        clearEl.addEventListener('click', () => {
            startDateIso = '';
            endDateIso = '';
            startEl.value = '';
            endEl.value = '';
            summaryEl.textContent = '';
            summaryEl.style.display = 'none';
            origDateInput.value = '';
            const currentTbody = document.getElementById('recordsTableBody');
            if (currentTbody) {
                runSafeDomUpdate(() => {
                    removeRangeEmptyRow(currentTbody);
                    currentTbody.querySelectorAll('tr').forEach((tr) => { tr.style.display = ''; });
                    normalizeVisibleTableDates(currentTbody);
                });
            }
        });

        if (tbody && !tableObserver) {
            tableObserver = new MutationObserver(() => {
                if (isApplyingFilter) return;
                clearTimeout(observerTimer);
                observerTimer = setTimeout(() => {
                    if (startDateIso || endDateIso) {
                        applyRangeFilterToVisibleTable();
                    } else {
                        runSafeDomUpdate(() => normalizeVisibleTableDates(tbody));
                    }
                }, 120);
            });
            tableObserver.observe(tbody, { childList: true });
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        upgradeDateFieldToRange();
        setTimeout(upgradeDateFieldToRange, 800);
        setTimeout(upgradeDateFieldToRange, 2200);
    });
})();