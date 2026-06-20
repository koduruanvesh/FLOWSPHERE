/**
 * FlowSphere AI - Interactive Product Dashboard Controller
 * Integrates Chart.js analytics, tab routing, and dynamic queue additions.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // DOM Elements
  const tabButtons = document.querySelectorAll('.sidebar-btn');
  const tabContents = document.querySelectorAll('.dashboard-tab-content');
  const tabTitle = document.getElementById('dashboard-tab-title');
  const timeframeButtons = document.querySelectorAll('.timeframe-btn');
  const btnAddTask = document.getElementById('btn-add-task');
  const taskTableBody = document.querySelector('#task-list-table tbody');

  // Chart Canvas Reference
  const ctx = document.getElementById('dashboard-productivity-chart')?.getContext('2d');
  let dashboardChart = null;

  /* ==========================================
     1. Dashboard Tab Switching
     ========================================== */
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      // Update sidebar state
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update contents view
      tabContents.forEach(content => {
        content.classList.remove('active');
      });
      document.getElementById(`tab-${targetTab}`).classList.add('active');

      // Update main title
      tabTitle.textContent = targetTab === 'analytics' 
        ? 'Project Analytics Overview' 
        : 'Dynamic Work Queue';
    });
  });

  /* ==========================================
     2. Interactive Chart.js Logic
     ========================================== */
  const chartData = {
    weekly: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
      productivity: [65, 78, 72, 89, 85, 95],
      cycleTime: [2.4, 2.1, 2.3, 1.9, 1.8, 1.8]
    },
    monthly: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      productivity: [60, 68, 75, 82, 80, 92],
      cycleTime: [2.8, 2.5, 2.2, 2.0, 1.9, 1.8]
    },
    daily: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      productivity: [85, 88, 90, 84, 95, 70, 75],
      cycleTime: [1.9, 1.8, 1.7, 2.0, 1.6, 2.2, 2.1]
    }
  };

  const getThemeColors = () => {
    const isLight = document.body.classList.contains('light-theme');
    return {
      text: isLight ? '#475569' : '#9ca3af',
      grid: isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
      primary: isLight ? 'rgba(79, 70, 229, 1)' : 'rgba(99, 102, 241, 1)',
      primaryGradStart: isLight ? 'rgba(79, 70, 229, 0.25)' : 'rgba(99, 102, 241, 0.25)',
      secondary: isLight ? 'rgba(219, 39, 119, 1)' : 'rgba(236, 72, 153, 1)',
      secondaryGradStart: isLight ? 'rgba(219, 39, 119, 0.25)' : 'rgba(236, 72, 153, 0.25)'
    };
  };

  const createChart = (range = 'weekly') => {
    if (!ctx) return;
    
    // Destroy existing instance to clean memory leak
    if (dashboardChart) {
      dashboardChart.destroy();
    }

    const colors = getThemeColors();
    const dataSet = chartData[range];

    // Create Gradient Grids
    const primaryGradient = ctx.createLinearGradient(0, 0, 0, 300);
    primaryGradient.addColorStop(0, colors.primaryGradStart);
    primaryGradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

    const secondaryGradient = ctx.createLinearGradient(0, 0, 0, 300);
    secondaryGradient.addColorStop(0, colors.secondaryGradStart);
    secondaryGradient.addColorStop(1, 'rgba(236, 72, 153, 0)');

    dashboardChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dataSet.labels,
        datasets: [
          {
            label: 'Productivity Index (%)',
            data: dataSet.productivity,
            borderColor: colors.primary,
            borderWidth: 3,
            backgroundColor: primaryGradient,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: colors.primary,
            pointHoverRadius: 7,
            yAxisID: 'y'
          },
          {
            label: 'Cycle Time (hrs)',
            data: dataSet.cycleTime,
            borderColor: colors.secondary,
            borderWidth: 2,
            borderDash: [5, 5],
            backgroundColor: secondaryGradient,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: colors.secondary,
            pointHoverRadius: 7,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: colors.text,
              font: { family: 'Outfit', size: 12, weight: '500' }
            }
          },
          tooltip: {
            padding: 12,
            backgroundColor: 'rgba(11, 14, 27, 0.95)',
            titleColor: '#fff',
            bodyColor: '#e2e8f0',
            titleFont: { family: 'Outfit', weight: 'bold' },
            bodyFont: { family: 'Plus Jakarta Sans' },
            borderColor: 'rgba(255,255,255,0.08)',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            grid: { color: colors.grid },
            ticks: { color: colors.text, font: { family: 'Plus Jakarta Sans' } }
          },
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            grid: { color: colors.grid },
            ticks: { color: colors.text },
            suggestedMin: 50,
            suggestedMax: 100
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            grid: { drawOnChartArea: false }, // Avoid duplicate gridlines
            ticks: { color: colors.text },
            suggestedMin: 1.0,
            suggestedMax: 3.5
          }
        }
      }
    });
  };

  // Initialize Default Chart
  // Add safety timeout to make sure Chart.js loads securely via script defer
  setTimeout(() => {
    createChart('weekly');
  }, 100);

  // Timeframe Click Toggles
  timeframeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      timeframeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const range = btn.getAttribute('data-range');
      createChart(range);

      // Mutate mini metrics randomly to simulate live recalculation
      const wfVal = document.getElementById('workflows-metric');
      const cyVal = document.getElementById('cycle-metric');
      const ndVal = document.getElementById('nodes-metric');

      if (range === 'weekly') {
        wfVal.textContent = '3,420';
        cyVal.textContent = '1.8 hrs';
        ndVal.textContent = '142';
      } else if (range === 'monthly') {
        wfVal.textContent = '14,890';
        cyVal.textContent = '2.1 hrs';
        ndVal.textContent = '138';
      } else {
        wfVal.textContent = '492';
        cyVal.textContent = '1.6 hrs';
        ndVal.textContent = '144';
      }
    });
  });

  // Re-render chart on theme switch click to update styling colors
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    setTimeout(() => {
      const activeRange = document.querySelector('.timeframe-btn.active')?.getAttribute('data-range') || 'weekly';
      createChart(activeRange);
    }, 50);
  });

  /* ==========================================
     3. Dynamic Task Queue Management
     ========================================== */
  const mockTasks = [
    { name: 'Index database partitions', agent: 'Database AI', priority: 'Medium', status: 'Running', priorityClass: 'medium', statusClass: 'progress' },
    { name: 'Scan code repository for secrets', agent: 'SecOps AI', priority: 'Critical', status: 'Review', priorityClass: 'critical', statusClass: 'progress' },
    { name: 'Optimize image asset layers', agent: 'Build AI', priority: 'Low', status: 'Completed', priorityClass: 'medium', statusClass: 'done' },
    { name: 'Update user telemetry schemas', agent: 'DevOps AI', priority: 'High', status: 'Completed', priorityClass: 'high', statusClass: 'done' }
  ];

  if (btnAddTask) {
    btnAddTask.addEventListener('click', () => {
      const randTask = mockTasks[Math.floor(Math.random() * mockTasks.length)];
      
      // Create new Row element
      const tr = document.createElement('tr');
      tr.style.opacity = '0';
      tr.style.transform = 'translateY(-10px)';
      tr.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

      tr.innerHTML = `
        <td>${randTask.name}</td>
        <td><span class="agent-tag">${randTask.agent}</span></td>
        <td><span class="priority-badge ${randTask.priorityClass}">${randTask.priority}</span></td>
        <td><span class="status-badge ${randTask.statusClass}">${randTask.status}</span></td>
      `;

      // Insert at the top of the queue table
      taskTableBody.insertBefore(tr, taskTableBody.firstChild);

      // Trigger animation frame layout refresh
      requestAnimationFrame(() => {
        tr.style.opacity = '1';
        tr.style.transform = 'translateY(0)';
      });

      // Accessibility Announcement
      const ann = document.createElement('div');
      ann.setAttribute('role', 'status');
      ann.setAttribute('aria-live', 'polite');
      ann.classList.add('sr-only');
      ann.textContent = `New task added to queue: ${randTask.name} assigned to ${randTask.agent}`;
      document.body.appendChild(ann);
      setTimeout(() => ann.remove(), 2000);
    });
  }
});
