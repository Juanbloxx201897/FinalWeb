/* dashboard.js — Inicializa dashboard: stats + charts */
document.addEventListener('layout:ready', () => {
  const all = DataService.getAll();
  const disponibles = all.filter(f => f.Disponible);
  const noDisponibles = all.filter(f => !f.Disponible);
  const ahora = new Date();
  const proximas = all.filter(f => new Date(f.FechaFuncion) >= ahora);

  document.getElementById('statTotal').textContent = all.length;
  document.getElementById('statDisponibles').textContent = disponibles.length;
  document.getElementById('statNoDisponibles').textContent = noDisponibles.length;
  document.getElementById('statProximas').textContent = proximas.length;

  // Funciones por día (próximos 7 días)
  const dias = {};
  for (let i = 0; i < 7; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    dias[key] = 0;
  }
  all.forEach(f => {
    const key = new Date(f.FechaFuncion).toISOString().slice(0, 10);
    if (key in dias) dias[key]++;
  });

  const ctx1 = document.getElementById('chartFunciones');
  new Chart(ctx1, {
    type: 'line',
    data: {
      labels: Object.keys(dias).map(k => new Date(k).toLocaleDateString('es-ES', { weekday: 'short', day: '2-digit' })),
      datasets: [{
        label: 'Funciones programadas',
        data: Object.values(dias),
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99,102,241,0.18)',
        tension: 0.4, fill: true,
        pointBackgroundColor: '#6366f1', pointRadius: 5, pointHoverRadius: 7,
        borderWidth: 3
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#8b949e' } } },
      scales: {
        x: { ticks: { color: '#8b949e' }, grid: { color: '#2a3441' } },
        y: { ticks: { color: '#8b949e' }, grid: { color: '#2a3441' }, beginAtZero: true }
      }
    }
  });

  // Distribución por sala (doughnut)
  const porSala = all.reduce((acc, f) => { acc[f.Sala] = (acc[f.Sala] || 0) + 1; return acc; }, {});
  const ctx2 = document.getElementById('chartSalas');
  new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: Object.keys(porSala),
      datasets: [{
        data: Object.values(porSala),
        backgroundColor: ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#a855f7'],
        borderColor: '#1a212b', borderWidth: 3
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '65%',
      plugins: { legend: { position: 'bottom', labels: { color: '#8b949e', padding: 14, font: { size: 12 } } } }
    }
  });

  // Próximas funciones (tabla)
  const tbody = document.getElementById('tbodyProximas');
  const ordenadas = [...proximas].sort((a, b) => new Date(a.FechaFuncion) - new Date(b.FechaFuncion)).slice(0, 5);
  if (!ordenadas.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty-state"><i class="bi bi-calendar-x"></i>Sin próximas funciones</td></tr>`;
    return;
  }
  tbody.innerHTML = ordenadas.map(f => `
    <tr>
      <td><strong>${f.Pelicula}</strong></td>
      <td>${f.Sala}</td>
      <td>${Utils.formatDateTime(f.FechaFuncion)}</td>
      <td>${f.Disponible
        ? '<span class="badge-pill badge-success"><span class="dot"></span>Disponible</span>'
        : '<span class="badge-pill badge-danger"><span class="dot"></span>Agotada</span>'}</td>
    </tr>
  `).join('');
});
