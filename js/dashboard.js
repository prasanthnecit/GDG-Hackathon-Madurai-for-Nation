/* ========================================================================
   JanPriority — Dashboard Logic
   Depends on: Chart.js, window.JanPriority (data.js), window.i18n (i18n.js),
               window.nlpEngine (nlp.js), window.dashboardMap (map.js)
   ======================================================================== */

/* ── Chart.js Global Dark Theme Config ──────────────────────────────────── */
Chart.defaults.color = '#8899aa';
Chart.defaults.borderColor = 'rgba(255,255,255,0.08)';
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;
Chart.defaults.plugins.legend.labels.font = { family: 'Inter', size: 12 };
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(17,29,51,0.95)';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.cornerRadius = 8;
Chart.defaults.plugins.tooltip.titleFont = { family: 'Inter', size: 13, weight: '600' };
Chart.defaults.plugins.tooltip.bodyFont = { family: 'Inter', size: 12 };
Chart.defaults.font.family = 'Inter';

/* ── Chart Instance Registry ────────────────────────────────────────────── */
var chartInstances = {
  theme: null,
  trends: null,
  ward: null,
  radar: null
};

/* ── Category Colors ────────────────────────────────────────────────────── */
var CATEGORY_COLORS = {
  education: '#3b82f6',
  healthcare: '#f43f5e',
  roads: '#f59e0b',
  water: '#00d4aa',
  employment: '#10b981',
  electricity: '#8b5cf6',
  safety: '#ff6b35'
};

var CATEGORY_ICONS = {
  education: '🏫',
  healthcare: '🏥',
  roads: '🛣️',
  water: '💧',
  employment: '💼',
  electricity: '⚡',
  safety: '🛡️'
};

/* ── Initialization ─────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', function () {
  setupLangSwitcher();
  initDashboard();
});

function initDashboard() {
  var submissions = JanPriority.getSubmissions();

  // Populate ward dropdowns
  populateWardDropdowns();

  // Build all dashboard components
  updateSummaryCards(submissions);
  initMap();
  renderPriorityTable();
  renderThemeChart(submissions);
  renderTrendsChart(submissions);
  renderWordCloud(submissions);
  renderWardChart(submissions);
  renderRadarChart(submissions, 1); // Default to ward 1
  renderTicker(submissions);
  setupFilters();
  setupMapToggles();
  setupExport();

  // Animate cards on load
  animateCountUp();
}

/* ── Language Switcher ──────────────────────────────────────────────────── */

function setupLangSwitcher() {
  var buttons = document.querySelectorAll('.lang-btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var lang = btn.getAttribute('data-lang');
      if (window.i18n && typeof window.i18n.setLang === 'function') {
        window.i18n.setLang(lang);
      }
    });
  });
}

/* ── Populate Ward Dropdowns ───────────────────────────────────────────── */

function populateWardDropdowns() {
  var wards = JanPriority.getWards();
  var filterWard = document.getElementById('filter-ward');
  var radarWard = document.getElementById('radar-ward-select');

  wards.forEach(function (w) {
    var opt1 = document.createElement('option');
    opt1.value = w.id;
    opt1.textContent = w.name;
    filterWard.appendChild(opt1);

    var opt2 = document.createElement('option');
    opt2.value = w.id;
    opt2.textContent = w.name;
    radarWard.appendChild(opt2);
  });

  if (wards.length > 0) {
    radarWard.value = wards[0].id;
  }
}

/* ── Summary Cards ─────────────────────────────────────────────────────── */

function updateSummaryCards(submissions) {
  // Total submissions
  var totalEl = document.getElementById('total-submissions-count');
  totalEl.setAttribute('data-target', submissions.length);
  totalEl.textContent = submissions.length;

  // Top theme
  var dist = nlpEngine.getThemeDistribution(submissions);
  var topTheme = '';
  var topCount = 0;
  for (var cat in dist) {
    if (dist[cat] > topCount) {
      topCount = dist[cat];
      topTheme = cat;
    }
  }
  var pct = submissions.length > 0 ? ((topCount / submissions.length) * 100).toFixed(0) : 0;
  document.getElementById('top-theme-name').textContent = capitalizeFirst(topTheme);
  document.getElementById('top-theme-percent').textContent = topCount + ' submissions (' + pct + '%)';

  // Hottest ward
  var wardDensity = nlpEngine.getWardDensity(submissions);
  if (wardDensity.length > 0) {
    var hottest = wardDensity[0];
    document.getElementById('hottest-ward-name').textContent = hottest.ward;
    document.getElementById('hottest-ward-count').textContent = hottest.count + ' submissions';
  }

  // Top priority score
  var ranked = nlpEngine.rankProjects();
  if (ranked.length > 0) {
    var top = ranked[0];
    document.getElementById('top-priority-score').setAttribute('data-target', top.scores.total);
    document.getElementById('top-priority-score').textContent = top.scores.total;
    document.getElementById('top-priority-name').textContent = top.name;
  }
}

