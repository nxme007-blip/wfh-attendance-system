const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwSaPIcqsXNndWxplKOhUo3mkOEDtREpfKwL1H-sihIFQUoK_-C_rmGY9TTXhnFIPNB/exec';

const DEPARTMENT_STAFF_DIRECTORY = {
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

const TARGET_DEPARTMENTS = Object.keys(DEPARTMENT_STAFF_DIRECTORY);

const WORK_TYPES = [
    'ปฏิบัติงานนอกสำนักงาน (Work From Home)',
    'มีคำสั่ง Work From Home แต่ไปปฏิบัติราชการทั้งในและนอกสำนักงาน'
];

const DUTY_TYPES = [
    'ปฏิบัติงานตามภารกิจหลัก / งานประจำที่ได้รับมอบหมาย',
    'ประชุม / อบรม / สัมมนา / ประสานงานราชการ',
    'ลงพื้นที่สำรวจ / เฝ้าระวัง / สอบสวนโรค / ควบคุมโรค',
    'จัดทำเอกสาร / วิเคราะห์ข้อมูล / รายงานผลการดำเนินงาน'
];

let serverClockOffsetMs = 0;
let currentStep = 1;

const wizardState = {
    department: '',
    fullname: '',
    position: '',
    workType: '',
    dutyType: '',
    note: ''
};

function getNowDate() {
    return new Date(Date.now() + serverClockOffsetMs);
}

function formatThaiDate(dateObj = getNowDate()) {
    return new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(dateObj);
}

function formatThaiTime(dateObj = getNowDate()) {
    return new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).format(dateObj) + ' น.';
}

function findClockTargetElement() {
    const knownIds = ['currentDateTime', 'liveClock', 'serverTime', 'dateTimeDisplay', 'currentDateTimeDisplay', 'liveDateTime'];
    for (const id of knownIds) {
        const el = document.getElementById(id);
        if (el) return el;
    }
    const header = document.querySelector('header, nav, .navbar, .topbar');
    if (header) {
        const candidates = Array.from(header.querySelectorAll('div, span, p, small, strong'));
        const matched = candidates.find(el => {
            const txt = (el.textContent || '').trim();
            return (txt.includes('กำลังโหลดเวลา') || txt.includes('วันที่และเวลาปัจจุบัน')) && el.children.length === 0;
        });
        if (matched) return matched;
        const fallbackBox = candidates.find(el => (el.textContent || '').includes('กำลังโหลดเวลา'));
        if (fallbackBox) return fallbackBox;
    }
    return null;
}

function updateClockDisplay() {
    const now = getNowDate();
    const dateText = formatThaiDate(now);
    const timeText = formatThaiTime(now);

    const target = findClockTargetElement();
    if (target) {
        if (target.textContent.includes('วันที่และเวลาปัจจุบัน')) {
            target.innerHTML = `<div class="small opacity-75">วันที่และเวลาปัจจุบัน</div><div class="fw-bold">${dateText} เวลา ${timeText}</div>`;
        } else {
            target.textContent = `${dateText} เวลา ${timeText}`;
        }
    }

    const dEl = document.getElementById('currentDateDisplay') || document.getElementById('liveDateText');
    const tEl = document.getElementById('currentTimeDisplay') || document.getElementById('liveTimeText');
    if (dEl) dEl.textContent = dateText;
    if (tEl) tEl.textContent = timeText;
}

async function syncServerClock() {
    updateClockDisplay();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
        const res = await fetch(`${GAS_WEB_APP_URL}?action=ping&_=${Date.now()}`, {
            cache: 'no-store',
            signal: controller.signal
        });
        const hdrDate = res.headers.get('Date');
        if (hdrDate) {
            const ms = Date.parse(hdrDate);
            if (!Number.isNaN(ms)) {
                serverClockOffsetMs = ms - Date.now();
            }
        }
        try {
            const json = await res.json();
            if (json && json.serverTime) {
                const jsonMs = Date.parse(json.serverTime);
                if (!Number.isNaN(jsonMs)) {
                    serverClockOffsetMs = jsonMs - Date.now();
                }
            }
        } catch (_) {}
    } catch (_) {
        // คงเวลาปัจจุบันไว้ทันทีไม่ค้างหน้า "กำลังโหลดเวลา..."
    } finally {
        clearTimeout(timer);
        updateClockDisplay();
    }
}

