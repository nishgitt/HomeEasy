/* ==========================================================================
   EduPulse - Automated Student Report Card & Transcript Module
   ========================================================================== */

function openReportCardModal(student) {
  const container = document.getElementById('reportCardContainer');
  if (!container) return;

  const courses = student.courses || [];
  let totalCredits = 0;
  let totalPoints = 0;

  const getGradePoint = (grade) => {
    switch (grade) {
      case 'A+': case 'A': return 4.0;
      case 'A-': return 3.7;
      case 'B+': return 3.3;
      case 'B': return 3.0;
      case 'B-': return 2.7;
      case 'C+': return 2.3;
      case 'C': return 2.0;
      case 'C-': return 1.7;
      case 'D+': return 1.3;
      case 'D': return 1.0;
      default: return 0.0;
    }
  };

  const courseRows = courses.map(c => {
    const pts = getGradePoint(c.grade) * c.credits;
    totalCredits += c.credits;
    totalPoints += pts;
    return `
      <tr>
        <td style="font-weight:600;">${c.code}</td>
        <td>${c.name}</td>
        <td>${c.credits}</td>
        <td><span class="badge ${c.score >= 70 ? 'badge-active' : 'badge-probation'}">${c.grade} (${c.score}%)</span></td>
        <td>${pts.toFixed(1)}</td>
      </tr>
    `;
  }).join('');

  const calculatedGPA = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : student.gpa;
  const isHonorRoll = calculatedGPA >= 3.5;

  container.innerHTML = `
    <div class="printable-area" style="padding:1.5rem; background:var(--bg-secondary); border-radius:var(--radius-lg);">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid var(--border-color); padding-bottom:1rem; margin-bottom:1.5rem;">
        <div>
          <h2 style="color:var(--accent-primary); font-size:1.5rem;"><i class="fa-solid fa-file-certificate"></i> OFFICIAL ACADEMIC TRANSCRIPT</h2>
          <p style="color:var(--text-muted); font-size:0.85rem;">AURA UNIVERSITY ACADEMIC RECORDS</p>
        </div>
        <div style="text-align:right;">
          <span class="badge ${isHonorRoll ? 'badge-active' : 'badge-leave'}" style="font-size:0.85rem; padding:0.4rem 1rem;">
            ${isHonorRoll ? '🏆 DEAN\'S HONOR ROLL' : 'STANDARD STANDING'}
          </span>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:1.5rem; margin-bottom:1.5rem; background:var(--bg-input); padding:1rem; border-radius:var(--radius-md);">
        <div>
          <div style="font-size:0.75rem; color:var(--text-muted);">STUDENT NAME</div>
          <div style="font-size:1.1rem; font-weight:700;">${student.name}</div>
          <div style="font-size:0.8rem; color:var(--text-dim);">${student.email}</div>
        </div>
        <div>
          <div style="font-size:0.75rem; color:var(--text-muted);">DEPARTMENT & ROLL NO</div>
          <div style="font-size:1.1rem; font-weight:700;">${student.department}</div>
          <div style="font-size:0.8rem; color:var(--text-dim);">Roll #: ${student.rollNo}</div>
        </div>
      </div>

      <table class="student-table" style="margin-bottom:1.5rem;">
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Course Title</th>
            <th>Credits</th>
            <th>Grade</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          ${courseRows}
        </tbody>
      </table>

      <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-input); padding:1rem 1.5rem; border-radius:var(--radius-md);">
        <div>
          <span style="font-size:0.85rem; color:var(--text-muted);">Total Earned Credits: <strong>${totalCredits}</strong></span>
        </div>
        <div style="text-align:right;">
          <span style="font-size:0.85rem; color:var(--text-muted);">Cumulative GPA: </span>
          <span style="font-size:1.6rem; font-weight:800; color:var(--accent-secondary); margin-left:0.5rem;">${calculatedGPA} / 4.00</span>
        </div>
      </div>
    </div>
  `;

  document.getElementById('reportCardModal').classList.add('active');
}

function printReportCard() {
  window.print();
}