/* ── Count-Up Animation ────────────────────────────────────────────────── */

function animateCountUp() {
  var elements = [
    document.getElementById('total-submissions-count'),
    document.getElementById('top-priority-score')
  ];

  elements.forEach(function (el) {
    if (!el) return;
    var target = parseInt(el.getAttribute('data-target') || el.textContent, 10);
    if (isNaN(target) || target === 0) return;

    var start = 0;
    var duration = 2000; // 2 seconds
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(eased * target);
      el.textContent = current;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    el.textContent = '0';
    requestAnimationFrame(step);
  });
}

/* ── Map ───────────────────────────────────────────────────────────────── */

function initMap() {
  dashboardMap.init('dashboard-map');
}

function setupMapToggles() {
  var buttons = document.querySelectorAll('.map-legend-btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var layer = btn.getAttribute('data-layer');
      var isActive = btn.classList.toggle('active');
      dashboardMap.toggleLayer(layer, isActive);
    });
  });
}

/* ── Priority Table ────────────────────────────────────────────────────── */

var currentSort = { column: 'total', direction: 'desc' };

function renderPriorityTable(filteredSubmissions) {
  var ranked = nlpEngine.rankProjects();
  var submissions = filteredSubmissions || JanPriority.getSubmissions();

  // Sort
  ranked = sortProjects(ranked, currentSort.column, currentSort.direction);

  var tbody = document.getElementById('priority-tbody');
  tbody.innerHTML = '';

  ranked.forEach(function (project, index) {
    var rank = index + 1;
    var rankClass = rank === 1 ? 'rank-1' : rank === 2 ? 'rank-2' : rank === 3 ? 'rank-3' : 'rank-default';
    var catClass = 'cat-' + project.category;
    var totalClass = project.scores.total >= 75 ? 'high' : project.scores.total >= 50 ? 'medium' : 'low';

    // Main row
    var tr = document.createElement('tr');
    tr.className = 'priority-row';
    tr.setAttribute('data-project-id', project.id);
    tr.innerHTML =
      '<td><div class="rank-badge ' + rankClass + '">' + rank + '</div></td>' +
      '<td><strong>' + project.name + '</strong></td>' +
      '<td>' + project.ward + '</td>' +
      '<td><span class="cat-badge ' + catClass + '">' + (CATEGORY_ICONS[project.category] || '') + ' ' + capitalizeFirst(project.category) + '</span></td>' +
      '<td>' + renderScoreCell(project.scores.citizenDemand, 'demand') + '</td>' +
      '<td>' + renderScoreCell(project.scores.infraGap, 'infra') + '</td>' +
      '<td>' + renderScoreCell(project.scores.demographicNeed, 'demo') + '</td>' +
      '<td>' + renderScoreCell(project.scores.feasibility, 'feasibility') + '</td>' +
      '<td><span class="total-score ' + totalClass + '">' + project.scores.total + '</span> ' + renderScoreBar(project.scores.total, 'total') + '</td>';

    // Click to expand
    tr.addEventListener('click', function () {
      var detailRow = document.getElementById('detail-' + project.id);
      if (detailRow) {
        detailRow.classList.toggle('expanded');
      }
    });

    tbody.appendChild(tr);

    // Detail row
    var detailTr = document.createElement('tr');
    detailTr.className = 'priority-row-detail';
    detailTr.id = 'detail-' + project.id;
    var related = nlpEngine.getRelatedSubmissions(project, submissions);
    var detailHTML = '<td colspan="9"><div class="detail-submissions">';
    if (related.length === 0) {
      detailHTML += '<div class="detail-submission-item">No related submissions found.</div>';
    } else {
      related.slice(0, 5).forEach(function (sub) {
        detailHTML +=
          '<div class="detail-submission-item">' +
            '<span class="detail-submission-ward">' + sub.ward + '</span>' +
            '<span class="detail-submission-text">' + sub.text.substring(0, 150) + (sub.text.length > 150 ? '…' : '') + '</span>' +
          '</div>';
      });
      if (related.length > 5) {
        detailHTML += '<div class="detail-submission-item" style="opacity:0.6;">+ ' + (related.length - 5) + ' more submissions</div>';
      }
    }
    detailHTML += '</div></td>';
    detailTr.innerHTML = detailHTML;
    tbody.appendChild(detailTr);
  });

  // Setup column sort handlers
  setupTableSort();

  // Animate score bars
  setTimeout(function () {
    var bars = document.querySelectorAll('.score-bar-fill');
    bars.forEach(function (bar) {
      var w = bar.getAttribute('data-width');
      bar.style.width = w + '%';
    });
  }, 100);
}

