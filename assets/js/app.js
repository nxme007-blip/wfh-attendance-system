const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw5d-ueU4VKS2vdGv_ynf25F7lQoxP1QbFOXy7cFivYlQEDrAmywiw_jAc9PMphb10T/exec';
const ADMIN_BACKEND_URL = 'https://docs.google.com/spreadsheets/d/1Afzw_VLVZu8d4s32S86LIC2CIguu6ebgvhdAvFj2u98/edit?gid=422064014#gid=422064014';
const DEPARTMENTS = [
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

const STAFF_BY_DEPARTMENT = {
    'กลุ่มบริหารทั่วไป': [
        'นางนงเยาว์ ปานพิม',
        'นางสาวศิริพร กวินธัญสิริ',
        'นายโกสินทร์ แสงแก้ว',
        'นางสาวนภสวรรณ มากบุญ',
        'นางภัททิรา กุวะลัย',
        'นางชัญญานุช ข่วงบุญ',
        'นายภาคภูมิ สิทธิชุม',
        'นางสาวแพรพลอย พุฒิรัชตพิศุทธิ์',
        'นางยุภาพร จันทรัตน์',
        'นายศุภกร เรืองจรัส',
        'นางสาวปิยะวรรณ รินอินทร์',
        'นางสาวมาริษา พูลเกิด',
        'นางอษาวดี หงษ์ไกร',
        'นางสาวอรอุมา นนท์สุข',
        'นางสาววาทินี เพ็งเที่ยง',
        'นางสาวสุจิตรา อยู่เกษม',
        'นางสาวดาราวรรณ อาษารบ',
        'นางสาวพัชรี อนุตรพงศ์',
        'นางสาวพรทิพย์ ท้วมนิ่ม',
        'นางสาวพิชญาภา วงวิภาค',
        'นางสาวพิชญ์ธิดา ไกรนิตย์',
        'นายนพพร ตระเตี้ย',
        'นายชัชพงศ์ สาลี',
        'นายธนกฤต สมพงษ์',
        'นายพันธ์ศักดิ์ คุ้มคำ',
        'นายกษินัย เจริญกิจ',
        'นางทัศนี ธนบัตร',
        'นายจุลจักร์ จันดาห์',
        'นางปริณดา จันดาห์',
        'นางสาวสุปราณี อำวิถี',
        'นางสาวสุปราณี สุขดารา',
        'นางสาวปัทมา ฟักสุข',
        'นายสมชาย นิยมเดช'
    ],
    'กลุ่มพัฒนาองค์กร': [
        'นายนิธิรุจน์ เพ็ชร์สินเดชากุล',
        'นางสาวอมรรัตน์ กล่ำทัพ',
        'นางพิมพ์พิชชา ขันตี',
        'นางสาวณฐิฏิษา พัดดำ',
        'นางสาวรัชภร มั่นมานะเสรี',
        'นางสาวนิชาภา จูเจี่ย',
        'นางสาวนิภาวรรณ ตาวรรณา',
        'นางสาวธนิดา วงศ์ขจรเดช',
        'นายอธิพันธุ์ วิไลลักษณ์',
        'นางสาวสุรัตนา สหัสพันธ์',
        'นางสาวณัฏฐานันทน์ ทองใบ',
        'นางสาววิลาวัณย์ เพิ่มผล',
        'นางสาวกุลิสรา ทองคำพูล'
    ],
    'กลุ่มยุทธศาสตร์และแผนงาน': [
        'นางอมรรัตน์ อภัยเทศพานิช',
        'นายศราวุฒิ ทั้งนาค',
        'นางสาวพณิดา นาถนอม',
        'นางสาววศินี โตสำราญ',
        'ว่าที่ร้อยตรีกิติคุณ ไชยสาร',
        'นางสาวพรณิชา ป้อมคำ',
        'นายพงศธร กันณะ',
        'นางสาวสโรชา เพ็ญเขตกิจ',
        'ว่าที่ร้อยตรีกฤษณศักดิ์ มาสูตร',
        'นายทรงพล ชมภูพู่',
        'นายเทพฤทธิ์ จันทร์สาคร',
        'นางสาวฝนทิพย์ รุ่งเรื่องเกษตร'
    ],
    'กลุ่มพัฒนานวัตกรรมและวิจัย': [
        'นายรัชตาณ จันทรตัน',
        'นางสาวฐิติภัทร จันเกษม',
        'นางสาวนิชาภา เสนามาตย์',
        'นายธณัฐ ฝั้นชมภู',
        'นายสุพัฒน์ คงฟัก',
        'นางสาวกุลชา กุณาฝั้น'
    ],
    'กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ': [
        'นายสันติ เกิดทองทวี',
        'นายอานุวัฒ ราณรงค์',
        'นายบัญชา สามารถ',
        'นางสาวนิศามณี รอดแก้ว',
        'นางสาวธัญญลักษณ์ โสระฎา',
        'นางสาวปณิชกานต์ บุญรมย์',
        'นางสาวสุวรรณา เขื่อนคำ',
        'นายศรัณย์ น้อยเมือง',
        'นายวัฒนา แข็งทน',
        'นายประกาศิต พิมพ์พันธุ์ดี'
    ],
    'กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข': [
        'นางสาวอุทัยพร อัครานุภาพพงศ์',
        'นางสาวสุธิดา แก้วทา',
        'นางสาวพรชนก กลิ่นบุญ',
        'นายนพปฎล เสียงเพราะ',
        'นางสาวนภารัตน์ บุญมีจ้อย',
        'นายเด่นชัย กวยทอง',
        'นางสาวโสภิตตรา สมหารวงค์',
        'นายภัทรวิช โชคดีพงษ์',
        'นางสาวศนิษตา วิจิตร'
    ],
    'กลุ่มโรคติดต่อ': [
        'นางสาวปณิษรา จันทรวิมูล',
        'นางสาวภาวิณีย์ บุญศรี',
        'นางสาวอ้อยทิพย์ ยาโสภา',
        'นางสาวกนกวรรณ คติธรรมบัญชา',
        'นางสาวมิ่งกมล พาจันทร์ดี',
        'นายพันศักดิ์ พาโทน'
    ],
    'กลุ่มโรคติดต่อเรื้อรัง': [
        'นางสาวธนกรณ์ พรหมมูล',
        'นางสาวพนิดา ประทุมวัน',
        'นางสาวศรัญญา สุขอ่ำ',
        'นางสาวจุฑามาศ เจียมเจือจันทร์',
        'นางสาวเกวลิน มีสิงห์',
        'นางสาวบุษบง แก้วดวงเล็ก',
        'นายพันธวัชร นุ่มเหลือ'
    ],
    'กลุ่มโรคไม่ติดต่อ': [
        'นางสาวศิริพัทธ์ มัมวาล',
        'นางสาวกาญจนา เอี่ยมอักษร',
        'นางสาวศิริกร ธงชาย',
        'นายวัชรา จันทร์กระจ่าง',
        'นายทวีศักดิ์ มีสวัสดิ์',
        'นางสาวธิดารัตน์ งอมสันเทียะ',
        'นางสาวศิรินทิพย์ ศาสัตชวาลวงศ์',
        'นางสาววิภาวดี ขจีรัมย์',
        'นางสาวสุพัตรา ช้างทอง',
        'นางสาวพยุดา เป้าศาสตร์'
    ],
    'กลุ่มโรคจากการประกอบอาชีพและสิ่งแวดล้อม': [
        'นางสาวนันท์นภัส ปทุมมาศ',
        'นางวันวิสา ประทุม',
        'นางสาวภัศราภรณ์ ฤกษ์สุขสมบัติ',
        'นางสาวอรัญญา สมานกุล',
        'นางสาวกนิษฐรินทร์ จินาจันทร์',
        'นางสาวสุทธิดา ชัยเรืองเดช',
        'นางสาวนันท์นภัส ขันแก้ว'
    ],
    'กลุ่มโรคติดต่อนำโดยแมลง': [
        'นางสาวกิตติยาภรณ์ ธรรมาธร',
        'นางสาวณัฐธญา วิไลวรรณ',
        'นางสาวหนึ่งฤทัย ใจเมือง',
        'นางสาวนาถยา สันทัด',
        'นายธรกร ปานสมบัติ',
        'นางสาวสุภาพร ยั่งมงคล',
        'นางสาวภัณฑิญา นิลแนม',
        'นางสาวอังสุมา ลิริโรจน์กาญจน',
        'นางสาวอจลญา อ้อมวลีรักษ'
    ],
    'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 จังหวัดกำแพงเพชร': [
        'นางกิตติมา มหานิยม',
        'นายสามารถ เฮียงสุข',
        'นางกรรณิการ์ บุญช่วย',
        'นางเรืองสิริ สุประกอบ',
        'นายมานพ ดาราน้อย',
        'นายขวัญพงศ์ สังจิโสภิต',
        'นายมาโนช ขัดแก้ว',
        'นายณัฐพร จำปาเกตุ',
        'นายมานัส ดาราน้อย',
        'นางจิรวรรณ ประสิทธิ์เขตกิจ'
    ],
    'ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 จังหวัดนครสวรรค์': [
        'พ.อ.อ.พิษณุพล ครองสุวรรณ์',
        'นายรุ่งโรจน์ อินทะเล',
        'นายเกรียงไกร เข็มทอง',
        'นายสุมิตร ทิศสุวรรณ์',
        'นายบรรจบ พุทธรัตน์',
        'นายอานนท์ นวนิ่ม',
        'นางสาวณัฐกาญจน์ สุขขี',
        'นายสวัสดิ์ มีเผ่า'
    ]
};

function initFloatingAdminButton() {
    const adminBtn = document.getElementById('floatingAdminBtn');
    if (!adminBtn) return;

    adminBtn.addEventListener('click', (event) => {
        event.preventDefault();
        if (!ADMIN_BACKEND_URL || ADMIN_BACKEND_URL === 'https://docs.google.com/spreadsheets/d/') {
            Swal.fire({
                icon: 'info',
                title: 'ยังไม่ได้ตั้งค่าลิงก์หลังบ้าน',
                text: 'กรุณาระบุลิงก์หลังบ้านในตัวแปร ADMIN_BACKEND_URL ที่ไฟล์ assets/js/app.js',
                confirmButtonText: 'ตกลง',
                confirmButtonColor: '#0f294a'
            });
            return;
        }
        window.open(ADMIN_BACKEND_URL, '_blank', 'noopener,noreferrer');
    });
}

function getBangkokNow(dateObj = new Date()) {
    const dateFormatter = new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const timeFormatter = new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    const yearFormatter = new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok',
        year: 'numeric'
    });

    return {
        dateText: dateFormatter.format(dateObj),
        timeText: `${timeFormatter.format(dateObj)} น.`,
        yearText: yearFormatter.format(dateObj)
    };
}

