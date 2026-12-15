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

// อ้างอิงเวลาเซิร์ฟเวอร์ผ่านส่วนต่าง (serverTime - clientTime) เพื่อกันเครื่องผู้ใช้วันที่/เวลาเพี้ยน
let serverClockOffsetMs = 0;

function getServerNowDate() {
    return new Date(Date.now() + serverClockOffsetMs);
}

function formatThaiDate(dateObj = getServerNowDate()) {
    return new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(dateObj);
}

function formatThaiTime(dateObj = getServerNowDate()) {
    return new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).format(dateObj) + ' น.';
}

function updateLiveClockDisplay() {
    const now = getServerNowDate();
    const dateStr = formatThaiDate(now);
    const timeStr = formatThaiTime(now);

    const dateEl = document.getElementById('currentDateDisplay') || document.getElementById('liveDateText');
    const timeEl = document.getElementById('currentTimeDisplay') || document.getElementById('liveTimeText');
    const combinedEl = document.getElementById('currentDateTimeDisplay') || document.getElementById('liveDateTime');

    if (dateEl) dateEl.textContent = dateStr;
    if (timeEl) timeEl.textContent = timeStr;
    if (combinedEl) combinedEl.textContent = `${dateStr} เวลา ${timeStr}`;

    const hiddenDateInput = document.getElementById('recordDate') || document.getElementById('record_date');
    const hiddenTimeInput = document.getElementById('recordTime') || document.getElementById('record_time');
    if (hiddenDateInput && !hiddenDateInput.value) hiddenDateInput.value = dateStr;
    if (hiddenTimeInput) hiddenTimeInput.value = timeStr;
}