function renderScoreCell(score, type) {
  return '<div class="score-cell">' +
    '<span class="score-value">' + score + '</span>' +
    renderScoreBar(score, type) +
  '</div>';
}

function renderScoreBar(score, type) {
  return '<div class="score-bar">' +
    '<div class="score-bar-fill score-fill-' + type + '" data-width="' + score + '" style="width:0%"></div>' +
  '</div>';
}

function setupTableSort() {
  var headers = document.querySelectorAll('.priority-table th[data-sort]');
  headers.forEach(function (th) {
    // Remove old listener by cloning
    var newTh = th.cloneNode(true);
    th.parentNode.replaceChild(newTh, th);

    newTh.addEventListener('click', function () {
      var col = newTh.getAttribute('data-sort');
      if (currentSort.column === col) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
      } else {
        currentSort.column = col;
        currentSort.direction = 'desc';
      }

      // Update visual indicators
      document.querySelectorAll('.priority-table th').forEach(function (h) {
        h.classList.remove('sort-asc', 'sort-desc');
      });
      newTh.classList.add(currentSort.direction === 'asc' ? 'sort-asc' : 'sort-desc');

      renderPriorityTable();
    });
  });
}

function sortProjects(projects, column, direction) {
  var sorted = projects.slice();
  sorted.sort(function (a, b) {
    var valA, valB;
    if (column === 'rank' || column === 'total') {
      valA = a.scores.total;
      valB = b.scores.total;
    } else if (column === 'project') {
      valA = a.name.toLowerCase();
      valB = b.name.toLowerCase();
      return direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    } else if (column === 'ward') {
      valA = a.ward.toLowerCase();
      valB = b.ward.toLowerCase();
      return direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    } else if (column === 'category') {
      valA = a.category.toLowerCase();
      valB = b.category.toLowerCase();
      return direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    } else if (a.scores[column] !== undefined) {
      valA = a.scores[column];
      valB = b.scores[column];
    } else {
      valA = a.scores.total;
      valB = b.scores.total;
    }
    return direction === 'asc' ? valA - valB : valB - valA;
  });
  return sorted;
}

/* ── Theme Chart (Doughnut) ────────────────────────────────────────────── */

function renderThemeChart(submissions) {
  var dist = nlpEngine.getThemeDistribution(submissions);
  var labels = [];
  var data = [];
  var colors = [];

  for (var cat in dist) {
    labels.push(capitalizeFirst(cat));
    data.push(dist[cat]);
    colors.push(CATEGORY_COLORS[cat] || '#8899aa');
  }

  // Sort by count descending
  var combined = labels.map(function (l, i) { return { label: l, data: data[i], color: colors[i] }; });
  combined.sort(function (a, b) { return b.data - a.data; });
  labels = combined.map(function (c) { return c.label; });
  data = combined.map(function (c) { return c.data; });
  colors = combined.map(function (c) { return c.color; });

  if (chartInstances.theme) {
    chartInstances.theme.destroy();
  }

  var ctx = document.getElementById('theme-chart').getContext('2d');
  chartInstances.theme = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors,
        borderWidth: 0,
        hoverBorderWidth: 2,
        hoverBorderColor: 'rgba(255,255,255,0.3)',
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: '65%',
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 1200,
        easing: 'easeOutQuart'
      },
      plugins: {
        legend: {
          display: false // Custom legend below
        },
        tooltip: {
          callbacks: {
            label: function (ctx) {
              var total = ctx.dataset.data.reduce(function (a, b) { return a + b; }, 0);
              var pct = ((ctx.parsed / total) * 100).toFixed(1);
              return ctx.label + ': ' + ctx.parsed + ' (' + pct + '%)';
            }
          }
        }
      }
    }
  });

  // Custom legend
  var legendEl = document.getElementById('theme-legend');
  legendEl.innerHTML = '';
  combined.forEach(function (item) {
    var div = document.createElement('div');
    div.className = 'chart-legend-item';
    div.innerHTML =
      '<span class="chart-legend-dot" style="background:' + item.color + '"></span>' +
      '<span>' + item.label + '</span>' +
      '<span class="chart-legend-count">' + item.data + '</span>';
    legendEl.appendChild(div);
  });
}