function updateClockAndFooter() {
    const now = getBangkokNow(new Date());
    const liveClock = document.getElementById('liveClock');
    const footerYear = document.getElementById('footerYear');

    if (liveClock) {
        liveClock.textContent = `${now.dateText} เวลา ${now.timeText}`;
    }
    if (footerYear && !footerYear.textContent) {
        footerYear.textContent = now.yearText;
    }
}

function renderDepartments() {
    const container = document.getElementById('departmentList');
    const hiddenInput = document.getElementById('departmentInput');
    if (!container || !hiddenInput) return;

    container.innerHTML = '';

    DEPARTMENTS.forEach((dept, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-6';

        const card = document.createElement('div');
        card.className = 'select-card dept-card h-100';
        card.dataset.value = dept;
        card.innerHTML = `
            <div class="icon-box">${index + 1}</div>
            <div class="flex-grow-1">
                <div class="fw-bold text-dark small lh-sm">${escapeHtml(dept)}</div>
            </div>
            <div class="check-indicator"><i class="bi bi-check-circle-fill"></i></div>
        `;

        card.addEventListener('click', () => {
            document.querySelectorAll('.dept-card').forEach((el) => el.classList.remove('selected', 'active'));
            card.classList.add('selected', 'active');
            hiddenInput.value = dept;
        });

        col.appendChild(card);
        container.appendChild(col);
    });
}

