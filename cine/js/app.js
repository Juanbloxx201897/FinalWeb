/* =========================================================
   app.js — Layout, sidebar, navbar, helpers globales
   ========================================================= */

const SIDEBAR_HTML = `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-brand">
      <i class="bi bi-film"></i>
      <span>CinePanel</span>
    </div>
    <nav class="sidebar-nav">
      <div class="sidebar-section">Principal</div>
      <a class="sidebar-link" data-route="index.html" href="index.html">
        <i class="bi bi-speedometer2"></i><span>Dashboard</span>
      </a>
      <a class="sidebar-link" data-route="funciones.html" href="funciones.html">
        <i class="bi bi-collection-play"></i><span>Funciones</span>
      </a>
      <a class="sidebar-link" data-route="crear.html" href="crear.html">
        <i class="bi bi-plus-square"></i><span>Crear función</span>
      </a>

      <div class="sidebar-section">Sistema</div>
      <a class="sidebar-link" href="#">
        <i class="bi bi-gear"></i><span>Configuración</span>
      </a>
      <a class="sidebar-link" href="#">
        <i class="bi bi-question-circle"></i><span>Ayuda</span>
      </a>
    </nav>
    <div class="sidebar-footer">
      <div>v1.0.0 — CinePanel</div>
      <div>Proyecto Universitario</div>
    </div>
  </aside>
`;

const NAVBAR_HTML = (title) => `
  <header class="navbar-top">
    <button class="btn-toggle" id="btnToggleSidebar" aria-label="Toggle menu">
      <i class="bi bi-list"></i>
    </button>
    <h1 class="page-title">${title}</h1>
    <div class="nav-actions">
      <button class="nav-icon-btn" title="Buscar"><i class="bi bi-search"></i></button>
      <button class="nav-icon-btn" title="Notificaciones">
        <i class="bi bi-bell"></i><span class="badge-dot"></span>
      </button>
      <div class="nav-avatar" title="Administrador">AD</div>
    </div>
  </header>
`;

function mountLayout({ title, active }) {
  document.body.insertAdjacentHTML('afterbegin', `
    <div class="app-layout">
      ${SIDEBAR_HTML}
      <div class="main-wrapper" id="mainWrapper">
        ${NAVBAR_HTML(title)}
        <main class="content" id="appContent"></main>
      </div>
    </div>
    <div class="toast-container" id="toastContainer"></div>
  `);

  // Active link
  document.querySelectorAll('.sidebar-link').forEach(a => {
    if (a.dataset.route === active) a.classList.add('active');
  });

  // Toggle sidebar
  const sidebar = document.getElementById('sidebar');
  document.getElementById('btnToggleSidebar').addEventListener('click', () => {
    if (window.innerWidth <= 768) sidebar.classList.toggle('open');
    else sidebar.classList.toggle('collapsed');
  });
}

function moveContentInto() {
  // Move the template content (already on page) into #appContent
  const template = document.getElementById('pageContent');
  const target = document.getElementById('appContent');
  if (template && target) {
    target.innerHTML = template.innerHTML;
    template.remove();
  }
}

/* ============ Helpers ============ */
const Utils = {
  formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
  },
  formatTime(dateStr) {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  },
  formatDateTime(dateStr) {
    if (!dateStr) return '—';
    return `${this.formatDate(dateStr)} · ${this.formatTime(dateStr)}`;
  },
  toInputDateTime(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  },
  getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  },
  toast(msg, type = 'success') {
    const icons = { success: 'check-circle-fill', danger: 'exclamation-triangle-fill', info: 'info-circle-fill' };
    const div = document.createElement('div');
    div.className = `toast-custom ${type}`;
    div.innerHTML = `<i class="bi bi-${icons[type]}"></i><span>${msg}</span>`;
    document.getElementById('toastContainer').appendChild(div);
    setTimeout(() => { div.style.opacity = '0'; div.style.transition = 'opacity .3s'; setTimeout(() => div.remove(), 300); }, 3000);
  }
};
window.Utils = Utils;

document.addEventListener('DOMContentLoaded', () => {
  // Each page sets data-page-title and data-page-active on <body>
  const { pageTitle = 'CinePanel', pageActive = '' } = document.body.dataset;
  mountLayout({ title: pageTitle, active: pageActive });
  moveContentInto();
  // Dispatch event so page-specific scripts can init after layout exists
  document.dispatchEvent(new CustomEvent('layout:ready'));
});
