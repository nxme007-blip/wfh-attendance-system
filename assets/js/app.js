// นำลิงก์ Web App URL จาก Google Apps Script มาใส่ตรงนี้
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw5d-ueU4VKS2vdGv_ynf25F7lQoxP1QbFOXy7cFivYlQEDrAmywiw_jAc9PMphb10T/exec';

const DEPARTMENTS = [
    "กลุ่มบริหารทั่วไป",
    "กลุ่มพัฒนาองค์กร",
    "กลุ่มยุทธศาสตร์และแผนงาน",
    "กลุ่มพัฒนานวัตกรรมและวิจัย",
    "กลุ่มสื่อสารความเสี่ยงโรคและภัยสุขภาพ",
    "กลุ่มห้องปฏิบัติการทางการแพทย์ด้านควบคุมโรค",
    "กลุ่มระบาดวิทยาและตอบโต้ภาวะฉุกเฉินทางสาธารณสุข",
    "กลุ่มโรคติดต่อ",
    "กลุ่มโรคติดต่อเรื้อรัง",
    "กลุ่มโรคไม่ติดต่อ",
    "กลุ่มโรคติดต่อนำโดยแมลง",
    "ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.1 กำแพงเพชร",
    "ศูนย์ควบคุมโรคติดต่อนำโดยแมลงที่ 3.2 นครสวรรค์"
];

let isSubmitting = false;

document.addEventListener('DOMContentLoaded', () => {
    renderDepartments();
    setBuddhistYear();
    updateClock();
    setInterval(updateClock, 1000);

    setupCardSelection('.dept-card', 'departmentInput');
    setupCardSelection('.work-type-card', 'workTypeInput');
    setupCardSelection('.duty-type-card', 'dutyTypeInput');

    document.getElementById('wfhForm').addEventListener('submit', handleFormSubmit);
});

function renderDepartments() {
    const container = document.getElementById('departmentList');
    container.innerHTML = DEPARTMENTS.map((dept, idx) => `
        <div class="col-md-6">
            <div class="select-card dept-card" data-value="${escapeHtml(dept)}">
                <div class="icon-box"><i class="bi bi-building"></i></div>
                <div class="fw-semibold text-dark small">${idx + 1}. ${escapeHtml(dept)}</div>
                <div class="check-indicator"><i class="bi bi-check-circle-fill"></i></div>
            </div>
        </div>
    `).join('');
}

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