/* ── Trends Chart (Line/Area) ──────────────────────────────────────────── */

function renderTrendsChart(submissions) {
  var trend = nlpEngine.getSubmissionTrend(submissions);
  var labels = trend.map(function (t) { return t.week; });
  var data = trend.map(function (t) { return t.count; });

  if (chartInstances.trends) {
    chartInstances.trends.destroy();
  }

  var ctx = document.getElementById('trends-chart').getContext('2d');

  // Gradient fill
  var gradient = ctx.createLinearGradient(0, 0, 0, 250);
  gradient.addColorStop(0, 'rgba(0, 212, 170, 0.3)');
  gradient.addColorStop(1, 'rgba(0, 212, 170, 0.02)');

  chartInstances.trends = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Submissions',
        data: data,
        borderColor: '#00d4aa',
        backgroundColor: gradient,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#00d4aa',
        pointBorderColor: 'rgba(10, 22, 40, 0.8)',
        pointBorderWidth: 2,
        borderWidth: 2.5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: { duration: 1000, easing: 'easeOutQuart' },
      interaction: { intersect: false, mode: 'index' },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { font: { size: 11 } }
        },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { font: { size: 11 }, stepSize: 5 }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

/* ── Word Cloud ────────────────────────────────────────────────────────── */

function renderWordCloud(submissions) {
  var keywords = nlpEngine.extractKeywords(submissions);
  var container = document.getElementById('word-cloud');
  container.innerHTML = '';

  if (keywords.length === 0) return;

  var maxCount = Math.max.apply(null, keywords.map(function (k) { return k.count; }));
  var minCount = Math.min.apply(null, keywords.map(function (k) { return k.count; }));

  // Shuffle for visual variety
  var shuffled = keywords.slice().sort(function () { return Math.random() - 0.5; });

  shuffled.forEach(function (kw) {
    var span = document.createElement('span');
    span.className = 'word-cloud-item';
    span.textContent = kw.word;

    // Scale font size proportionally (0.7rem to 2.5rem)
    var normalized = maxCount === minCount ? 0.5 : (kw.count - minCount) / (maxCount - minCount);
    var fontSize = 0.7 + normalized * 1.8;
    span.style.fontSize = fontSize + 'rem';

    // Color from category
    var color = CATEGORY_COLORS[kw.category] || '#00d4aa';
    span.style.color = color;

    // Opacity proportional to count
    span.style.opacity = 0.4 + normalized * 0.6;

    // Random slight rotation
    var rotation = (Math.random() - 0.5) * 10; // -5 to 5 degrees
    span.style.transform = 'rotate(' + rotation + 'deg)';

    container.appendChild(span);
  });
}

/* ── Ward Comparison Chart (Horizontal Bar) ────────────────────────────── */

function renderWardChart(submissions) {
  var wardDensity = nlpEngine.getWardDensity(submissions);
  // Sort by count descending
  wardDensity.sort(function (a, b) { return b.count - a.count; });

  var labels = wardDensity.map(function (w) { return w.ward; });
  var data = wardDensity.map(function (w) { return w.count; });

  // Gradient colors for bars
  var colors = wardDensity.map(function (w, i) {
    var hue = 25 + (i * 30); // saffron-ish to teal-ish
    return 'hsl(' + hue + ', 80%, 55%)';
  });

  if (chartInstances.ward) {
    chartInstances.ward.destroy();
  }

  var ctx = document.getElementById('ward-chart').getContext('2d');
  chartInstances.ward = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Submissions',
        data: data,
        backgroundColor: colors,
        borderWidth: 0,
        borderRadius: 4,
        barPercentage: 0.7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      indexAxis: 'y',
      animation: { duration: 1000, easing: 'easeOutQuart' },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { font: { size: 11 } }
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: 11, weight: '500' } }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

