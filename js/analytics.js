/* ==========================================================================
   EduPulse - Analytics & Visual Insights Module (Chart.js Integration)
   ========================================================================== */

let gradeChartInstance = null;
let deptChartInstance = null;
let performanceChartInstance = null;

function renderAnalytics(students) {
  if (!window.Chart) {
    console.warn('Chart.js library not loaded');
    return;
  }

  renderGradeDistributionChart(students);
  renderDepartmentChart(students);
  renderPerformanceMatrixChart(students);
}

function renderGradeDistributionChart(students) {
  const ctx = document.getElementById('gradeDistributionChart');
  if (!ctx) return;

  const gpaRanges = {
    'Below 2.5 (At Risk)': 0,
    '2.5 - 3.0 (Average)': 0,
    '3.0 - 3.5 (Good)': 0,
    '3.5 - 4.0 (Excellence)': 0
  };

  students.forEach(s => {
    const gpa = parseFloat(s.gpa);
    if (gpa < 2.5) gpaRanges['Below 2.5 (At Risk)']++;
    else if (gpa < 3.0) gpaRanges['2.5 - 3.0 (Average)']++;
    else if (gpa < 3.5) gpaRanges['3.0 - 3.5 (Good)']++;
    else gpaRanges['3.5 - 4.0 (Excellence)']++;
  });

  if (gradeChartInstance) gradeChartInstance.destroy();

  gradeChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(gpaRanges),
      datasets: [{
        label: 'Number of Students',
        data: Object.values(gpaRanges),
        backgroundColor: [
          'rgba(239, 68, 68, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          'rgba(99, 102, 241, 0.7)',
          'rgba(16, 185, 129, 0.7)'
        ],
        borderColor: [
          '#ef4444',
          '#f59e0b',
          '#6366f1',
          '#10b981'
        ],
        borderWidth: 1,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#121824',
          titleColor: '#f8fafc',
          bodyColor: '#94a3b8',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { precision: 0, color: '#94a3b8' },
          grid: { color: 'rgba(255,255,255,0.05)' }
        },
        x: {
          ticks: { color: '#94a3b8' },
          grid: { display: false }
        }
      }
    }
  });
}

function renderDepartmentChart(students) {
  const ctx = document.getElementById('departmentChart');
  if (!ctx) return;

  const deptCounts = {};
  students.forEach(s => {
    deptCounts[s.department] = (deptCounts[s.department] || 0) + 1;
  });

  if (deptChartInstance) deptChartInstance.destroy();

  deptChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(deptCounts),
      datasets: [{
        data: Object.values(deptCounts),
        backgroundColor: [
          '#6366f1',
          '#8b5cf6',
          '#06b6d4',
          '#10b981',
          '#f59e0b',
          '#ec4899',
          '#3b82f6'
        ],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: { color: '#f8fafc', font: { family: 'Inter', size: 12 } }
        }
      },
      cutout: '70%'
    }
  });
}

function renderPerformanceMatrixChart(students) {
  const ctx = document.getElementById('performanceChart');
  if (!ctx) return;

  const scatterData = students.map(s => ({
    x: parseFloat(s.attendance),
    y: parseFloat(s.gpa),
    name: s.name
  }));

  if (performanceChartInstance) performanceChartInstance.destroy();

  performanceChartInstance = new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [{
        label: 'Student Metrics',
        data: scatterData,
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        pointRadius: 6,
        pointHoverRadius: 9
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            label: function(context) {
              const raw = context.raw;
              return `${raw.name}: Attendance ${raw.x}%, GPA ${raw.y}`;
            }
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Attendance (%)', color: '#94a3b8' },
          min: 40,
          max: 100,
          ticks: { color: '#94a3b8' },
          grid: { color: 'rgba(255,255,255,0.05)' }
        },
        y: {
          title: { display: true, text: 'GPA', color: '#94a3b8' },
          min: 1.0,
          max: 4.0,
          ticks: { color: '#94a3b8' },
          grid: { color: 'rgba(255,255,255,0.05)' }
        }
      }
    }
  });
}