function renderStaffDropdown(department) {
    const selectEl = document.getElementById('fullnameInput');
    if (!selectEl) return;

    const currentSelected = selectEl.value;
    const staffList = STAFF_BY_DEPARTMENT[department] || [];

    selectEl.innerHTML = '<option value="" selected disabled>-- กรุณาเลือกชื่อ-สกุลของท่าน --</option>';

    staffList.forEach((personName) => {
        const opt = document.createElement('option');
        opt.value = personName;
        opt.textContent = personName;
        if (personName === currentSelected) {
            opt.selected = true;
        }
        selectEl.appendChild(opt);
    });
}

function bindOptionCards(selectorClass, hiddenInputId) {
    const hiddenInput = document.getElementById(hiddenInputId);
    if (!hiddenInput) return;

    document.querySelectorAll(selectorClass).forEach((card) => {
        card.addEventListener('click', () => {
            document.querySelectorAll(selectorClass).forEach((el) => el.classList.remove('selected', 'active'));
            card.classList.add('selected', 'active');
            hiddenInput.value = card.dataset.value || '';
        });
    });
}

function setStepper(stepNumber) {
    document.querySelectorAll('.stepper-item').forEach((item) => {
        const s = Number(item.dataset.step);
        item.classList.remove('active', 'completed');
        if (s < stepNumber) {
            item.classList.add('completed');
        } else if (s === stepNumber) {
            item.classList.add('active');
        }
    });
}