async function syncServerTimeFromEndpoint() {
    try {
        const res = await fetch(`${GAS_WEB_APP_URL}?action=ping&t=${Date.now()}`, { cache: 'no-store' });
        const headerDate = res.headers.get('Date');
        if (headerDate) {
            const parsedServerMs = Date.parse(headerDate);
            if (!Number.isNaN(parsedServerMs)) {
                serverClockOffsetMs = parsedServerMs - Date.now();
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
        } catch (_) {
            // ไม่ใช่ JSON ก็ใช้ HTTP Date header ได้เลย
        }
    } catch (_) {
        // หากดึงเวลาเซิร์ฟเวอร์ไม่สำเร็จ ให้คงค่า offset เดิมไว้ไม่ขัดจังหวะการใช้งาน
    } finally {
        updateLiveClockDisplay();
    }
}

function getDepartmentSelectEl() {
    return document.getElementById('department') ||
        document.getElementById('deptSelect') ||
        document.getElementById('groupName') ||
        document.querySelector('select[name="department"]');
}

function getFullnameInputEl() {
    return document.getElementById('fullname') ||
        document.getElementById('staffName') ||
        document.getElementById('employeeName') ||
        document.querySelector('input[name="fullname"], select[name="fullname"]');
}

function populateDepartmentDropdown() {
    const deptSelect = getDepartmentSelectEl();
    if (!deptSelect || deptSelect.tagName !== 'SELECT') return;

    const currentValue = deptSelect.value;
    deptSelect.innerHTML = '<option value="">-- เลือกกลุ่มงาน (13 กลุ่มงาน) --</option>';

    TARGET_DEPARTMENTS.forEach(dept => {
        const opt = document.createElement('option');
        opt.value = dept;
        opt.textContent = dept;
        if (dept === currentValue) opt.selected = true;
        deptSelect.appendChild(opt);
    });
}

function populateStaffForDepartment(deptName) {
    const nameEl = getFullnameInputEl();
    if (!nameEl) return;

    const members = DEPARTMENT_STAFF_DIRECTORY[deptName] || [];

    // สร้าง datalist ช่วยแนะนำรายชื่อหากช่องเป็น input
    let listId = 'staffNameSuggestions';
    let datalist = document.getElementById(listId);
    if (!datalist && nameEl.tagName === 'INPUT') {
        datalist = document.createElement('datalist');
        datalist.id = listId;
        nameEl.setAttribute('list', listId);
        nameEl.parentNode.appendChild(datalist);
    }

    if (datalist) {
        datalist.innerHTML = members.map(m => `<option value="${m.replace(/"/g, '&quot;')}"></option>`).join('');
    }

    if (nameEl.tagName === 'SELECT') {
        nameEl.innerHTML = '<option value="">-- เลือกชื่อ-สกุลบุคลากร --</option>';
        members.forEach(person => {
            const opt = document.createElement('option');
            opt.value = person;
            opt.textContent = person;
            nameEl.appendChild(opt);
        });
    }
}

function getFieldValue(idsOrNames) {
    for (const key of idsOrNames) {
        const el = document.getElementById(key) || document.querySelector(`[name="${key}"]`);
        if (el && typeof el.value === 'string') {
            const trimmed = el.value.trim();
            if (trimmed) return trimmed;
        }
    }
    return '';
}

function collectFormPayload() {
    const now = getServerNowDate();
    const department = getFieldValue(['department', 'deptSelect', 'groupName', 'dept']);
    const fullname = getFieldValue(['fullname', 'staffName', 'employeeName', 'name']);
    const workType = getFieldValue(['workType', 'work_type', 'operationType', 'locationType']);
    const dutyType = getFieldValue(['dutyType', 'duty_type', 'taskType', 'workDetail']);
    const note = getFieldValue(['note', 'remark', 'reason', 'detail']);

    return {
        action: 'saveRecord',
        department: department,
        fullname: fullname,
        work_type: workType,
        duty_type: dutyType,
        note: note,
        record_date: formatThaiDate(now),
        record_time: formatThaiTime(now),
        client_timestamp: now.toISOString()
    };
}

function showAlert(options) {
    if (typeof Swal !== 'undefined') {
        return Swal.fire(Object.assign({
            confirmButtonText: 'ตกลง',
            confirmButtonColor: '#0f294a'
        }, options));
    }
    alert(options.title || options.text || 'แจ้งเตือน');
    return Promise.resolve();
}

async function submitAttendanceForm(event) {
    if (event) event.preventDefault();

    await syncServerTimeFromEndpoint();
    const payload = collectFormPayload();

    if (!payload.department) {
        await showAlert({
            icon: 'warning',
            title: 'กรุณาเลือกกลุ่มงาน',
            text: 'โปรดเลือกกลุ่มงานก่อนบันทึกข้อมูลครับ'
        });
        return;
    }

    if (!payload.fullname) {
        await showAlert({
            icon: 'warning',
            title: 'กรุณาระบุชื่อ-สกุล',
            text: 'โปรดเลือกหรือกรอกชื่อ-สกุลบุคลากรครับ'
        });
        return;
    }

    const submitBtn = document.getElementById('btnSubmit') ||
        document.getElementById('submitBtn') ||
        document.querySelector('button[type="submit"]');

    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>กำลังบันทึกข้อมูล...';
    }

    try {
        // ใช้ text/plain เพื่อเลี่ยง CORS Preflight (OPTIONS) ที่ Google Apps Script ไม่รองรับ
        const response = await fetch(GAS_WEB_APP_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(payload),
            redirect: 'follow'
        });

        let resultData = null;
        try {
            resultData = await response.json();
        } catch (_) {
            resultData = { status: response.ok ? 'success' : 'error' };
        }

        if (resultData && resultData.status === 'error') {
            throw new Error(resultData.message || 'เซิร์ฟเวอร์ปฏิเสธการบันทึกข้อมูล');
        }

        const savedDate = (resultData && resultData.record_date) || payload.record_date;
        const savedTime = (resultData && resultData.record_time) || payload.record_time;

        await showAlert({
            icon: 'success',
            title: 'บันทึกข้อมูลสำเร็จ',
            html: `
                <div class="text-start small mt-2">
                    <div><strong>กลุ่มงาน:</strong> ${payload.department}</div>
                    <div><strong>ชื่อ-สกุล:</strong> ${payload.fullname}</div>
                    <div><strong>วันที่บันทึก:</strong> ${savedDate}</div>
                    <div><strong>เวลาที่บันทึก:</strong> ${savedTime}</div>
                </div>
            `
        });

        const formEl = document.getElementById('attendanceForm') ||
            document.getElementById('wfhForm') ||
            document.querySelector('form');
        if (formEl) {
            formEl.reset();
            populateDepartmentDropdown();
            updateLiveClockDisplay();
        }
    } catch (err) {
        await showAlert({
            icon: 'error',
            title: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล',
            text: err && err.message ? err.message : 'Failed to fetch'
        });
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    populateDepartmentDropdown();
    updateLiveClockDisplay();
    syncServerTimeFromEndpoint();

    setInterval(updateLiveClockDisplay, 1000);
    setInterval(syncServerTimeFromEndpoint, 5 * 60 * 1000);

    const deptSelect = getDepartmentSelectEl();
    if (deptSelect) {
        deptSelect.addEventListener('change', (e) => {
            populateStaffForDepartment(e.target.value);
        });
        if (deptSelect.value) {
            populateStaffForDepartment(deptSelect.value);
        }
    }

    const formEl = document.getElementById('attendanceForm') ||
        document.getElementById('wfhForm') ||
        document.querySelector('form');

    if (formEl) {
        formEl.addEventListener('submit', submitAttendanceForm);
    } else {
        const submitBtn = document.getElementById('btnSubmit') || document.getElementById('submitBtn');
        if (submitBtn) {
            submitBtn.addEventListener('click', submitAttendanceForm);
        }
    }
});