/* ── Radar Chart (Demand vs Need) ──────────────────────────────────────── */

function renderRadarChart(submissions, wardId) {
  var wards = JanPriority.getWards();
  var dvn = nlpEngine.getDemandVsNeed(wardId, submissions, wards);

  var labels = Object.keys(dvn).map(capitalizeFirst);
  var demandData = Object.values(dvn).map(function (v) { return v.demand; });
  var needData = Object.values(dvn).map(function (v) { return v.need; });

  if (chartInstances.radar) {
    chartInstances.radar.destroy();
  }

  var ctx = document.getElementById('radar-chart').getContext('2d');
  chartInstances.radar = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Citizen Demand',
          data: demandData,
          borderColor: '#ff6b35',
          backgroundColor: 'rgba(255, 107, 53, 0.15)',
          borderWidth: 2,
          pointBackgroundColor: '#ff6b35',
          pointBorderColor: 'rgba(10, 22, 40, 0.8)',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Objective Need',
          data: needData,
          borderColor: '#00d4aa',
          backgroundColor: 'rgba(0, 212, 170, 0.15)',
          borderWidth: 2,
          pointBackgroundColor: '#00d4aa',
          pointBorderColor: 'rgba(10, 22, 40, 0.8)',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: { duration: 800, easing: 'easeOutQuart' },
      scales: {
        r: {
          angleLines: { color: 'rgba(255,255,255,0.06)' },
          grid: { color: 'rgba(255,255,255,0.06)' },
          pointLabels: {
            font: { family: 'Inter', size: 11, weight: '500' },
            color: '#8899aa'
          },
          ticks: {
            display: false,
            stepSize: 20
          },
          suggestedMin: 0,
          suggestedMax: 100
        }
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            font: { family: 'Inter', size: 12 }
          }
        }
      }
    }
  });

  // Ward selector change handler
  var select = document.getElementById('radar-ward-select');
  // Remove old handler by replacing element
  var newSelect = select.cloneNode(true);
  select.parentNode.replaceChild(newSelect, select);
  newSelect.value = wardId;

  newSelect.addEventListener('change', function () {
    var newWardId = parseInt(newSelect.value, 10);
    var currentSubmissions = getFilteredSubmissions();
    renderRadarChart(currentSubmissions, newWardId);
  });
}

/* ── Submissions Ticker ────────────────────────────────────────────────── */

function renderTicker(submissions) {
  // Sort by timestamp descending, take top 20
  var sorted = submissions.slice().sort(function (a, b) {
    return new Date(b.timestamp) - new Date(a.timestamp);
  });
  var recent = sorted.slice(0, 20);

  var track = document.getElementById('ticker-track');
  track.innerHTML = '';

  function buildTickerCards(items) {
    var html = '';
    items.forEach(function (s) {
      var truncated = s.text.length > 80 ? s.text.substring(0, 80) + '…' : s.text;
      var icon = CATEGORY_ICONS[s.category] || '📝';
      var timeAgo = relativeTime(s.timestamp);
      html +=
        '<div class="ticker-card">' +
          '<div class="ticker-card-header">' +
            '<span class="ticker-ward-badge">' + s.ward + '</span>' +
            '<span class="ticker-cat-icon">' + icon + '</span>' +
            '<span style="font-size:0.75rem;color:var(--text-secondary);">' + capitalizeFirst(s.category) + '</span>' +
            '<span class="ticker-time">' + timeAgo + '</span>' +
          '</div>' +
          '<div class="ticker-text">' + truncated + '</div>' +
        '</div>';
    });
    return html;
  }

  // Duplicate for seamless infinite scroll
  var cardsHTML = buildTickerCards(recent);
  track.innerHTML = cardsHTML + cardsHTML;
}

/* ── Filters ───────────────────────────────────────────────────────────── */

function setupFilters() {
  var categoryFilter = document.getElementById('filter-category');
  var wardFilter = document.getElementById('filter-ward');
  var dateFilter = document.getElementById('filter-date');

  function onFilterChange() {
    var filtered = getFilteredSubmissions();
    refreshDashboard(filtered);
  }

  categoryFilter.addEventListener('change', onFilterChange);
  wardFilter.addEventListener('change', onFilterChange);
  dateFilter.addEventListener('change', onFilterChange);
}