function showStep(stepNumber) {
    document.querySelectorAll('.step-section').forEach((sec) => sec.classList.add('d-none'));
    const target = document.getElementById(`step${stepNumber}`);
    if (target) {
        target.classList.remove('d-none');
    }
    setStepper(stepNumber);

    if (stepNumber === 2) {
        const displayDept = document.getElementById('displayDepartment');
        const deptVal = document.getElementById('departmentInput').value;
        if (displayDept) displayDept.value = deptVal;
        renderStaffDropdown(deptVal);
    }

    if (stepNumber === 5) {
        fillSummary();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextStep(currentStep) {
    if (currentStep === 1) {
        const dept = document.getElementById('departmentInput').value.trim();
        if (!dept) {
            Swal.fire({
                icon: 'warning',
                title: 'กรุณาเลือกกลุ่มงาน',
                text: 'กรุณาเลือกกลุ่มงานที่ท่านสังกัดก่อนดำเนินการต่อ',
                confirmButtonText: 'ตกลง',
                confirmButtonColor: '#0f294a'
            });
            return;
        }
        showStep(2);
    } else if (currentStep === 2) {
        const fullnameEl = document.getElementById('fullnameInput');
        const fullname = fullnameEl.value.trim();
        if (!fullname) {
            Swal.fire({
                icon: 'warning',
                title: 'กรุณาเลือกชื่อ-สกุล',
                text: 'กรุณาเลือกชื่อ-สกุลของผู้ปฏิบัติงานจากรายการ',
                confirmButtonText: 'ตกลง',
                confirmButtonColor: '#0f294a'
            });
            fullnameEl.focus();
            return;
        }
        showStep(3);
    } else if (currentStep === 3) {
        const workType = document.getElementById('workTypeInput').value.trim();
        if (!workType) {
            Swal.fire({
                icon: 'warning',
                title: 'กรุณาเลือกรูปแบบการปฏิบัติงาน',
                text: 'กรุณาเลือกรูปแบบการปฏิบัติงานของท่านในวันนี้ก่อนดำเนินการต่อ',
                confirmButtonText: 'ตกลง',
                confirmButtonColor: '#0f294a'
            });
            return;
        }
        showStep(4);
    } else if (currentStep === 4) {
        const dutyType = document.getElementById('dutyTypeInput').value.trim();
        if (!dutyType) {
            Swal.fire({
                icon: 'warning',
                title: 'กรุณาเลือกประเภทการปฏิบัติราชการ',
                text: 'กรุณาเลือกลักษณะการปฏิบัติราชการที่เกี่ยวข้องก่อนดำเนินการต่อ',
                confirmButtonText: 'ตกลง',
                confirmButtonColor: '#0f294a'
            });
            return;
        }
        showStep(5);
    }
}

function prevStep(currentStep) {
    if (currentStep > 1) {
        showStep(currentStep - 1);
    }
}

function fillSummary() {
    const now = getBangkokNow(new Date());
    document.getElementById('sumDepartment').textContent = document.getElementById('departmentInput').value || '-';
    document.getElementById('sumFullname').textContent = document.getElementById('fullnameInput').value.trim() || '-';
    document.getElementById('sumWorkType').textContent = document.getElementById('workTypeInput').value || '-';
    document.getElementById('sumDutyType').textContent = document.getElementById('dutyTypeInput').value || '-';
    document.getElementById('sumRecordDate').textContent = now.dateText;
    document.getElementById('sumRecordTime').textContent = now.timeText;
}

function resetFormAll() {
    const form = document.getElementById('wfhForm');
    if (form) form.reset();

    document.getElementById('departmentInput').value = '';
    document.getElementById('displayDepartment').value = '';
    document.getElementById('fullnameInput').innerHTML = '<option value="" selected disabled>-- กรุณาเลือกชื่อ-สกุลของท่าน --</option>';
    document.getElementById('workTypeInput').value = '';
    document.getElementById('dutyTypeInput').value = '';

    document.querySelectorAll('.select-card').forEach((card) => card.classList.remove('selected', 'active'));
    showStep(1);
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

async function submitWfhForm(event) {
    event.preventDefault();

    const department = document.getElementById('departmentInput').value.trim();
    const fullname = document.getElementById('fullnameInput').value.trim();
    const workType = document.getElementById('workTypeInput').value.trim();
    const dutyType = document.getElementById('dutyTypeInput').value.trim();
    const now = getBangkokNow(new Date());

    if (!department || !fullname || !workType || !dutyType) {
        Swal.fire({
            icon: 'warning',
            title: 'ข้อมูลยังไม่ครบถ้วน',
            text: 'กรุณาตรวจสอบข้อมูลในแต่ละขั้นตอนให้ครบก่อนส่งข้อมูล',
            confirmButtonText: 'ตกลง',
            confirmButtonColor: '#0f294a'
        });
        return;
    }

    if (!GAS_WEB_APP_URL) {
        Swal.fire({
            icon: 'warning',
            title: 'แจ้งเตือน',
            text: 'ยังไม่ได้ตั้งค่าลิงก์ GAS_WEB_APP_URL ในไฟล์ assets/js/app.js',
            confirmButtonText: 'ตกลง',
            confirmButtonColor: '#0f294a'
        });
        return;
    }

    const payload = {
        department,
        fullname,
        work_type: workType,
        duty_type: dutyType,
        record_date: now.dateText,
        record_time: now.timeText,
        submitted_at: new Date().toISOString()
    };

    Swal.fire({
        title: 'กำลังบันทึกข้อมูล...',
        text: 'กรุณารอสักครู่ ระบบกำลังบันทึกข้อมูลการปฏิบัติงาน',
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    try {
        const response = await fetch(GAS_WEB_APP_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (result && result.status === 'success') {
            Swal.fire({
                icon: 'success',
                title: 'บันทึกข้อมูลการปฏิบัติงานเรียบร้อยแล้ว',
                html: `
                    <div class="text-start mt-2 small">
                        <div><strong>ผู้ปฏิบัติงาน:</strong> ${escapeHtml(fullname)}</div>
                        <div><strong>กลุ่มงาน:</strong> ${escapeHtml(department)}</div>
                        <div><strong>วันที่:</strong> ${escapeHtml(now.dateText)}</div>
                        <div><strong>เวลา:</strong> ${escapeHtml(now.timeText)}</div>
                    </div>
                `,
                confirmButtonText: 'กลับไปหน้าแรกเพื่อเริ่มรายการใหม่',
                confirmButtonColor: '#157347',
                allowOutsideClick: false
            }).then(() => {
                resetFormAll();
            });
        } else {
            throw new Error(result && result.message ? result.message : 'ไม่สามารถบันทึกข้อมูลได้');
        }
    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล',
            text: error.message || 'ไม่สามารถเชื่อมต่อกับฐานข้อมูลได้ กรุณาลองใหม่อีกครั้ง',
            confirmButtonText: 'ปิดหน้าต่าง',
            confirmButtonColor: '#0f294a'
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initFloatingAdminButton();
    renderDepartments();
    bindOptionCards('.work-type-card', 'workTypeInput');
    bindOptionCards('.duty-type-card', 'dutyTypeInput');
    updateClockAndFooter();
    setInterval(updateClockAndFooter, 1000);
    setStepper(1);

    const form = document.getElementById('wfhForm');
    if (form) {
        form.addEventListener('submit', submitWfhForm);
    }
});