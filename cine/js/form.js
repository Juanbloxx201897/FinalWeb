/* form.js — Crear / Editar función (formulario compartido) */
document.addEventListener('layout:ready', () => {
  const id = Utils.getQueryParam('id');
  const isEdit = !!id;

  const form = document.getElementById('funcionForm');
  const $pelicula = document.getElementById('pelicula');
  const $sala = document.getElementById('sala');
  const $fecha = document.getElementById('fechaFuncion');
  const $disponible = document.getElementById('disponible');
  const $title = document.getElementById('formTitle');
  const $subtitle = document.getElementById('formSubtitle');
  const $submitBtn = document.getElementById('submitBtn');

  if (isEdit) {
    const f = DataService.getById(id);
    if (!f) {
      Utils.toast('Función no encontrada', 'danger');
      setTimeout(() => location.href = 'funciones.html', 1200);
      return;
    }
    $title.textContent = 'Editar función';
    $subtitle.textContent = `Modificando #${String(f.Id).padStart(3,'0')}`;
    $submitBtn.innerHTML = '<i class="bi bi-check2-circle"></i> Guardar cambios';
    $pelicula.value = f.Pelicula;
    $sala.value = f.Sala;
    $fecha.value = Utils.toInputDateTime(f.FechaFuncion);
    $disponible.checked = f.Disponible;
  } else {
    // Default: ahora + 1h
    const d = new Date(); d.setHours(d.getHours() + 1, 0, 0, 0);
    $fecha.value = Utils.toInputDateTime(d.toISOString());
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    e.stopPropagation();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      Utils.toast('Revisa los campos del formulario', 'danger');
      return;
    }
    const data = {
      Pelicula: $pelicula.value.trim(),
      Sala: $sala.value,
      FechaFuncion: new Date($fecha.value).toISOString(),
      Disponible: $disponible.checked,
    };
    if (isEdit) {
      DataService.update(id, data);
      Utils.toast('Función actualizada correctamente', 'success');
    } else {
      DataService.create(data);
      Utils.toast('Función creada correctamente', 'success');
    }
    setTimeout(() => location.href = 'funciones.html', 800);
  });
});
