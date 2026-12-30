(function () {
    const MASTER_STAFF_BY_DEPT = {
        'กลุ่มบริหารทั่วไป': [
            'นางนงเยาว์ ปานพิม', 'นางสาวศิริพร กวินธัญสิริ', 'นายโกสินทร์ แสงแก้ว', 'นางสาวนภสวรรณ มากบุญ',
            'นางภัททิรา กุวะลัย', 'นางชัญญานุช ข่วงบุญ', 'นายภาคภูมิ สิทธิชุม', 'นางสาวแพรพลอย พุฒิรัชตพิศุทธิ์',
            'นางยุภาพร จันทรัตน์', 'นายศุภกร เรืองจรัส', 'นางสาวปิยะวรรณ รินอินทร์', 'นางสาวมาริษา พูลเกิด',
            'นางอษาวดี หงษ์ไกร', 'นางสาวอรอุมา นนท์สุข', 'นางสาววาทินี เพ็งเที่ยง', 'นางสาวสุจิตรา อยู่เกษม',
            'นางสาวดาราวรรณ อาษารบ', 'นางสาวพัชรี อนุตรพงศ์', 'นางสาวพรทิพย์ ท้วมนิ่ม', 'นางสาวพิชญาภา วงวิภาค',
            'นางสาวพิชญ์ธิดา ไกรนิตย์', 'นายนพพร ตระเตี้ย', 'นายชัชพงศ์ สาลี', 'นายธนกฤต สมพงษ์',
            'นายพันธ์ศักดิ์ คุ้มคำ', 'นายกษินัย เจริญกิจ', 'นางทัศนี ธนบัตร', 'นายจุลจักร์ จันดาห์',
            'นางปริณดา จันดาห์', 'นางสาวสุปราณี อำวิถี', 'นางสาวสุปราณี สุขดารา', 'นางสาวปัทมา ฟักสุข',
            'นายสมชาย นิยมเดช'
        ],
        'กลุ่มพัฒนาองค์กร': [
            'นายนิธิรุจน์ เพ็ชร์สินเดชากุล', 'นางสาวอมรรัตน์ กล่ำทัพ', 'นางพิมพ์พิชชา ขันตี', 'นางสาวณฐิฏิษา พัดดำ',
            'นางสาวรัชภร มั่นมานะเสรี', 'นางสาวนิชาภา จูเจี่ย', 'นางสาวนิภาวรรณ ตาวรรณา', 'นางสาวธนิดา วงศ์ขจรเดช',
            'นายอธิพันธุ์ วิไลลักษณ์', 'นางสาวสุรัตนา สหัสพันธ์', 'นางสาวณัฏฐานันทน์ ทองใบ', 'นางสาววิลาวัณย์ เพิ่มผล',
            'นางสาวกุลิสรา ทองคำพูล'
        ],
        'กลุ่มยุทธศาสตร์และแผนงาน': [
            'นางอมรรัตน์ อภัยเทศพานิช', 'นายศราวุฒิ ทั้งนาค', 'นางสาวพณิดา นาถนอม', 'นางสาววศินี โตสำราญ',
            'ว่าที่ร้อยตรีกิติคุณ ไชยสาร', 'นางสาวพรณิชา ป้อมคำ', 'นายพงศธร กันณะ', 'นางสาวสโรชา เพ็ญเขตกิจ',
            'ว่าที่ร้อยตรีกฤษณศักดิ์ มาสูตร', 'นายทรงพล ชมภูพู่', 'นายเทพฤทธิ์ จันทร์สาคร', 'นางสาวฝนทิพย์ รุ่งเรื่องเกษตร'
        ],
        'กลุ่มพัฒนานวัตกรรมและวิจัย': [
            'นายรัชตาณ จันทรตัน', 'นางสาวฐิติภัทร จันเกษม', 'นางสาวนิชาภา เสนามาตย์', 'นายธณัฐ ฝั้นชมภู',
            'นายสุพัฒน์ คงฟัก', 'นางสาวกุลชา กุณาฝั้น'
        ],
        'กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ': [
            'นายสันติ เกิดทองทวี', 'นายอานุวัฒ ราณรงค์', 'นายบัญชา สามารถ', 'นางสาวนิศามณี รอดแก้ว',
            'นางสาวธัญญลักษณ์ โสระฎา', 'นางสาวปณิชกานต์ บุญรมย์', 'นางสาวสุวรรณา เขื่อนคำ', 'นายศรัณย์ น้อยเมือง',
            'นายวัฒนา แข็งทน', 'นายประกาศิต พิมพ์พันธุ์ดี'
        ],
        'กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข': [
            'นางสาวอุทัยพร อัครานุภาพพงศ์', 'นางสาวสุธิดา แก้วทา', 'นางสาวพรชนก กลิ่นบุญ', 'นายนพปฎล เสียงเพราะ',
            'นางสาวนภารัตน์ บุญมีจ้อย', 'นายเด่นชัย กวยทอง', 'นางสาวโสภิตตรา สมหารวงค์', 'นายภัทรวิช โชคดีพงษ์',
            'นางสาวศนิษตา วิจิตร'
        ],
        'กลุ่มโรคติดต่อ': [
            'นางสาวปณิษรา จันทรวิมูล', 'นางสาวภาวิณีย์ บุญศรี', 'นางสาวอ้อยทิพย์ ยาโสภา', 'นางสาวกนกวรรณ คติธรรมบัญชา',
            'นางสาวมิ่งกมล พาจันทร์ดี', 'นายพันศักดิ์ พาโทน'
        ],
        'กลุ่มโรคติดต่อเรื้อรัง': [
            'นางสาวธนกรณ์ พรหมมูล', 'นางสาวพนิดา ประทุมวัน', 'นางสาวศรัญญา สุขอ่ำ', 'นางสาวจุฑามาศ เจียมเจือจันทร์',
            'นางสาวเกวลิน มีสิงห์', 'นางสาวบุษบง แก้วดวงเล็ก', 'นายพันธวัชร นุ่มเหลือ'
        ],
        'กลุ่มโรคไม่ติดต่อ': [
            'นางสาวศิริพัทธ์ มัมวาล', 'นางสาวกาญจนา เอี่ยมอักษร', 'นางสาวศิริกร ธงชาย', 'นายวัชรา จันทร์กระจ่าง',
            'นายทวีศักดิ์ มีสวัสดิ์', 'นางสาวธิดารัตน์ งอมสันเทียะ', 'นางสาวศิรินทิพย์ ศาสัตชวาลวงศ์', 'นางสาววิภาวดี ขจีรัมย์',
            'นางสาวสุพัตรา ช้างทอง', 'นางสาวพยุดา เป้าศาสตร์'
        ],
        'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม': [
            'นางสาวนันท์นภัส ปทุมมาศ', 'นางวันวิสา ประทุม', 'นางสาวภัศราภรณ์ ฤกษ์สุขสมบัติ', 'นางสาวอรัญญา สมานกุล',
            'นางสาวกนิษฐรินทร์ จินาจันทร์', 'นางสาวสุทธิดา ชัยเรืองเดช', 'นางสาวนันท์นภัส ขันแก้ว'
        ],
        'กลุ่มโรคติดต่อนำโดยแมลง': [
            'นางสาวกิตติยาภรณ์ ธรรมาธร', 'นางสาวณัฐธญา วิไลวรรณ', 'นางสาวหนึ่งฤทัย ใจเมือง', 'นางสาวนาถยา สันทัด',
            'นายธรกร ปานสมบัติ', 'นางสาวสุภาพร ยั่งมงคล', 'นางสาวภัณฑิญา นิลแนม', 'นางสาวอังสุมา ลิริโรจน์กาญจน',
            'นางสาวอจลญา อ้อมวลีรักษ'
        ],
        'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 จังหวัดกำแพงเพชร': [
            'นางกิตติมา มหานิยม', 'นายสามารถ เฮียงสุข', 'นางกรรณิการ์ บุญช่วย', 'นางเรืองสิริ สุประกอบ',
            'นายมานพ ดาราน้อย', 'นายขวัญพงศ์ สังจิโสภิต', 'นายมาโนช ขัดแก้ว', 'นายณัฐพร จำปาเกตุ',
            'นายมานัส ดาราน้อย', 'นางจิรวรรณ ประสิทธิ์เขตกิจ'
        ],
        'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 จังหวัดนครสวรรค์': [
            'พ.อ.อ.พิษณุพล ครองสุวรรณ์', 'นายรุ่งโรจน์ อินทะเล', 'นายเกรียงไกร เข็มทอง', 'นายสุมิตร ทิศสุวรรณ์',
            'นายบรรจบ พุทธรัตน์', 'นายอานนท์ นวนิ่ม', 'นางสาวณัฐกาญจน์ สุขขี', 'นายสวัสดิ์ มีเผ่า'
        ]
    };

    const STATUS_META = {
        present:  { label: 'มา',                 badge: 'bg-success',           priority: 5 },
        field:    { label: 'งานราชการข้างนอก',  badge: 'bg-primary',           priority: 4 },
        leave:    { label: 'ลา',                 badge: 'bg-warning text-dark', priority: 3 },
        absent:   { label: 'ไม่มา',              badge: 'bg-danger',            priority: 2 },
        noRecord: { label: 'ไม่ได้ลงบันทึก',     badge: 'bg-secondary',         priority: 1 }
    };

    function getTodayIsoBangkok() {
        return new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Bangkok',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(new Date());
    }

    function formatThaiDateFromIso(isoStr) {
        if (!isoStr) return '-';
        const [y, m, d] = isoStr.split('-').map(Number);
        if (!y || !m || !d) return isoStr;
        const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
        return new Intl.DateTimeFormat('th-TH', {
            timeZone: 'Asia/Bangkok',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(dt);
    }

    function normalizeNameKey(name) {
        return String(name || '')
            .replace(/^(ว่าที่ร้อยตรี|ว่าที่\s*ร\.ต\.|พ\.อ\.อ\.|ดร\.|นพ\.|พญ\.|นาย|นางสาว|นาง|น\.ส\.)\s*/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function parseAnyDateToIso(raw) {
        const s = String(raw || '').trim();
        if (!s || s === '-') return '';
        if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

        const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
        if (dmy) {
            let year = parseInt(dmy[3], 10);
            if (year > 2400) year -= 543;
            return `${year}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
        }

        const months = {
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
        const p = s.split(/\s+/);
        if (p.length >= 3 && months[p[1]]) {
            let year = parseInt(p[2], 10);
            if (year > 2400) year -= 543;
            return `${year}-${months[p[1]]}-${String(p[0]).padStart(2, '0')}`;
        }
        return '';
    }

    function classifyRecordStatus(record, isScan) {
        const text = [
            record && record.work_type,
            record && record.duty_type,
            record && record.status,
            record && record.note,
            record && record.remark
        ].join(' ').toLowerCase();

        if (/ลาป่วย|ลากิจ|ลาพักผ่อน|ลาคลอด|ลาศึกษา|ลา/.test(text)) {
            return 'leave';
        }
        if (/wfh|work from home|ราชการ|นอกสถานที่|ลงพื้นที่|อบรม|ประชุม|สัมมนา|ตรวจราชการ|ปฏิบัติงานนอก/.test(text)) {
            return 'field';
        }
        if (/ขาด|ไม่มา|absent/.test(text)) {
            return 'absent';
        }
        if (isScan || /สำนักงาน|มาปฏิบัติงาน|เข้างาน/.test(text)) {
            return 'present';
        }
        // บันทึกจาก WFH_Records ที่ไม่ระบุประเภทอื่น ให้นับรวมในงานราชการข้างนอก/WFH ตามที่กำหนด
        return 'field';
    }

    function escapeText(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function buildMasterStaffList() {
        const list = [];
        const seen = new Set();

        Object.entries(MASTER_STAFF_BY_DEPT).forEach(([dept, names]) => {
            names.forEach((fullname) => {
                const key = normalizeNameKey(fullname);
                if (!key || seen.has(key)) return;
                seen.add(key);
                list.push({ fullname, cleanName: key, department: dept });
            });
        });

        if (Array.isArray(window.staffRecords)) {
            window.staffRecords.forEach((s) => {
                const key = normalizeNameKey(s.fullname);
                if (!key || seen.has(key)) return;
                seen.add(key);
                list.push({
                    fullname: s.fullname || key,
                    cleanName: key,
                    department: s.department || '-'
                });
            });
        }

        return list;
    }

    function getStatusMapForDate(targetIsoDate) {
        const statusMap = new Map();

        const mergeStatus = (fullname, code) => {
            const key = normalizeNameKey(fullname);
            if (!key) return;
            const prev = statusMap.get(key);
            if (!prev || STATUS_META[code].priority > STATUS_META[prev].priority) {
                statusMap.set(key, code);
            }
        };

        if (Array.isArray(window.wfhRecords)) {
            window.wfhRecords.forEach((r) => {
                if (parseAnyDateToIso(r.record_date) === targetIsoDate) {
                    mergeStatus(r.fullname, classifyRecordStatus(r, false));
                }
            });
        }

        if (Array.isArray(window.scanRecords)) {
            window.scanRecords.forEach((r) => {
                if (parseAnyDateToIso(r.scan_date) === targetIsoDate) {
                    mergeStatus(r.fullname, classifyRecordStatus(r, true));
                }
            });
        }

        return statusMap;
    }

    let selectedDateIso = getTodayIsoBangkok();
    let selectedDept = '';
    let selectedStatusFilter = 'all';
    let searchQuery = '';
    let isStaffPageOpen = false;

    function setStatusFilter(nextFilter) {
        if (nextFilter !== 'all' && selectedStatusFilter === nextFilter) {
            selectedStatusFilter = 'all';
        } else {
            selectedStatusFilter = nextFilter;
        }
        const selectEl = document.getElementById('spStatusSelect');
        if (selectEl) selectEl.value = selectedStatusFilter;
        renderStaffDirectoryTable();
    }

    function updateSummaryCardActiveState() {
        const cards = document.querySelectorAll('#staffDirectoryPageView .sp-summary-card');
        cards.forEach((card) => {
            const filterKey = card.getAttribute('data-filter');
            const isActive = filterKey === selectedStatusFilter;
            card.classList.toggle('border-primary', isActive);
            card.classList.toggle('border-2', isActive);
            card.classList.toggle('bg-light', isActive);
        });
    }

    function ensureStaffPageContainer() {
        let pageEl = document.getElementById('staffDirectoryPageView');
        if (pageEl) return pageEl;

        pageEl = document.createElement('section');
        pageEl.id = 'staffDirectoryPageView';
        pageEl.className = 'container py-3';
        pageEl.style.display = 'none';

        const depts = Object.keys(MASTER_STAFF_BY_DEPT);
        pageEl.innerHTML = `
            <div class="card border-0 shadow-sm mb-3">
                <div class="card-body d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <div>
                        <h4 class="fw-bold mb-1 text-dark">
                            <i class="bi bi-people-fill me-2 text-primary"></i>สถานะการปฏิบัติงานบุคลากร
                        </h4>
                        <div class="text-muted small" id="staffPageDateSubtitle">ประจำวันที่ ...</div>
                    </div>
                    <button type="button" class="btn btn-outline-secondary" id="btnBackToMainDashboard">
                        <i class="bi bi-arrow-left me-1"></i>กลับไปหน้า Dashboard
                    </button>
                </div>
            </div>

            <div class="row g-2 mb-3">
                <div class="col-6 col-md-4 col-lg-2">
                    <div class="card border shadow-sm h-100 sp-summary-card" data-filter="all" style="cursor:pointer;" title="คลิกเพื่อดูรายชื่อทั้งหมด">
                        <div class="card-body py-3">
                            <div class="text-muted small">ทั้งหมด</div>
                            <div class="fs-4 fw-bold text-dark" id="spTotalCount">0</div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-4 col-lg-2">
                    <div class="card border shadow-sm h-100 sp-summary-card" data-filter="present" style="cursor:pointer;" title="คลิกเพื่อดูรายชื่อผู้ที่มา">
                        <div class="card-body py-3">
                            <div class="text-muted small">มา</div>
                            <div class="fs-4 fw-bold text-success" id="spPresentCount">0</div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-4 col-lg-2">
                    <div class="card border shadow-sm h-100 sp-summary-card" data-filter="field" style="cursor:pointer;" title="คลิกเพื่อดูรายชื่องานราชการข้างนอกและ WFH">
                        <div class="card-body py-3">
                            <div class="text-muted small">งานราชการข้างนอก / WFH</div>
                            <div class="fs-4 fw-bold text-primary" id="spFieldCount">0</div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-4 col-lg-2">
                    <div class="card border shadow-sm h-100 sp-summary-card" data-filter="leave" style="cursor:pointer;" title="คลิกเพื่อดูรายชื่อผู้ที่ลา">
                        <div class="card-body py-3">
                            <div class="text-muted small">ลา</div>
                            <div class="fs-4 fw-bold text-warning" id="spLeaveCount">0</div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-4 col-lg-2">
                    <div class="card border shadow-sm h-100 sp-summary-card" data-filter="absent" style="cursor:pointer;" title="คลิกเพื่อดูรายชื่อผู้ที่ไม่มา">
                        <div class="card-body py-3">
                            <div class="text-muted small">ไม่มา</div>
                            <div class="fs-4 fw-bold text-danger" id="spAbsentCount">0</div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-4 col-lg-2">
                    <div class="card border shadow-sm h-100 sp-summary-card" data-filter="noRecord" style="cursor:pointer;" title="คลิกเพื่อดูรายชื่อผู้ที่ไม่ได้ลงบันทึก">
                        <div class="card-body py-3">
                            <div class="text-muted small">ไม่ได้ลงบันทึก</div>
                            <div class="fs-4 fw-bold text-secondary" id="spNoRecordCount">0</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card border-0 shadow-sm mb-3">
                <div class="card-body">
                    <div class="row g-2 align-items-end">
                        <div class="col-12 col-md-4">
                            <label for="spSearchInput" class="form-label small fw-semibold">ค้นหาชื่อ-นามสกุล</label>
                            <input type="text" id="spSearchInput" class="form-control" placeholder="พิมพ์ชื่อหรือนามสกุล...">
                        </div>
                        <div class="col-12 col-md-3">
                            <label for="spDeptSelect" class="form-label small fw-semibold">กลุ่มงาน</label>
                            <select id="spDeptSelect" class="form-select">
                                <option value="">-- ทุกกลุ่มงาน (13 กลุ่มงาน) --</option>
                                ${depts.map((d) => `<option value="${escapeText(d)}">${escapeText(d)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="col-12 col-md-3">
                            <label for="spStatusSelect" class="form-label small fw-semibold">สถานะการปฏิบัติงาน</label>
                            <select id="spStatusSelect" class="form-select">
                                <option value="all">ทั้งหมด</option>
                                <option value="present">มา</option>
                                <option value="field">งานราชการข้างนอก / WFH</option>
                                <option value="leave">ลา</option>
                                <option value="absent">ไม่มา</option>
                                <option value="noRecord">ไม่ได้ลงบันทึก</option>
                            </select>
                        </div>
                        <div class="col-12 col-md-2">
                            <label for="spDatePicker" class="form-label small fw-semibold">วันที่ตรวจสอบ</label>
                            <input type="date" id="spDatePicker" class="form-control">
                        </div>
                    </div>
                </div>
            </div>

            <div class="card border-0 shadow-sm">
                <div class="card-body p-0">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle mb-0">
                            <thead class="table-light">
                                <tr>
                                    <th class="ps-3" style="width: 80px;">ลำดับ</th>
                                    <th>ชื่อ-นามสกุล</th>
                                    <th class="pe-3 text-end" style="width: 240px;">สถานะการปฏิบัติงาน</th>
                                </tr>
                            </thead>
                            <tbody id="spTableBody"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(pageEl);

        pageEl.querySelectorAll('.sp-summary-card').forEach((card) => {
            card.addEventListener('click', () => {
                const filterKey = card.getAttribute('data-filter') || 'all';
                setStatusFilter(filterKey);
            });
        });

        document.getElementById('btnBackToMainDashboard').addEventListener('click', closeStaffDirectoryPage);
        document.getElementById('spSearchInput').addEventListener('input', (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            renderStaffDirectoryTable();
        });
        document.getElementById('spDeptSelect').addEventListener('change', (e) => {
            selectedDept = e.target.value;
            renderStaffDirectoryTable();
        });
        document.getElementById('spStatusSelect').addEventListener('change', (e) => {
            selectedStatusFilter = e.target.value;
            renderStaffDirectoryTable();
        });
        document.getElementById('spDatePicker').addEventListener('change', (e) => {
            selectedDateIso = e.target.value || getTodayIsoBangkok();
            renderStaffDirectoryTable();
        });

        return pageEl;
    }

    function setMainDashboardVisibility(showMain) {
        const mainEls = Array.from(document.body.children).filter((el) => el.id !== 'staffDirectoryPageView');
        mainEls.forEach((el) => {
            if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
            if (!el.dataset.origDisplay) {
                el.dataset.origDisplay = window.getComputedStyle(el).display || 'block';
            }
            el.style.display = showMain ? (el.dataset.origDisplay === 'none' ? 'block' : el.dataset.origDisplay) : 'none';
        });
    }

    function openStaffDirectoryPage() {
        isStaffPageOpen = true;
        selectedDateIso = getTodayIsoBangkok();
        selectedStatusFilter = 'all';
        const pageEl = ensureStaffPageContainer();
        const dateInput = document.getElementById('spDatePicker');
        const statusSelect = document.getElementById('spStatusSelect');
        if (dateInput) dateInput.value = selectedDateIso;
        if (statusSelect) statusSelect.value = 'all';

        setMainDashboardVisibility(false);
        pageEl.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderStaffDirectoryTable();
    }

    function closeStaffDirectoryPage() {
        isStaffPageOpen = false;
        const pageEl = document.getElementById('staffDirectoryPageView');
        if (pageEl) pageEl.style.display = 'none';
        setMainDashboardVisibility(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderStaffDirectoryTable() {
        const masterList = buildMasterStaffList();
        const statusMap = getStatusMapForDate(selectedDateIso);
        const todayIso = getTodayIsoBangkok();
        const isToday = selectedDateIso === todayIso;

        const statStaffEl = document.getElementById('statStaffCount');
        if (statStaffEl && statStaffEl.textContent !== masterList.length.toLocaleString('th-TH')) {
            statStaffEl.textContent = masterList.length.toLocaleString('th-TH');
        }

        if (!isStaffPageOpen) return;

        const subtitleEl = document.getElementById('staffPageDateSubtitle');
        if (subtitleEl) {
            const filterLabel = selectedStatusFilter === 'all'
                ? ''
                : ` · กำลังดู: ${STATUS_META[selectedStatusFilter].label}`;
            subtitleEl.textContent = `ประจำวันที่ ${formatThaiDateFromIso(selectedDateIso)}${isToday ? ' (วันนี้)' : ''}${filterLabel}`;
        }

        const counts = { present: 0, field: 0, leave: 0, absent: 0, noRecord: 0 };
        const enriched = masterList.map((person) => {
            const status = statusMap.get(person.cleanName) || 'noRecord';
            counts[status] += 1;
            return { ...person, status };
        });

        document.getElementById('spTotalCount').textContent = enriched.length.toLocaleString('th-TH');
        document.getElementById('spPresentCount').textContent = counts.present.toLocaleString('th-TH');
        document.getElementById('spFieldCount').textContent = counts.field.toLocaleString('th-TH');
        document.getElementById('spLeaveCount').textContent = counts.leave.toLocaleString('th-TH');
        document.getElementById('spAbsentCount').textContent = counts.absent.toLocaleString('th-TH');
        document.getElementById('spNoRecordCount').textContent = counts.noRecord.toLocaleString('th-TH');

        updateSummaryCardActiveState();

        const filtered = enriched.filter((item) => {
            const matchName = !searchQuery || item.fullname.toLowerCase().includes(searchQuery);
            const matchDept = !selectedDept || item.department === selectedDept;
            const matchStatus = selectedStatusFilter === 'all' || item.status === selectedStatusFilter;
            return matchName && matchDept && matchStatus;
        });

        const tbody = document.getElementById('spTableBody');
        if (!tbody) return;

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="3" class="text-center py-5 text-muted">ไม่พบรายชื่อตามเงื่อนไขที่เลือก</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map((row, idx) => {
            const meta = STATUS_META[row.status] || STATUS_META.noRecord;
            return `
                <tr>
                    <td class="ps-3 fw-semibold">${idx + 1}</td>
                    <td class="fw-semibold text-dark">${escapeText(row.fullname)}</td>
                    <td class="pe-3 text-end"><span class="badge ${meta.badge} fs-6 px-3 py-2">${meta.label}</span></td>
                </tr>
            `;
        }).join('');
    }

    function bindStaffCardClick() {
        const statEl = document.getElementById('statStaffCount');
        const cardEl = document.getElementById('cardStaffDirectory') || (statEl ? statEl.closest('.card') : null);
        if (cardEl && !cardEl.dataset.staffPageBound) {
            cardEl.dataset.staffPageBound = '1';
            cardEl.style.cursor = 'pointer';
            cardEl.addEventListener('click', (e) => {
                e.preventDefault();
                openStaffDirectoryPage();
            });
        }
        if (statEl) {
            const totalText = buildMasterStaffList().length.toLocaleString('th-TH');
            if (statEl.textContent !== totalText) {
                statEl.textContent = totalText;
            }
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        bindStaffCardClick();
        setTimeout(() => {
            bindStaffCardClick();
            if (isStaffPageOpen) renderStaffDirectoryTable();
        }, 800);
        setTimeout(() => {
            bindStaffCardClick();
            if (isStaffPageOpen) renderStaffDirectoryTable();
        }, 2000);
    });
})();0