function getFilteredSubmissions() {
  var allSubmissions = JanPriority.getSubmissions();
  var category = document.getElementById('filter-category').value;
  var wardId = document.getElementById('filter-ward').value;
  var days = document.getElementById('filter-date').value;

  var filtered = allSubmissions;

  if (category !== 'all') {
    filtered = filtered.filter(function (s) { return s.category === category; });
  }

  if (wardId !== 'all') {
    filtered = filtered.filter(function (s) { return String(s.wardId) === String(wardId); });
  }

  if (days !== 'all') {
    var cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - parseInt(days, 10));
    filtered = filtered.filter(function (s) {
      return new Date(s.timestamp) >= cutoff;
    });
  }

  return filtered;
}

function refreshDashboard(filtered) {
  updateSummaryCards(filtered);
  dashboardMap.refresh(filtered);
  renderPriorityTable(filtered);
  renderThemeChart(filtered);
  renderTrendsChart(filtered);
  renderWordCloud(filtered);
  renderWardChart(filtered);
  var radarWardId = parseInt(document.getElementById('radar-ward-select').value, 10) || 1;
  renderRadarChart(filtered, radarWardId);
  renderTicker(filtered);

  // Re-animate count up
  animateCountUp();
}

/* ── Export Report ──────────────────────────────────────────────────────── */

function setupExport() {
  var btn = document.getElementById('btn-export-report');
  btn.addEventListener('click', function () {
    var submissions = getFilteredSubmissions();
    var dist = nlpEngine.getThemeDistribution(submissions);
    var wardDensity = nlpEngine.getWardDensity(submissions);
    var ranked = nlpEngine.rankProjects();

    var lines = [];
    lines.push('╔══════════════════════════════════════════════════════════╗');
    lines.push('║          JANPRIORITY — CONSTITUENCY REPORT              ║');
    lines.push('║       Janpur Parliamentary Constituency                 ║');
    lines.push('╚══════════════════════════════════════════════════════════╝');
    lines.push('');
    lines.push('Generated: ' + new Date().toLocaleString());
    lines.push('');
    lines.push('═══ SUMMARY ═══════════════════════════════════════════════');
    lines.push('Total Submissions: ' + submissions.length);
    lines.push('');

    lines.push('═══ THEME DISTRIBUTION ════════════════════════════════════');
    for (var cat in dist) {
      var pct = submissions.length > 0 ? ((dist[cat] / submissions.length) * 100).toFixed(1) : 0;
      lines.push('  ' + capitalizeFirst(cat) + ': ' + dist[cat] + ' (' + pct + '%)');
    }
    lines.push('');

    lines.push('═══ WARD DENSITY ══════════════════════════════════════════');
    wardDensity.forEach(function (w) {
      lines.push('  ' + w.ward + ': ' + w.count + ' submissions (top: ' + capitalizeFirst(w.topCategory) + ')');
    });
    lines.push('');

    lines.push('═══ AI PRIORITY RANKINGS ══════════════════════════════════');
    ranked.forEach(function (p, i) {
      lines.push('  ' + (i + 1) + '. ' + p.name + ' [' + capitalizeFirst(p.category) + '] — Score: ' + p.scores.total);
      lines.push('     Demand: ' + p.scores.citizenDemand + ' | Infra Gap: ' + p.scores.infraGap + ' | Demo Need: ' + p.scores.demographicNeed + ' | Feasibility: ' + p.scores.feasibility);
    });
    lines.push('');
    lines.push('════════════════════════════════════════════════════════════');
    lines.push('Report generated by JanPriority AI Engine');

    var text = lines.join('\n');
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'JanPriority_Report_' + new Date().toISOString().slice(0, 10) + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

/* ── Utilities ─────────────────────────────────────────────────────────── */

function capitalizeFirst(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function relativeTime(timestamp) {
  var now = new Date();
  var then = new Date(timestamp);
  var diffMs = now - then;
  var diffSec = Math.floor(diffMs / 1000);
  var diffMin = Math.floor(diffSec / 60);
  var diffHr = Math.floor(diffMin / 60);
  var diffDay = Math.floor(diffHr / 24);
  var diffWeek = Math.floor(diffDay / 7);

  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return diffMin + 'm ago';
  if (diffHr < 24) return diffHr + 'h ago';
  if (diffDay < 7) return diffDay + 'd ago';
  if (diffWeek < 52) return diffWeek + 'w ago';
  return Math.floor(diffWeek / 52) + 'y ago';
}