function findStepContainer() {
    const cardSelectors = [
        '#stepContainer',
        '#wizardContainer',
        '#stepContent',
        '#wizardContent',
        '.step-container',
        '.wizard-body',
        '.step-card'
    ];
    for (const sel of cardSelectors) {
        const el = document.querySelector(sel);
        if (el) return el;
    }

    const allCards = Array.from(document.querySelectorAll('.card, .box, .panel, main > div, section > div'));
    const stepCard = allCards.find(el => {
        const txt = el.textContent || '';
        return txt.includes('ขั้นตอนที่ 1') || txt.includes('เลือกกลุ่มงาน') && txt.includes('ถัดไป');
    });
    if (stepCard) {
        const innerBody = stepCard.querySelector('.card-body') || stepCard;
        return innerBody;
    }
    return null;
}

function findNextButton(container) {
    if (container) {
        const btnInContainer = Array.from(container.querySelectorAll('button, a.btn')).find(b => {
            const t = (b.textContent || '').trim();
            return t.includes('ถัดไป') || t.includes('ยืนยัน') || t.includes('บันทึก');
        });
        if (btnInContainer) return btnInContainer;
    }
    return document.getElementById('btnNext') ||
        document.getElementById('nextBtn') ||
        Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').includes('ถัดไป'));
}

function findPrevButton(container) {
    if (container) {
        const btnInContainer = Array.from(container.querySelectorAll('button, a.btn')).find(b => {
            const t = (b.textContent || '').trim();
            return t.includes('ย้อนกลับ') || t.includes('ก่อนหน้า');
        });
        if (btnInContainer) return btnInContainer;
    }
    return document.getElementById('btnPrev') ||
        document.getElementById('prevBtn') ||
        Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').includes('ย้อนกลับ'));
}

function updateStepperVisual(stepNum) {
    const stepItems = Array.from(document.querySelectorAll('[data-step], .step-item, .stepper-step, .step'));
    if (stepItems.length >= 5) {
        stepItems.slice(0, 5).forEach((el, idx) => {
            const s = idx + 1;
            el.classList.toggle('active', s === stepNum);
            el.classList.toggle('completed', s < stepNum);
            const circle = el.querySelector('.step-circle, .circle, .badge, span.rounded-circle');
            if (circle) {
                if (s === stepNum) {
                    circle.style.backgroundColor = '#0f294a';
                    circle.style.color = '#ffffff';
                } else if (s < stepNum) {
                    circle.style.backgroundColor = '#198754';
                    circle.style.color = '#ffffff';
                } else {
                    circle.style.backgroundColor = '#e9ecef';
                    circle.style.color = '#6c757d';
                }
            }
        });
    }
}

function showToastAlert(opts) {
    if (typeof Swal !== 'undefined') {
        return Swal.fire(Object.assign({
            confirmButtonText: 'ตกลง',
            confirmButtonColor: '#0f294a'
        }, opts));
    }
    alert(opts.title || opts.text || '');
    return Promise.resolve();
}

