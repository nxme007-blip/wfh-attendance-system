(function () {
    const ENDPOINT_URL = (typeof GAS_WEB_APP_URL !== 'undefined' && GAS_WEB_APP_URL)
        ? GAS_WEB_APP_URL
        : 'https://script.google.com/macros/s/AKfycbwSaPIcqsXNndWxplKOhUo3mkOEDtREpfKwL1H-sihIFQUoK_-C_rmGY9TTXhnFIPNB/exec';

    // ฐานรายชื่อบุคลากร 13 กลุ่มงาน (143 คน)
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

    function getTodayIsoBangkok() {
        const parts = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Bangkok',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(new Date());
        return parts; // YYYY-MM-DD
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

    function formatNowTimeBangkok() {
        return new Intl.DateTimeFormat('th-TH', {
            timeZone: 'Asia/Bangkok',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        }).format(new Date()) + ' น.';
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

        // 1. รวมจากฐานรายชื่อ 13 กลุ่มงาน (143 คน)
        Object.entries(MASTER_STAFF_BY_DEPT).forEach(([dept, names]) => {
            names.forEach((fullname) => {
                const key = normalizeNameKey(fullname);
                if (!key || seen.has(key)) return;
                seen.add(key);
                list.push({
                    fullname: fullname,
                    cleanName: key,
                    department: dept,
                    position: 'บุคลากรสังกัดกลุ่มงาน'
                });
            });
        });

        // 2. เติมรายชื่อจาก staffRecords ในระบบ (ถ้ามีเพิ่มเติม)
        if (Array.isArray(window.staffRecords)) {
            window.staffRecords.forEach((s) => {
                const key = normalizeNameKey(s.fullname);
                if (!key || seen.has(key)) return;
                seen.add(key);
                list.push({
                    fullname: s.fullname || key,
                    cleanName: key,
                    department: s.department || '-',
                    position: s.position || 'บุคลากรสังกัดกลุ่มงาน'
                });
            });
        }

        return list;
    }

    function getAttendanceMapForDate(targetIsoDate) {
        const signMap = new Map();

        const recordSign = (fullname, timeStr, sourceLabel) => {
            const key = normalizeNameKey(fullname);
            if (!key) return;
            const prev = signMap.get(key);
            if (!prev || (prev.time === '-' && timeStr && timeStr !== '-')) {
                signMap.set(key, {
                    signed: true,
                    time: (timeStr && timeStr !== '-') ? timeStr : 'บันทึกแล้ว',
                    source: sourceLabel
                });
            }
        };

        if (Array.isArray(window.wfhRecords)) {
            window.wfhRecords.forEach((r) => {
                if (parseAnyDateToIso(r.record_date) === targetIsoDate) {
                    recordSign(r.fullname, r.record_time, 'WFH/ราชการ');
                }
            });
        }

        if (Array.isArray(window.scanRecords)) {
            window.scanRecords.forEach((r) => {
                if (parseAnyDateToIso(r.scan_date) === targetIsoDate) {
                    const t = (r.time_in && r.time_in !== '-' && r.time_in !== '---')
                        ? r.time_in
                        : (r.time_out && r.time_out !== '-' && r.time_out !== '---' ? r.time_out : 'สแกนนิ้ว');
                    recordSign(r.fullname, t, 'สแกนนิ้ว');
                }
            });
        }

        return signMap;
    }

    let selectedDateIso = getTodayIsoBangkok();
    let selectedDept = '';
    let selectedStatusFilter = 'all'; // 'all' | 'signed' | 'unsigned'
    let searchQuery = '';
    let isStaffPageOpen = false;

    function ensureStaffPageContainer() {
        let pageEl = document.getElementById('staffDirectoryPageView');
        if (pageEl) return pageEl;

        pageEl = document.createElement('section');
        pageEl.id = 'staffDirectoryPageView';
        pageEl.className = 'container-fluid py-3';
        pageEl.style.display = 'none';

        const depts = Object.keys(MASTER_STAFF_BY_DEPT);
        pageEl.innerHTML = `
            <div class="card border-0 shadow-sm mb-3">
                <div class="card-body d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <div>
                        <h4 class="fw-bold mb-1 text-dark">
                            <i class="bi bi-people-fill me-2 text-primary"></i>รายชื่อบุคลากรและการลงชื่อปฏิบัติงาน
                        </h4>
                        <div class="text-muted small" id="staffPageDateSubtitle">ประจำวันที่ ...</div>
                    </div>
                    <button type="button" class="btn btn-outline-secondary" id="btnBackToMainDashboard">
                        <i class="bi bi-arrow-left me-1"></i>กลับไปหน้า Dashboard
                    </button>
                </div>
            </div>

            <div class="row g-3 mb-3">
                <div class="col-12 col-sm-6 col-xl-3">
                    <div class="card border-0 shadow-sm h-100">
                        <div class="card-body">
                            <div class="text-muted small mb-1">จำนวนบุคลากรทั้งหมด</div>
                            <div class="fs-3 fw-bold text-dark" id="spTotalCount">0</div>
                        </div>
                    </div>
                </div>
                <div class="col-12 col-sm-6 col-xl-3">
                    <div class="card border-0 shadow-sm h-100">
                        <div class="card-body">
                            <div class="text-muted small mb-1">จำนวนผู้ลงชื่อแล้ว</div>
                            <div class="fs-3 fw-bold text-success" id="spSignedCount">0</div>
                        </div>
                    </div>
                </div>
                <div class="col-12 col-sm-6 col-xl-3">
                    <div class="card border-0 shadow-sm h-100">
                        <div class="card-body">
                            <div class="text-muted small mb-1">จำนวนผู้ยังไม่ได้ลงชื่อ</div>
                            <div class="fs-3 fw-bold text-danger" id="spUnsignedCount">0</div>
                        </div>
                    </div>
                </div>
                <div class="col-12 col-sm-6 col-xl-3">
                    <div class="card border-0 shadow-sm h-100">
                        <div class="card-body">
                            <div class="text-muted small mb-1">เปอร์เซ็นต์การลงชื่อปฏิบัติงาน</div>
                            <div class="fs-3 fw-bold text-primary" id="spPercentCount">0%</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card border-0 shadow-sm mb-3">
                <div class="card-body">
                    <div class="row g-2 align-items-end">
                        <div class="col-12 col-md-4">
                            <label for="spSearchInput" class="form-label small fw-semibold">ค้นหาชื่อ-นามสกุลพนักงาน</label>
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
                            <label for="spStatusSelect" class="form-label small fw-semibold">สถานะการลงชื่อ</label>
                            <select id="spStatusSelect" class="form-select">
                                <option value="all">ทั้งหมด</option>
                                <option value="signed">เฉพาะผู้ลงชื่อแล้ว</option>
                                <option value="unsigned">เฉพาะผู้ยังไม่ได้ลงชื่อ</option>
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
                                    <th class="ps-3" style="width: 70px;">ลำดับ</th>
                                    <th>ชื่อ-นามสกุลพนักงาน</th>
                                    <th>กลุ่มงาน</th>
                                    <th>ตำแหน่ง</th>
                                    <th>สถานะการลงชื่อปฏิบัติงาน</th>
                                    <th>เวลาที่ลงชื่อ</th>
                                    <th class="pe-3 text-center" style="width: 170px;">ปุ่มลงชื่อปฏิบัติงาน</th>
                                </tr>
                            </thead>
                            <tbody id="spTableBody"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(pageEl);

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
        const pageEl = ensureStaffPageContainer();
        const dateInput = document.getElementById('spDatePicker');
        if (dateInput) dateInput.value = selectedDateIso;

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

    async function handleStaffSignIn(staffItem, buttonEl) {
        const todayIso = getTodayIsoBangkok();
        if (selectedDateIso !== todayIso) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'warning',
                    title: 'ลงชื่อได้เฉพาะวันที่ปัจจุบัน',
                    text: 'ไม่อนุญาตให้ลงชื่อย้อนหลังหรือล่วงหน้า กรุณาเลือกเป็นวันที่ปัจจุบัน',
                    confirmButtonText: 'ตกลง',
                    confirmButtonColor: '#0f294a'
                });
            }
            return;
        }

        const currentMap = getAttendanceMapForDate(todayIso);
        if (currentMap.has(staffItem.cleanName)) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'info',
                    title: 'ลงชื่อปฏิบัติงานแล้ววันนี้',
                    text: `${staffItem.fullname} ได้ลงชื่อปฏิบัติงานในวันนี้แล้ว ไม่สามารถกดลงชื่อซ้ำได้`,
                    confirmButtonText: 'ตกลง',
                    confirmButtonColor: '#0f294a'
                });
            }
            renderStaffDirectoryTable();
            return;
        }

        const nowTimeText = formatNowTimeBangkok();
        const nowDateText = formatThaiDateFromIso(todayIso);
        const origHtml = buttonEl.innerHTML;
        buttonEl.disabled = true;
        buttonEl.innerHTML = '<span class="spinner-border spinner-border-sm"></span>';

        const payload = {
            action: 'saveRecord',
            department: staffItem.department,
            fullname: staffItem.fullname,
            work_type: 'ลงชื่อปฏิบัติงานประจำวัน',
            duty_type: staffItem.position,
            note: 'ลงชื่อผ่านหน้ารายชื่อบุคลากร',
            record_date: nowDateText,
            record_time: nowTimeText,
            client_timestamp: new Date().toISOString()
        };

        try {
            await fetch(ENDPOINT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload),
                redirect: 'follow'
            });

            if (Array.isArray(window.wfhRecords)) {
                window.wfhRecords.push({
                    department: staffItem.department,
                    fullname: staffItem.fullname,
                    work_type: payload.work_type,
                    duty_type: payload.duty_type,
                    record_date: nowDateText,
                    record_time: nowTimeText
                });
            }

            if (typeof updateSummaryCards === 'function') {
                updateSummaryCards();
            }

            renderStaffDirectoryTable();

            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'success',
                    title: 'ลงชื่อปฏิบัติงานสำเร็จ',
                    html: `<div class="text-start small mt-2">
                        <div><strong>ชื่อ-นามสกุล:</strong> ${escapeText(staffItem.fullname)}</div>
                        <div><strong>กลุ่มงาน:</strong> ${escapeText(staffItem.department)}</div>
                        <div><strong>วันที่:</strong> ${escapeText(nowDateText)}</div>
                        <div><strong>เวลาที่ลงชื่อ:</strong> ${escapeText(nowTimeText)}</div>
                    </div>`,
                    confirmButtonText: 'ตกลง',
                    confirmButtonColor: '#0f294a'
                });
            }
        } catch (err) {
            buttonEl.disabled = false;
            buttonEl.innerHTML = origHtml;
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'error',
                    title: 'บันทึกการลงชื่อไม่สำเร็จ',
                    text: err && err.message ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อฐานข้อมูล',
                    confirmButtonText: 'ตกลง',
                    confirmButtonColor: '#0f294a'
                });
            }
        }
    }

    function renderStaffDirectoryTable() {
        const masterList = buildMasterStaffList();
        const signMap = getAttendanceMapForDate(selectedDateIso);
        const todayIso = getTodayIsoBangkok();
        const isToday = selectedDateIso === todayIso;

        // อัปเดตยอดรวมใน Dashboard ให้ตรงกับฐานข้อมูลจริงเสมอ
        const statStaffEl = document.getElementById('statStaffCount');
        if (statStaffEl) {
            statStaffEl.textContent = masterList.length.toLocaleString('th-TH');
        }

        if (!isStaffPageOpen) return;

        const subtitleEl = document.getElementById('staffPageDateSubtitle');
        if (subtitleEl) {
            subtitleEl.textContent = `ประจำวันที่ ${formatThaiDateFromIso(selectedDateIso)}${isToday ? ' (วันนี้)' : ' (ตรวจสอบย้อนหลัง)'}`;
        }

        const enriched = masterList.map((person) => {
            const info = signMap.get(person.cleanName);
            return {
                ...person,
                signed: Boolean(info && info.signed),
                signTime: info ? info.time : '-'
            };
        });

        const totalAll = enriched.length;
        const signedAll = enriched.filter((x) => x.signed).length;
        const unsignedAll = totalAll - signedAll;
        const pct = totalAll > 0 ? ((signedAll / totalAll) * 100).toFixed(1) : '0.0';

        document.getElementById('spTotalCount').textContent = totalAll.toLocaleString('th-TH');
        document.getElementById('spSignedCount').textContent = signedAll.toLocaleString('th-TH');
        document.getElementById('spUnsignedCount').textContent = unsignedAll.toLocaleString('th-TH');
        document.getElementById('spPercentCount').textContent = `${pct}%`;

        const filtered = enriched.filter((item) => {
            const matchName = !searchQuery || item.fullname.toLowerCase().includes(searchQuery);
            const matchDept = !selectedDept || item.department === selectedDept;
            const matchStatus =
                selectedStatusFilter === 'all' ||
                (selectedStatusFilter === 'signed' && item.signed) ||
                (selectedStatusFilter === 'unsigned' && !item.signed);
            return matchName && matchDept && matchStatus;
        });

        const tbody = document.getElementById('spTableBody');
        if (!tbody) return;

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center py-5 text-muted">ไม่พบข้อมูลบุคลากรตามเงื่อนไขที่เลือก</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map((row, idx) => {
            const statusBadge = row.signed
                ? '<span class="badge bg-success">ลงชื่อแล้ว</span>'
                : '<span class="badge bg-secondary">ยังไม่ได้ลงชื่อ</span>';

            let actionBtnHtml = '';
            if (row.signed) {
                actionBtnHtml = '<button type="button" class="btn btn-sm btn-outline-success" disabled>ลงชื่อแล้ว</button>';
            } else if (!isToday) {
                actionBtnHtml = '<button type="button" class="btn btn-sm btn-light border text-muted" disabled>ปิดลงชื่อย้อนหลัง</button>';
            } else {
                actionBtnHtml = `<button type="button" class="btn btn-sm btn-primary sp-btn-signin" data-idx="${idx}">ลงชื่อปฏิบัติงาน</button>`;
            }

            return `
                <tr>
                    <td class="ps-3 fw-semibold">${idx + 1}</td>
                    <td class="fw-semibold text-dark">${escapeText(row.fullname)}</td>
                    <td>${escapeText(row.department)}</td>
                    <td class="text-muted">${escapeText(row.position)}</td>
                    <td>${statusBadge}</td>
                    <td>${escapeText(row.signTime)}</td>
                    <td class="pe-3 text-center">${actionBtnHtml}</td>
                </tr>
            `;
        }).join('');

        tbody.querySelectorAll('.sp-btn-signin').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-idx'), 10);
                if (!Number.isNaN(idx) && filtered[idx]) {
                    handleStaffSignIn(filtered[idx], btn);
                }
            });
        });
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
            statEl.textContent = buildMasterStaffList().length.toLocaleString('th-TH');
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        bindStaffCardClick();
        const observer = new MutationObserver(() => {
            bindStaffCardClick();
            if (isStaffPageOpen) {
                renderStaffDirectoryTable();
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });
    });
})();