function setBuddhistYear() {
    const now = new Date();
    const thaiYear = Number(now.toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric' })) + 543;
    const el = document.getElementById('footerYear');
    if (el) el.textContent = thaiYear;
}

function updateClock() {
    const now = new Date();
    const thaiDate = now.toLocaleDateString('th-TH', {
        timeZone: 'Asia/Bangkok',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const thaiTime = now.toLocaleTimeString('th-TH', {
        timeZone: 'Asia/Bangkok',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    const clockEl = document.getElementById('liveClock');
    if (clockEl) clockEl.textContent = `${thaiDate} เวลา ${thaiTime} น.`;

    const sumDateEl = document.getElementById('sumRecordDate');
    const sumTimeEl = document.getElementById('sumRecordTime');
    if (sumDateEl && sumTimeEl) {
        sumDateEl.textContent = thaiDate;
        sumTimeEl.textContent = `${thaiTime} น.`;
    }
}

function setupCardSelection(cardSelector, hiddenInputId) {
    const cards = document.querySelectorAll(cardSelector);
    const hiddenInput = document.getElementById(hiddenInputId);

    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            hiddenInput.value = card.getAttribute('data-value');
        });
    });
}

function nextStep(currentStep) {
    if (currentStep === 1) {
        const dept = document.getElementById('departmentInput').value.trim();
        if (!dept) return showWarning('กรุณาเลือกกลุ่มงานที่ท่านสังกัดก่อนดำเนินการต่อ');
        document.getElementById('displayDepartment').value = dept;
    }
    if (currentStep === 2) {
        const fullname = document.getElementById('fullnameInput').value.trim();
        if (!fullname || fullname.length < 4) {
            document.getElementById('fullnameInput').focus();
            return showWarning('กรุณากรอกชื่อ-สกุลให้ครบถ้วน');
        }
    }
    if (currentStep === 3) {
        const workType = document.getElementById('workTypeInput').value.trim();
        if (!workType) return showWarning('โปรดเลือกประเภทการปฏิบัติงานก่อนดำเนินการต่อ');
    }
    if (currentStep === 4) {
        const dutyType = document.getElementById('dutyTypeInput').value.trim();
        if (!dutyType) return showWarning('โปรดเลือกประเภทการปฏิบัติราชการก่อนดำเนินการต่อ');
        populateSummary();
    }
    showStep(currentStep + 1);
}

function prevStep(currentStep) {
    showStep(currentStep - 1);
}

function showStep(stepNumber) {
    document.querySelectorAll('.step-section').forEach(sec => sec.classList.add('d-none'));
    const target = document.getElementById(`step${stepNumber}`);
    if (target) target.classList.remove('d-none');

    document.querySelectorAll('.stepper-item').forEach(item => {
        const step = parseInt(item.getAttribute('data-step'), 10);
        item.classList.remove('active', 'completed');
        if (step < stepNumber) item.classList.add('completed');
        else if (step === stepNumber) item.classList.add('active');
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function populateSummary() {
    document.getElementById('sumDepartment').textContent = document.getElementById('departmentInput').value;
    document.getElementById('sumFullname').textContent = document.getElementById('fullnameInput').value.trim();
    document.getElementById('sumWorkType').textContent = document.getElementById('workTypeInput').value;
    document.getElementById('sumDutyType').textContent = document.getElementById('dutyTypeInput').value;
    updateClock();
}

function showWarning(message) {
    Swal.fire({
        icon: 'warning',
        title: 'แจ้งเตือน',
        text: message,
        confirmButtonText: 'ตกลง',
        confirmButtonColor: '#0f294a'
    });
}

async function handleFormSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    const department = document.getElementById('departmentInput').value.trim();
    const fullname = document.getElementById('fullnameInput').value.trim();
    const workType = document.getElementById('workTypeInput').value.trim();
    const dutyType = document.getElementById('dutyTypeInput').value.trim();

    if (!department || !fullname || !workType || !dutyType) {
        return showWarning('ข้อมูลไม่ครบถ้วน กรุณาตรวจสอบข้อมูลอีกครั้ง');
    }

    if (!GAS_WEB_APP_URL || GAS_WEB_APP_URL.includes('ใส่_DEPLOYMENT_ID')) {
        return showWarning('ยังไม่ได้ตั้งค่าลิงก์ GAS_WEB_APP_URL ในไฟล์ assets/js/app.js');
    }

    isSubmitting = true;
    const btnSubmit = document.getElementById('btnSubmitForm');
    const btnBack = document.getElementById('btnBackStep5');
    const originalHtml = btnSubmit.innerHTML;

    btnSubmit.disabled = true;
    btnBack.disabled = true;
    btnSubmit.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>กำลังบันทึกข้อมูล...';

    try {
        const params = new URLSearchParams();
        params.append('department', department);
        params.append('fullname', fullname);
        params.append('work_type', workType);
        params.append('duty_type', dutyType);

        const response = await fetch(GAS_WEB_APP_URL, {
            method: 'POST',
            body: params
        });

        const result = await response.json();

        if (result.status === 'success') {
            Swal.fire({
                icon: 'success',
                title: 'บันทึกข้อมูลการปฏิบัติงานเรียบร้อยแล้ว',
                html: `
                    <div class="text-start bg-light p-3 rounded border small mt-2">
                        <div><strong>ชื่อ-สกุล:</strong> ${escapeHtml(fullname)}</div>
                        <div><strong>กลุ่มงาน:</strong> ${escapeHtml(department)}</div>
                        <div><strong>วันที่บันทึก:</strong> ${escapeHtml(result.data.record_date_th)}</div>
                        <div><strong>เวลาที่บันทึก:</strong> ${escapeHtml(result.data.record_time)} น.</div>
                    </div>
                `,
                confirmButtonText: 'กลับไปหน้าแรกเพื่อเริ่มรายการใหม่',
                confirmButtonColor: '#0f294a',
                allowOutsideClick: false,
                allowEscapeKey: false
            }).then(res => {
                if (res.isConfirmed) resetSystem();
            });
        } else {
            throw new Error(result.message || 'ไม่สามารถบันทึกข้อมูลได้');
        }
    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'เกิดข้อผิดพลาด',
            text: error.message,
            confirmButtonText: 'ตกลง',
            confirmButtonColor: '#dc2626'
        });
        isSubmitting = false;
        btnSubmit.disabled = false;
        btnBack.disabled = false;
        btnSubmit.innerHTML = originalHtml;
    }
}

function resetSystem() {
    document.getElementById('wfhForm').reset();
    document.getElementById('departmentInput').value = '';
    document.getElementById('workTypeInput').value = '';
    document.getElementById('dutyTypeInput').value = '';
    document.querySelectorAll('.select-card').forEach(c => c.classList.remove('selected'));

    isSubmitting = false;
    const btnSubmit = document.getElementById('btnSubmitForm');
    const btnBack = document.getElementById('btnBackStep5');
    btnSubmit.disabled = false;
    btnBack.disabled = false;
    btnSubmit.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i> ยืนยันและส่งข้อมูล';

    showStep(1);
}