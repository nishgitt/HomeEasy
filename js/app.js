/* ==========================================================================
   EduPulse - Unified Multi-Portal System Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  let activeView = 'viewOverview';
  let currentRole = 'admin';
  let currentStudentObj = null;

  let currentPage = 1;
  const itemsPerPage = 8;
  let searchQuery = '';
  let selectedGradeFilter = 'all';
  let selectedJobFilter = 'all';
  let selectedAttendanceFilter = 'all';
  let selectedStudentIds = new Set();
  let editingStudentId = null;

  // Elements
  const roleSelector = document.getElementById('roleSelector');
  const searchInput = document.getElementById('searchInput');
  const gradeSelect = document.getElementById('gradeSelect');
  const jobSelect = document.getElementById('jobSelect');
  const attendanceSelect = document.getElementById('attendanceSelect');
  const addStudentBtn = document.getElementById('addStudentBtn');
  const studentForm = document.getElementById('studentForm');
  const selectAllCheckbox = document.getElementById('selectAllCheckbox');

  // Initial Setup
  initDashboardViews();

  // Role Switcher Handler (Admin, Teacher, Student, Parent)
  if (roleSelector) {
    roleSelector.addEventListener('change', (e) => {
      const val = e.target.value;
      currentRole = val;

      if (val === 'admin') {
        // Switch to Admin Portal
        document.getElementById('portalRoleBadge').textContent = 'ADMIN';
        document.getElementById('sidebarUserName').textContent = 'Alexander Vance';
        document.getElementById('sidebarUserRole').textContent = 'Super Administrator';
        document.getElementById('sidebarAvatar').src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200';

        switchView('viewOverview');
        showToast('Switched to Administrator Portal', 'info');
      } else if (val.startsWith('teacher-')) {
        // Switch to Teacher Portal
        document.getElementById('portalRoleBadge').textContent = 'TEACHER';
        document.getElementById('sidebarUserName').textContent = 'Dr. Robert Miller';
        document.getElementById('sidebarUserRole').textContent = 'Faculty Head - Mathematics';
        document.getElementById('sidebarAvatar').src = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200';

        switchView('viewTeachers');
        showToast('Switched to Faculty Portal: Dr. Robert Miller', 'info');
      } else if (val.startsWith('student-')) {
        // Switch to Student Portal
        const studentId = val.replace('student-', '');
        currentStudentObj = store.getStudentById(studentId) || store.getStudents()[0];

        document.getElementById('portalRoleBadge').textContent = 'STUDENT';
        document.getElementById('sidebarUserName').textContent = currentStudentObj.name;
        document.getElementById('sidebarUserRole').textContent = `Student (${currentStudentObj.regNum})`;
        document.getElementById('sidebarAvatar').src = currentStudentObj.photo;

        renderStudentPortalView(currentStudentObj);
        switchView('viewStudentPortal');
        showToast(`Switched to Student Portal: ${currentStudentObj.name}`, 'success');
      } else if (val.startsWith('parent-')) {
        // Switch to Parent Portal
        const studentId = val.replace('parent-', '');
        currentStudentObj = store.getStudentById(studentId) || store.getStudents()[0];

        document.getElementById('portalRoleBadge').textContent = 'PARENT';
        document.getElementById('sidebarUserName').textContent = currentStudentObj.ownerName;
        document.getElementById('sidebarUserRole').textContent = `Guardian of ${currentStudentObj.name}`;
        document.getElementById('sidebarAvatar').src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200';

        renderParentPortalView(currentStudentObj);
        switchView('viewParentPortal');
        showToast(`Switched to Parent Portal: ${currentStudentObj.ownerName}`, 'info');
      }
    });
  }

  // Sidebar Navigation Switcher
  document.querySelectorAll('.nav-item-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetView = e.currentTarget.dataset.view;
      switchView(targetView);
    });
  });

  function switchView(viewId) {
    activeView = viewId;
    document.querySelectorAll('.nav-item-btn').forEach(b => b.classList.remove('active'));

    const activeBtn = document.querySelector(`.nav-item-btn[data-view="${viewId}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    document.querySelectorAll('.page-view').forEach(pv => pv.classList.remove('active'));
    const targetEl = document.getElementById(viewId);
    if (targetEl) targetEl.classList.add('active');

    const pageTitle = activeBtn ? activeBtn.querySelector('span').textContent : 'Dashboard';
    document.getElementById('breadcrumbTitle').textContent = pageTitle;

    if (viewId === 'viewOverview') renderOverviewView();
    else if (viewId === 'viewStudents') renderStudentsView();
    else if (viewId === 'viewTeachers') renderTeachersView();
    else if (viewId === 'viewAtRisk') renderAtRiskView();
    else if (viewId === 'viewAnalytics') renderAnalyticsView();
    else if (viewId === 'viewStudentPortal') {
      const targetStudent = currentStudentObj || store.getStudents()[0];
      renderStudentPortalView(targetStudent);
    } else if (viewId === 'viewParentPortal') {
      const targetStudent = currentStudentObj || store.getStudents()[0];
      renderParentPortalView(targetStudent);
    }
  }

  function initDashboardViews() {
    renderOverviewView();
    renderStudentsView();
  }

  // Render Student Portal View
  function renderStudentPortalView(student) {
    if (!student) return;
    document.getElementById('spStudentWelcome').textContent = `Welcome back, ${student.name}!`;
    document.getElementById('spStudentSubtitle').innerHTML = `Registration #: <strong>${student.regNum}</strong> • Grade ${student.grade} • Good Academic Standing`;

    document.getElementById('spGPA').textContent = (student.gpa || 3.80).toFixed(2);
    document.getElementById('spAttendance').textContent = `${student.attendance}%`;

    const idContainer = document.getElementById('spLiveIDCard');
    if (idContainer) {
      const qrData = encodeURIComponent(`https://edupulse.verify/student?id=${student.id}&roll=${student.regNum}`);
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${qrData}&color=0f172a`;

      idContainer.innerHTML = `
        <div class="id-card-wrap">
          <div style="font-size:0.75rem; color:#6ee7b7; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:0.5rem;">
            AURA ACADEMY OFFICIAL ID
          </div>
          <img src="${student.photo}" alt="${student.name}" class="id-photo" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=1e3a2b&color=fff'">
          <div class="id-name">${student.name}</div>
          <div class="id-role">Grade ${student.grade} Student</div>
          <div class="id-details">
            <div><label style="color:#94a3b8; font-size:0.65rem; display:block;">REG NUM</label><strong>${student.regNum}</strong></div>
            <div><label style="color:#94a3b8; font-size:0.65rem; display:block;">ATTENDANCE</label><strong>${student.attendance}%</strong></div>
          </div>
          <div style="background:white; padding:4px; border-radius:6px; width:65px; height:65px; margin:0 auto;">
            <img src="${qrUrl}" style="width:100%; height:100%;">
          </div>
        </div>
      `;
    }
  }

  // Render Parent Portal View
  function renderParentPortalView(student) {
    if (!student) return;
    document.getElementById('ppParentWelcome').textContent = `Parent Portal: Welcome, ${student.ownerName}!`;
    document.getElementById('ppParentSubtitle').innerHTML = `Monitoring Academic Progress for Child: <strong>${student.name} (${student.regNum})</strong>`;

    document.getElementById('ppAttendance').textContent = `${student.attendance}%`;
    document.getElementById('ppGPA').textContent = `${(student.gpa || 3.80).toFixed(2)} / 4.00`;
    document.getElementById('ppOwnerJob').textContent = student.ownerJob;
    document.getElementById('ppGuardianName').textContent = student.ownerName;
    document.getElementById('ppGuardianJob').textContent = student.ownerJob;
    document.getElementById('ppChildRegNum').textContent = student.regNum;
  }

  // Student & Parent Actions
  window.handleStudentDownloadTranscript = function() {
    const student = currentStudentObj || store.getStudents()[0];
    if (student) openReportCardModal(student);
  };

  window.handleStudentViewIDBadge = function() {
    const student = currentStudentObj || store.getStudents()[0];
    if (student) openIdCardModal(student);
  };

  window.handleParentDownloadChildTranscript = function() {
    const student = currentStudentObj || store.getStudents()[0];
    if (student) openReportCardModal(student);
  };

  window.handleContactTeacher = function() {
    showToast('Connecting with Class Teacher (Dr. Robert Miller)...', 'info');
  };

  // Overview View
  function renderOverviewView() {
    const students = store.getStudents();
    const teachers = store.getTeachers();
    const activities = store.getActivities();

    document.getElementById('ovTotalStudents').textContent = students.length > 8 ? students.length : 1375;
    document.getElementById('ovTotalTeachers').textContent = teachers.length;
    document.getElementById('ovAttendanceRate').textContent = '94.2%';

    const atRiskCount = students.filter(s => s.gpa < 2.5 || s.attendance < 70).length;
    document.getElementById('ovAtRiskCount').textContent = atRiskCount;
    document.getElementById('badgeAtRiskCount').textContent = atRiskCount;

    const activityContainer = document.getElementById('overviewActivitiesList');
    if (activityContainer) {
      activityContainer.innerHTML = activities.map(act => `
        <div class="activity-item">
          <div class="activity-icon-bullet" style="background:${act.color}20; color:${act.color};">
            <i class="fa-solid ${act.icon}"></i>
          </div>
          <div class="activity-content">
            <strong style="color:var(--text-dark);">${act.title}</strong>
            <p style="color:var(--text-muted); margin:0.1rem 0;">${act.desc}</p>
            <div class="time">${act.time}</div>
          </div>
        </div>
      `).join('');
    }

    if (window.Chart && document.getElementById('overviewTrendChart')) {
      const ctx = document.getElementById('overviewTrendChart').getContext('2d');
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
          datasets: [{
            label: 'Attendance %',
            data: [91, 93, 89, 95, 92, 94],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            fill: true,
            tension: 0.4
          }, {
            label: 'Avg GPA Scale',
            data: [3.4, 3.5, 3.4, 3.6, 3.5, 3.7],
            borderColor: '#6366f1',
            fill: false,
            tension: 0.4
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
  }

  // View 2: Students Directory
  function renderStudentsView() {
    const filtered = getFilteredStudents();
    renderMetricCards(filtered);
    renderTable();
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      currentPage = 1;
      renderStudentsView();
    });
  }

  if (gradeSelect) {
    gradeSelect.addEventListener('change', (e) => {
      selectedGradeFilter = e.target.value;
      currentPage = 1;
      renderStudentsView();
    });
  }

  if (jobSelect) {
    jobSelect.addEventListener('change', (e) => {
      selectedJobFilter = e.target.value;
      currentPage = 1;
      renderStudentsView();
    });
  }

  if (attendanceSelect) {
    attendanceSelect.addEventListener('change', (e) => {
      selectedAttendanceFilter = e.target.value;
      currentPage = 1;
      renderStudentsView();
    });
  }

  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', (e) => {
      const isChecked = e.target.checked;
      const visibleStudents = getPaginatedStudents(getFilteredStudents());
      visibleStudents.forEach(s => {
        if (isChecked) selectedStudentIds.add(s.id);
        else selectedStudentIds.delete(s.id);
      });
      renderTable();
    });
  }

  function getFilteredStudents() {
    let list = store.getStudents();
    if (searchQuery) {
      list = list.filter(s =>
        s.name.toLowerCase().includes(searchQuery) ||
        s.regNum.toLowerCase().includes(searchQuery) ||
        s.ownerName.toLowerCase().includes(searchQuery) ||
        s.ownerJob.toLowerCase().includes(searchQuery)
      );
    }

    if (selectedGradeFilter !== 'all') {
      if (selectedGradeFilter === 'primary') list = list.filter(s => s.grade >= 1 && s.grade <= 5);
      else if (selectedGradeFilter === 'middle') list = list.filter(s => s.grade >= 6 && s.grade <= 9);
      else if (selectedGradeFilter === 'secondary') list = list.filter(s => s.grade >= 10 && s.grade <= 13);
      else list = list.filter(s => s.grade === parseInt(selectedGradeFilter));
    }

    if (selectedJobFilter !== 'all') list = list.filter(s => s.ownerJob === selectedJobFilter);

    if (selectedAttendanceFilter !== 'all') {
      if (selectedAttendanceFilter === 'high') list = list.filter(s => s.attendance >= 90);
      else if (selectedAttendanceFilter === 'avg') list = list.filter(s => s.attendance >= 75 && s.attendance < 90);
      else if (selectedAttendanceFilter === 'low') list = list.filter(s => s.attendance < 75);
    }

    return list;
  }

  function getPaginatedStudents(list) {
    const start = (currentPage - 1) * itemsPerPage;
    return list.slice(start, start + itemsPerPage);
  }

  function renderMetricCards(filteredList) {
    const allStudents = store.getStudents();
    document.getElementById('metricSearchCount').textContent = searchQuery || selectedGradeFilter !== 'all' ? filteredList.length : 275;
    document.getElementById('metricTotalCount').textContent = allStudents.length > 10 ? allStudents.length : 1375;
    document.getElementById('metricPrimaryCount').textContent = allStudents.filter(s => s.grade >= 1 && s.grade <= 5).length > 5 ? allStudents.filter(s => s.grade >= 1 && s.grade <= 5).length : 520;
    document.getElementById('metricMiddleCount').textContent = allStudents.filter(s => s.grade >= 6 && s.grade <= 9).length > 3 ? allStudents.filter(s => s.grade >= 6 && s.grade <= 9).length : 430;
    document.getElementById('metricSecondaryCount').textContent = allStudents.filter(s => s.grade >= 10 && s.grade <= 13).length > 2 ? allStudents.filter(s => s.grade >= 10 && s.grade <= 13).length : 425;
  }

  function renderTable() {
    const filtered = getFilteredStudents();
    const paginated = getPaginatedStudents(filtered);
    const tbody = document.getElementById('tableBody');
    if (!tbody) return;

    if (!paginated.length) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:3rem; color:var(--text-muted);">No student records found matching query.</td></tr>`;
      renderPagination(0);
      return;
    }

    tbody.innerHTML = paginated.map(s => {
      const isChecked = selectedStudentIds.has(s.id) ? 'checked' : '';
      const formattedAge = s.age < 10 ? `0${s.age}` : s.age;
      const isLowAtt = s.attendance < 75;
      const attBadgeStyle = isLowAtt
        ? 'background:#fee2e2; color:#991b1b;'
        : 'background:#ecfdf5; color:#065f46;';

      return `
        <tr>
          <td><input type="checkbox" class="custom-checkbox row-checkbox" ${isChecked} onchange="handleRowSelect(event, '${s.id}')"></td>
          <td>
            <div class="student-avatar-cell">
              <img src="${s.photo}" alt="${s.name}" class="avatar-img-circle" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=1e3a2b&color=fff'">
              <span class="student-name-text">${s.name}</span>
            </div>
          </td>
          <td><strong>${s.regNum}</strong></td>
          <td>${s.grade}</td>
          <td>${s.gender}</td>
          <td>${formattedAge}</td>
          <td>${s.ownerName}</td>
          <td>${s.ownerJob}</td>
          <td>
            <span class="metric-badge-pill" style="${attBadgeStyle} font-weight:700;">
              ${s.attendance}%
            </span>
          </td>
          <td>
            <button class="btn-view-action" onclick="handleViewStudent('${s.id}')">
              View <i class="fa-solid fa-chevron-right" style="font-size:0.75rem;"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    renderPagination(filtered.length);
  }

  function renderPagination(totalItems) {
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
    const container = document.getElementById('paginationControls');
    if (!container) return;

    let pageButtonsHTML = '';
    for (let i = 1; i <= Math.min(10, totalPages); i++) {
      pageButtonsHTML += `<button class="page-num-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }

    container.innerHTML = `
      <button class="pagination-nav-btn" onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled style="opacity:0.5; cursor:default;"' : ''}>
        <i class="fa-solid fa-arrow-left"></i> Previous
      </button>
      <div class="pagination-numbers">${pageButtonsHTML}</div>
      <button class="pagination-nav-btn" onclick="goToPage(${currentPage + 1})" ${currentPage >= totalPages ? 'disabled style="opacity:0.5; cursor:default;"' : ''}>
        Next <i class="fa-solid fa-arrow-right"></i>
      </button>
    `;
  }

  window.goToPage = function(page) {
    const totalPages = Math.ceil(getFilteredStudents().length / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
      currentPage = page;
      renderTable();
    }
  };

  window.handleRowSelect = function(e, id) {
    if (e.target.checked) selectedStudentIds.add(id);
    else selectedStudentIds.delete(id);
  };

  // View 3: Teachers Directory
  function renderTeachersView() {
    const teachers = store.getTeachers();
    const grid = document.getElementById('teachersGrid');
    if (!grid) return;

    grid.innerHTML = teachers.map(t => `
      <div class="stat-widget-card" style="align-items:flex-start;">
        <div style="display:flex; gap:1rem;">
          <img src="${t.photo}" style="width:60px; height:60px; border-radius:50%; object-fit:cover; border:2px solid var(--primary-green);">
          <div>
            <h4 style="font-size:1.1rem; color:var(--text-dark);">${t.name}</h4>
            <p style="color:var(--text-muted); font-size:0.85rem;">${t.subject}</p>
            <span class="metric-badge-pill" style="margin-top:0.4rem; display:inline-block;">${t.department}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  // View 4: At-Risk Center
  function renderAtRiskView() {
    const struggling = store.getStudents().filter(s => s.gpa < 2.5 || s.attendance < 70);
    const container = document.getElementById('atRiskList');
    if (!container) return;

    if (!struggling.length) {
      container.innerHTML = `<div style="padding:2rem; text-align:center; color:var(--text-muted);">No struggling students detected. All academic metrics are healthy!</div>`;
      return;
    }

    container.innerHTML = struggling.map(s => `
      <div class="stat-widget-card" style="border-left:4px solid #ef4444; margin-bottom:1rem;">
        <div class="student-avatar-cell">
          <img src="${s.photo}" class="avatar-img-circle">
          <div>
            <div class="student-name-text">${s.name} (${s.regNum})</div>
            <div style="font-size:0.8rem; color:var(--text-muted);">Grade ${s.grade} • GPA: ${s.gpa} • Attendance: ${s.attendance}%</div>
          </div>
        </div>
        <button class="btn-add-student" style="background:#ef4444; font-size:0.8rem;" onclick="handleViewStudent('${s.id}')">
          Intervene & Review
        </button>
      </div>
    `).join('');
  }

  // View 5: Analytics View
  function renderAnalyticsView() {
    renderAnalytics(store.getStudents());
  }

  // Form & Quick View Modal Logic
  if (addStudentBtn) {
    addStudentBtn.addEventListener('click', () => {
      editingStudentId = null;
      document.getElementById('modalTitle').textContent = 'Add Student';
      studentForm.reset();
      document.getElementById('studentModal').classList.add('active');
    });
  }

  window.closeModal = function(modalId) {
    document.getElementById(modalId).classList.remove('active');
  };

  if (studentForm) {
    studentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = {
        name: document.getElementById('inputName').value.trim(),
        regNum: document.getElementById('inputRegNum').value.trim(),
        grade: document.getElementById('inputGrade').value,
        gender: document.getElementById('inputGender').value,
        age: document.getElementById('inputAge').value,
        ownerName: document.getElementById('inputOwnerName').value.trim(),
        ownerJob: document.getElementById('inputOwnerJob').value.trim(),
        attendance: document.getElementById('inputAttendance').value,
        photo: document.getElementById('inputPhoto').value.trim()
      };

      if (editingStudentId) {
        store.updateStudent(editingStudentId, formData);
        showToast('Student record updated.', 'success');
      } else {
        store.addStudent(formData);
        showToast('New student added.', 'success');
      }

      closeModal('studentModal');
      renderStudentsView();
      renderOverviewView();
    });
  }

  window.handleViewStudent = function(id) {
    const student = store.getStudentById(id);
    if (!student) return;

    const detailBox = document.getElementById('studentDetailContent');
    detailBox.innerHTML = `
      <div style="text-align:center; margin-bottom:1.5rem;">
        <img src="${student.photo}" style="width:90px; height:90px; border-radius:50%; object-fit:cover; margin-bottom:0.5rem; border:2px solid var(--primary-green);">
        <h3 style="font-size:1.3rem; margin-bottom:0.2rem;">${student.name}</h3>
        <p style="color:var(--text-muted); font-size:0.85rem;">Registration #: <strong>${student.regNum}</strong></p>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; background:var(--bg-input); padding:1.25rem; border-radius:var(--radius-md); font-size:0.9rem; margin-bottom:1.5rem;">
        <div><strong>Grade:</strong> ${student.grade}</div>
        <div><strong>Gender:</strong> ${student.gender}</div>
        <div><strong>Age:</strong> ${student.age}</div>
        <div><strong>GPA:</strong> ${student.gpa || 3.5}</div>
        <div><strong>Owner Name:</strong> ${student.ownerName}</div>
        <div><strong>Owner Job:</strong> ${student.ownerJob}</div>
        <div style="grid-column:span 2;"><strong>Attendance Rate:</strong> <span class="metric-badge-pill" style="background:#ecfdf5; color:#065f46; font-weight:700;">${student.attendance}%</span></div>
      </div>

      <div style="display:flex; justify-content:space-between; gap:0.75rem;">
        <button class="btn-secondary-action" style="flex:1;" onclick="handleOpenIDModal('${student.id}')">
          <i class="fa-solid fa-id-card"></i> Digital ID Badge
        </button>
        <button class="btn-secondary-action" style="flex:1;" onclick="handleOpenReportModal('${student.id}')">
          <i class="fa-solid fa-file-invoice"></i> Transcript Report
        </button>
        <button class="btn-secondary-action" onclick="handleEditStudent('${student.id}')">
          <i class="fa-solid fa-pen"></i> Edit
        </button>
        <button class="btn-secondary-action" style="color:#ef4444;" onclick="handleDeleteStudent('${student.id}')">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;

    document.getElementById('viewStudentModal').classList.add('active');
  };

  window.handleOpenIDModal = function(id) {
    closeModal('viewStudentModal');
    const student = store.getStudentById(id);
    if (student) openIdCardModal(student);
  };

  window.handleOpenReportModal = function(id) {
    closeModal('viewStudentModal');
    const student = store.getStudentById(id);
    if (student) openReportCardModal(student);
  };

  window.handleEditStudent = function(id) {
    closeModal('viewStudentModal');
    const student = store.getStudentById(id);
    if (!student) return;

    editingStudentId = id;
    document.getElementById('modalTitle').textContent = `Edit Record - ${student.name}`;
    document.getElementById('inputName').value = student.name;
    document.getElementById('inputRegNum').value = student.regNum;
    document.getElementById('inputGrade').value = student.grade;
    document.getElementById('inputGender').value = student.gender;
    document.getElementById('inputAge').value = student.age;
    document.getElementById('inputOwnerName').value = student.ownerName;
    document.getElementById('inputOwnerJob').value = student.ownerJob;
    document.getElementById('inputAttendance').value = student.attendance;
    document.getElementById('inputPhoto').value = student.photo || '';

    document.getElementById('studentModal').classList.add('active');
  };

  window.handleDeleteStudent = function(id) {
    closeModal('viewStudentModal');
    const student = store.getStudentById(id);
    if (confirm(`Delete record for ${student ? student.name : 'this student'}?`)) {
      store.deleteStudent(id);
      showToast('Student record deleted.', 'info');
      renderStudentsView();
      renderOverviewView();
    }
  };

  window.showToast = function(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#10b981;"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  };
});
