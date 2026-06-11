/* funciones.js — Listado: búsqueda, filtro, orden, paginación */
document.addEventListener('layout:ready', () => {
  const state = {
    search: '',
    filter: 'all',     // all | true | false
    sortDir: 'asc',    // asc | desc (por FechaFuncion)
    page: 1,
    perPage: 8,
    deleteId: null,
  };

  const $search = document.getElementById('searchInput');
  const $filter = document.getElementById('filterSelect');
  const $tbody = document.getElementById('tbodyFunciones');
  const $pagination = document.getElementById('pagination');
  const $sortFecha = document.getElementById('sortFecha');
  const $count = document.getElementById('resultsCount');

  function applyFilters() {
    let list = DataService.getAll();
    if (state.search) {
      const q = state.search.toLowerCase();
      list = list.filter(f => f.Pelicula.toLowerCase().includes(q));
    }
    if (state.filter !== 'all') {
      const want = state.filter === 'true';
      list = list.filter(f => f.Disponible === want);
    }
    list.sort((a, b) => {
      const da = new Date(a.FechaFuncion), db = new Date(b.FechaFuncion);
      return state.sortDir === 'asc' ? da - db : db - da;
    });
    return list;
  }

  function render() {
    const list = applyFilters();
    const totalPages = Math.max(1, Math.ceil(list.length / state.perPage));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * state.perPage;
    const pageItems = list.slice(start, start + state.perPage);

    $count.textContent = `${list.length} resultado${list.length === 1 ? '' : 's'}`;

    if (!pageItems.length) {
      $tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="bi bi-inbox"></i>No se encontraron funciones</td></tr>`;
    } else {
      $tbody.innerHTML = pageItems.map(f => `
        <tr>
          <td><span style="color:var(--text-muted);">#${String(f.Id).padStart(3,'0')}</span></td>
          <td><strong>${escapeHtml(f.Pelicula)}</strong></td>
          <td>${escapeHtml(f.Sala)}</td>
          <td>${Utils.formatDateTime(f.FechaFuncion)}</td>
          <td>${f.Disponible
            ? '<span class="badge-pill badge-success"><span class="dot"></span>Disponible</span>'
            : '<span class="badge-pill badge-danger"><span class="dot"></span>No disponible</span>'}</td>
          <td>
            <div class="d-flex gap-2">
              <a href="detalle.html?id=${f.Id}" class="action-btn view" title="Ver detalle"><i class="bi bi-eye"></i></a>
              <a href="editar.html?id=${f.Id}" class="action-btn edit" title="Editar"><i class="bi bi-pencil"></i></a>
              <button class="action-btn delete" data-del="${f.Id}" title="Eliminar"><i class="bi bi-trash"></i></button>
            </div>
          </td>
        </tr>
      `).join('');
    }

    // Pagination
    let pages = '';
    pages += `<button ${state.page === 1 ? 'disabled' : ''} data-page="prev"><i class="bi bi-chevron-left"></i></button>`;
    for (let i = 1; i <= totalPages; i++) {
      pages += `<button class="${i === state.page ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    pages += `<button ${state.page === totalPages ? 'disabled' : ''} data-page="next"><i class="bi bi-chevron-right"></i></button>`;
    $pagination.innerHTML = pages;
  }

  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  // Events
  $search.addEventListener('input', e => { state.search = e.target.value; state.page = 1; render(); });
  $filter.addEventListener('change', e => { state.filter = e.target.value; state.page = 1; render(); });
  $sortFecha.addEventListener('click', () => {
    state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
    $sortFecha.querySelector('.sort-icon').className = `bi bi-caret-${state.sortDir === 'asc' ? 'up' : 'down'}-fill sort-icon`;
    render();
  });
  $pagination.addEventListener('click', e => {
    const btn = e.target.closest('button[data-page]');
    if (!btn) return;
    const v = btn.dataset.page;
    if (v === 'prev') state.page--;
    else if (v === 'next') state.page++;
    else state.page = Number(v);
    render();
  });

  // Delete modal
  const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
  $tbody.addEventListener('click', e => {
    const btn = e.target.closest('button[data-del]');
    if (!btn) return;
    state.deleteId = Number(btn.dataset.del);
    const f = DataService.getById(state.deleteId);
    document.getElementById('deleteText').innerHTML = `¿Eliminar la función <strong>"${escapeHtml(f.Pelicula)}"</strong>? Esta acción no se puede deshacer.`;
    deleteModal.show();
  });
  document.getElementById('confirmDelete').addEventListener('click', () => {
    DataService.remove(state.deleteId);
    deleteModal.hide();
    Utils.toast('Función eliminada correctamente', 'success');
    render();
  });

  render();
});