function renderStep(stepNum) {
    currentStep = stepNum;
    updateStepperVisual(stepNum);

    const container = findStepContainer();
    if (!container) return;

    // เก็บปุ่มเดิมไว้ถ้ามี แล้วสร้างพื้นที่เนื้อหาภายใน container
    let bodyBox = document.getElementById('wfhDynamicStepBox');
    if (!bodyBox) {
        // ล้างช่องว่าง/input เก่าที่อยู่ในพื้นที่ขั้นตอน
        Array.from(container.children).forEach(child => {
            const txt = child.textContent || '';
            const isHeader = txt.includes('ขั้นตอนที่');
            const isBtnRow = child.querySelector('button') && !child.querySelector('select, input');
            if (!isHeader && !isBtnRow) {
                child.remove();
            }
        });

        bodyBox = document.createElement('div');
        bodyBox.id = 'wfhDynamicStepBox';
        bodyBox.className = 'my-3';

        const headerEl = Array.from(container.children).find(c => (c.textContent || '').includes('ขั้นตอนที่'));
        if (headerEl && headerEl.nextSibling) {
            container.insertBefore(bodyBox, headerEl.nextSibling);
        } else {
            container.prepend(bodyBox);
        }
    }

    const headerEl = Array.from(container.children).find(c => (c.textContent || '').includes('ขั้นตอนที่'));
    const nextBtn = findNextButton(container);
    let prevBtn = findPrevButton(container);

    if (!prevBtn && nextBtn && nextBtn.parentElement && stepNum > 1) {
        prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.id = 'wfhAutoPrevBtn';
        prevBtn.className = 'btn btn-outline-secondary me-2';
        prevBtn.textContent = '← ย้อนกลับ';
        nextBtn.parentElement.insertBefore(prevBtn, nextBtn);
        prevBtn.addEventListener('click', () => {
            if (currentStep > 1) renderStep(currentStep - 1);
        });
    } else if (prevBtn) {
        prevBtn.style.display = stepNum > 1 ? '' : 'none';
    }

    if (nextBtn) {
        nextBtn.textContent = stepNum === 5 ? 'ยืนยันและบันทึกข้อมูล ✓' : 'ถัดไป →';
    }

    if (stepNum === 1) {
        if (headerEl) {
            headerEl.innerHTML = `<div class="fw-bold fs-5 text-primary"><i class="bi bi-diagram-3-fill me-2"></i>ขั้นตอนที่ 1 : เลือกกลุ่มงาน</div>
            <div class="text-muted small fst-italic">“กรุณาเลือกกลุ่มงานที่ท่านสังกัด เพื่อดำเนินการบันทึกข้อมูลการปฏิบัติงาน”</div>`;
        }
        bodyBox.innerHTML = `
            <label for="wfhDeptSelect" class="form-label fw-semibold">กลุ่มงาน (13 กลุ่มงาน)</label>
            <select id="wfhDeptSelect" class="form-select form-select-lg">
                <option value="">-- เลือกกลุ่มงาน --</option>
                ${TARGET_DEPARTMENTS.map(d => {
                    const count = DEPARTMENT_STAFF_DIRECTORY[d].length;
                    const sel = wizardState.department === d ? 'selected' : '';
                    return `<option value="${d.replace(/"/g, '&quot;')}" ${sel}>${d} (${count} คน)</option>`;
                }).join('')}
            </select>
        `;
        const selEl = document.getElementById('wfhDeptSelect');
        selEl.addEventListener('change', (e) => {
            wizardState.department = e.target.value;
            wizardState.fullname = '';
        });

    } else if (stepNum === 2) {
        if (headerEl) {
            headerEl.innerHTML = `<div class="fw-bold fs-5 text-primary"><i class="bi bi-person-lines-fill me-2"></i>ขั้นตอนที่ 2 : ข้อมูลผู้ปฏิบัติงาน</div>
            <div class="text-muted small">กลุ่มงาน: <strong>${wizardState.department}</strong></div>`;
        }
        const members = DEPARTMENT_STAFF_DIRECTORY[wizardState.department] || [];
        bodyBox.innerHTML = `
            <div class="mb-3">
                <label for="wfhStaffSelect" class="form-label fw-semibold">เลือกชื่อ-สกุลบุคลากรในกลุ่มงาน</label>
                <select id="wfhStaffSelect" class="form-select form-select-lg">
                    <option value="">-- เลือกรายชื่อบุคลากร (${members.length} คน) --</option>
                    ${members.map(m => `<option value="${m.replace(/"/g, '&quot;')}" ${wizardState.fullname === m ? 'selected' : ''}>${m}</option>`).join('')}
                </select>
            </div>
            <div class="mb-2">
                <label for="wfhCustomName" class="form-label small text-muted">หรือพิมพ์ชื่อ-สกุลเพิ่มเติม (กรณีไม่อยู่ในรายชื่อ)</label>
                <input type="text" id="wfhCustomName" class="form-control" placeholder="พิมพ์ชื่อ-สกุล" value="${(wizardState.fullname && !members.includes(wizardState.fullname) ? wizardState.fullname : '').replace(/"/g, '&quot;')}">
            </div>
        `;
        const staffSel = document.getElementById('wfhStaffSelect');
        const customInp = document.getElementById('wfhCustomName');
        staffSel.addEventListener('change', () => {
            if (staffSel.value) {
                wizardState.fullname = staffSel.value;
                customInp.value = '';
            }
        });
        customInp.addEventListener('input', () => {
            if (customInp.value.trim()) {
                wizardState.fullname = customInp.value.trim();
                staffSel.value = '';
            }
        });

    } else if (stepNum === 3) {
        if (headerEl) {
            headerEl.innerHTML = `<div class="fw-bold fs-5 text-primary"><i class="bi bi-laptop me-2"></i>ขั้นตอนที่ 3 : ประเภทปฏิบัติงาน</div>
            <div class="text-muted small">ผู้ปฏิบัติงาน: <strong>${wizardState.fullname}</strong></div>`;
        }
        bodyBox.innerHTML = `
            <label class="form-label fw-semibold">เลือกประเภทการปฏิบัติงาน</label>
            <div class="d-grid gap-2">
                ${WORK_TYPES.map((wt, idx) => `
                    <label class="border rounded-3 p-3 d-flex align-items-center gap-2 ${wizardState.workType === wt ? 'border-primary bg-light' : ''}" style="cursor:pointer;">
                        <input type="radio" name="wfhWorkTypeRadio" value="${wt.replace(/"/g, '&quot;')}" ${wizardState.workType === wt ? 'checked' : ''} id="wt_${idx}">
                        <span class="fw-semibold">${wt}</span>
                    </label>
                `).join('')}
            </div>
        `;
        bodyBox.querySelectorAll('input[name="wfhWorkTypeRadio"]').forEach(r => {
            r.addEventListener('change', (e) => {
                wizardState.workType = e.target.value;
                renderStep(3);
            });
        });

    } else if (stepNum === 4) {
        if (headerEl) {
            headerEl.innerHTML = `<div class="fw-bold fs-5 text-primary"><i class="bi bi-briefcase-fill me-2"></i>ขั้นตอนที่ 4 : ประเภทปฏิบัติราชการ</div>
            <div class="text-muted small">ประเภทปฏิบัติงาน: <strong>${wizardState.workType}</strong></div>`;
        }
        bodyBox.innerHTML = `
            <div class="mb-3">
                <label for="wfhDutySelect" class="form-label fw-semibold">เลือกประเภทการปฏิบัติราชการ</label>
                <select id="wfhDutySelect" class="form-select">
                    <option value="">-- เลือกประเภทการปฏิบัติราชการ --</option>
                    ${DUTY_TYPES.map(dt => `<option value="${dt.replace(/"/g, '&quot;')}" ${wizardState.dutyType === dt ? 'selected' : ''}>${dt}</option>`).join('')}
                </select>
            </div>
            <div>
                <label for="wfhNoteInput" class="form-label fw-semibold">รายละเอียดงาน / หมายเหตุเพิ่มเติม (ถ้ามี)</label>
                <textarea id="wfhNoteInput" class="form-control" rows="2" placeholder="ระบุรายละเอียดงานที่ปฏิบัติ">${wizardState.note}</textarea>
            </div>
        `;
        document.getElementById('wfhDutySelect').addEventListener('change', (e) => {
            wizardState.dutyType = e.target.value;
        });
        document.getElementById('wfhNoteInput').addEventListener('input', (e) => {
            wizardState.note = e.target.value;
        });

    } else if (stepNum === 5) {
        if (headerEl) {
            headerEl.innerHTML = `<div class="fw-bold fs-5 text-primary"><i class="bi bi-check2-circle me-2"></i>ขั้นตอนที่ 5 : ตรวจสอบข้อมูล</div>
            <div class="text-muted small">กรุณาตรวจสอบความถูกต้องก่อนยืนยันบันทึกข้อมูล</div>`;
        }
        const now = getNowDate();
        bodyBox.innerHTML = `
            <div class="bg-light border rounded-3 p-3 small">
                <div class="mb-2"><strong>กลุ่มงาน:</strong> ${wizardState.department}</div>
                <div class="mb-2"><strong>ชื่อ-สกุล:</strong> ${wizardState.fullname}</div>
                <div class="mb-2"><strong>ประเภทปฏิบัติงาน:</strong> ${wizardState.workType}</div>
                <div class="mb-2"><strong>ประเภทปฏิบัติราชการ:</strong> ${wizardState.dutyType || '-'}</div>
                <div class="mb-2"><strong>หมายเหตุ:</strong> ${wizardState.note || '-'}</div>
                <div><strong>วันที่/เวลาบันทึก:</strong> ${formatThaiDate(now)} เวลา ${formatThaiTime(now)}</div>
            </div>
        `;
    }
}

async function handleNextOrSubmit(container) {
    if (currentStep === 1) {
        const sel = document.getElementById('wfhDeptSelect');
        wizardState.department = sel ? sel.value.trim() : wizardState.department;
        if (!wizardState.department) {
            await showToastAlert({ icon: 'warning', title: 'กรุณาเลือกกลุ่มงาน', text: 'โปรดเลือกกลุ่มงานก่อนกดถัดไปครับ' });
            return;
        }
        renderStep(2);
        return;
    }

    if (currentStep === 2) {
        const staffSel = document.getElementById('wfhStaffSelect');
        const customInp = document.getElementById('wfhCustomName');
        const chosen = (customInp && customInp.value.trim()) || (staffSel && staffSel.value.trim()) || wizardState.fullname;
        wizardState.fullname = chosen;
        if (!wizardState.fullname) {
            await showToastAlert({ icon: 'warning', title: 'กรุณาเลือกหรือกรอกชื่อ-สกุล', text: 'โปรดระบุชื่อผู้ปฏิบัติงานก่อนกดถัดไปครับ' });
            return;
        }
        renderStep(3);
        return;
    }

    if (currentStep === 3) {
        const checked = bodyBoxCheckedWorkType();
        if (checked) wizardState.workType = checked;
        if (!wizardState.workType) {
            await showToastAlert({ icon: 'warning', title: 'กรุณาเลือกประเภทปฏิบัติงาน', text: 'โปรดเลือกประเภทปฏิบัติงานก่อนกดถัดไปครับ' });
            return;
        }
        renderStep(4);
        return;
    }

    if (currentStep === 4) {
        const dutyEl = document.getElementById('wfhDutySelect');
        const noteEl = document.getElementById('wfhNoteInput');
        if (dutyEl) wizardState.dutyType = dutyEl.value.trim();
        if (noteEl) wizardState.note = noteEl.value.trim();
        if (!wizardState.dutyType && !wizardState.note) {
            await showToastAlert({ icon: 'warning', title: 'กรุณาระบุประเภทหรือรายละเอียดการปฏิบัติราชการ', text: 'โปรดเลือกประเภทปฏิบัติราชการหรือกรอกรายละเอียดงานครับ' });
            return;
        }
        renderStep(5);
        return;
    }

    if (currentStep === 5) {
        await submitFinalRecord(container);
    }
}

function bodyBoxCheckedWorkType() {
    const r = document.querySelector('input[name="wfhWorkTypeRadio"]:checked');
    return r ? r.value : '';
}

async function submitFinalRecord(container) {
    const nextBtn = findNextButton(container);
    const prevBtn = findPrevButton(container);
    const oldHtml = nextBtn ? nextBtn.innerHTML : '';

    if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>กำลังบันทึก...';
    }
    if (prevBtn) prevBtn.disabled = true;

    const now = getNowDate();
    const payload = {
        action: 'saveRecord',
        department: wizardState.department,
        fullname: wizardState.fullname,
        work_type: wizardState.workType,
        duty_type: wizardState.dutyType,
        note: wizardState.note,
        record_date: formatThaiDate(now),
        record_time: formatThaiTime(now),
        client_timestamp: now.toISOString()
    };

    try {
        const resp = await fetch(GAS_WEB_APP_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload),
            redirect: 'follow'
        });

        let resJson = null;
        try {
            resJson = await resp.json();
        } catch (_) {
            resJson = { status: resp.ok ? 'success' : 'error' };
        }

        if (resJson && resJson.status === 'error') {
            throw new Error(resJson.message || 'บันทึกข้อมูลไม่สำเร็จ');
        }

        await showToastAlert({
            icon: 'success',
            title: 'บันทึกข้อมูลเรียบร้อยแล้ว',
            html: `<div class="text-start small mt-2">
                <div><strong>กลุ่มงาน:</strong> ${payload.department}</div>
                <div><strong>ชื่อ-สกุล:</strong> ${payload.fullname}</div>
                <div><strong>วันที่/เวลา:</strong> ${(resJson && resJson.record_date) || payload.record_date} ${(resJson && resJson.record_time) || payload.record_time}</div>
            </div>`
        });

        wizardState.department = '';
        wizardState.fullname = '';
        wizardState.workType = '';
        wizardState.dutyType = '';
        wizardState.note = '';
        renderStep(1);
    } catch (err) {
        await showToastAlert({
            icon: 'error',
            title: 'ไม่สามารถบันทึกข้อมูลได้',
            text: err && err.message ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ'
        });
    } finally {
        if (nextBtn) {
            nextBtn.disabled = false;
            nextBtn.innerHTML = oldHtml;
        }
        if (prevBtn) prevBtn.disabled = false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateClockDisplay();
    syncServerClock();
    setInterval(updateClockDisplay, 1000);
    setInterval(syncServerClock, 5 * 60 * 1000);

    const container = findStepContainer();
    renderStep(1);

    const nextBtn = findNextButton(container);
    if (nextBtn) {
        nextBtn.type = 'button';
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleNextOrSubmit(container);
        });
    }
});