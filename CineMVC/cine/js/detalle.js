/* detalle.js — Vista detalle de una función */
document.addEventListener('layout:ready', () => {
  const id = Utils.getQueryParam('id');
  const f = DataService.getById(id);
  const $box = document.getElementById('detalleBox');

  if (!f) {
    $box.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-exclamation-circle"></i>
        <h4>Función no encontrada</h4>
        <p>La función con ID #${id} no existe.</p>
        <a href="funciones.html" class="btn btn-primary-grad mt-3"><i class="bi bi-arrow-left"></i> Volver al listado</a>
      </div>`;
    return;
  }

  $box.innerHTML = `
    <div class="card-custom detail-card">
      <div class="detail-hero">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-3">
          <div>
            <div class="muted mb-2"><i class="bi bi-hash"></i> Función #${String(f.Id).padStart(3,'0')}</div>
            <h3>${escapeHtml(f.Pelicula)}</h3>
            <div class="muted"><i class="bi bi-geo-alt"></i> ${escapeHtml(f.Sala)}</div>
          </div>
          <div>
            ${f.Disponible
              ? '<span class="badge-pill badge-success"><span class="dot"></span>Disponible</span>'
              : '<span class="badge-pill badge-danger"><span class="dot"></span>No disponible</span>'}
          </div>
        </div>
      </div>
      <div class="detail-grid">
        <div class="detail-item"><div class="label">ID</div><div class="value"><i class="bi bi-hash"></i>${f.Id}</div></div>
        <div class="detail-item"><div class="label">Película</div><div class="value"><i class="bi bi-film"></i>${escapeHtml(f.Pelicula)}</div></div>
        <div class="detail-item"><div class="label">Sala</div><div class="value"><i class="bi bi-door-open"></i>${escapeHtml(f.Sala)}</div></div>
        <div class="detail-item"><div class="label">Fecha</div><div class="value"><i class="bi bi-calendar-event"></i>${Utils.formatDate(f.FechaFuncion)}</div></div>
        <div class="detail-item"><div class="label">Hora</div><div class="value"><i class="bi bi-clock"></i>${Utils.formatTime(f.FechaFuncion)}</div></div>
        <div class="detail-item"><div class="label">Estado</div><div class="value"><i class="bi bi-${f.Disponible ? 'check-circle' : 'x-circle'}"></i>${f.Disponible ? 'Disponible' : 'No disponible'}</div></div>
      </div>
      <div class="d-flex gap-2 justify-content-end p-4 border-top" style="border-color:var(--border-color)!important;">
        <a href="funciones.html" class="btn btn-outline-custom"><i class="bi bi-arrow-left"></i> Volver</a>
        <a href="editar.html?id=${f.Id}" class="btn btn-primary-grad"><i class="bi bi-pencil"></i> Editar</a>
      </div>
    </div>`;

  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
});
