/* ==========================================================================
   EduPulse - Digital Student ID Card Generator Module
   ========================================================================== */

function openIdCardModal(student) {
  const container = document.getElementById('idCardContainer');
  if (!container) return;

  const qrData = encodeURIComponent(`https://edupulse.verify/student?id=${student.id}&roll=${student.rollNo}`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}&color=0f172a`;

  container.innerHTML = `
    <div class="id-card-wrap printable-area">
      <div class="id-card-header">
        <h4><i class="fa-solid fa-graduation-cap"></i> AURA UNIVERSITY</h4>
        <p>OFFICIAL STUDENT ID CARD</p>
      </div>

      <img src="${student.photo}" alt="${student.name}" class="id-photo" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=6366f1&color=fff'">

      <div class="id-name">${student.name}</div>
      <div class="id-role">${student.department}</div>

      <div class="id-details">
        <div class="id-detail-item">
          <label>Student ID</label>
          <span>${student.id}</span>
        </div>
        <div class="id-detail-item">
          <label>Roll Number</label>
          <span>${student.rollNo}</span>
        </div>
        <div class="id-detail-item">
          <label>Joined</label>
          <span>${student.joinedDate}</span>
        </div>
        <div class="id-detail-item">
          <label>Status</label>
          <span>${student.status}</span>
        </div>
      </div>

      <div class="id-qr-box">
        <img src="${qrUrl}" alt="ID QR Code" style="width:100%; height:100%;">
      </div>
      <div style="font-size:0.65rem; color:var(--text-dim); margin-top:0.5rem; letter-spacing:0.05em;">
        SCAN TO VERIFY ACADEMIC CREDENTIALS
      </div>
    </div>
  `;

  document.getElementById('idCardModal').classList.add('active');
}

function printIdCard() {
  window.print();
}
