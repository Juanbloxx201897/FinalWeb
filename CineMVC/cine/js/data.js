/* =========================================================
   data.js — Datos simulados (mock).
   Cuando integres con ASP.NET Core MVC + Entity Framework,
   reemplaza estas funciones por llamadas fetch() a tu API:
   GET    /api/funciones
   GET    /api/funciones/{id}
   POST   /api/funciones
   PUT    /api/funciones/{id}
   DELETE /api/funciones/{id}
   ========================================================= */

const STORAGE_KEY = 'cine_funciones_v1';

const SEED_FUNCIONES = [
  { Id: 1,  Pelicula: 'Dune: Parte Dos',          Sala: 'Sala 1 - IMAX',     FechaFuncion: '2026-06-15T19:30:00', Disponible: true  },
  { Id: 2,  Pelicula: 'Oppenheimer',              Sala: 'Sala 2 - Premium',  FechaFuncion: '2026-06-15T21:00:00', Disponible: true  },
  { Id: 3,  Pelicula: 'Spider-Man: Beyond',       Sala: 'Sala 3 - 3D',       FechaFuncion: '2026-06-16T17:00:00', Disponible: false },
  { Id: 4,  Pelicula: 'Avatar 3',                 Sala: 'Sala 1 - IMAX',     FechaFuncion: '2026-06-16T20:00:00', Disponible: true  },
  { Id: 5,  Pelicula: 'Mission Impossible 8',     Sala: 'Sala 4 - Standard', FechaFuncion: '2026-06-17T18:30:00', Disponible: true  },
  { Id: 6,  Pelicula: 'Wonka',                    Sala: 'Sala 5 - Familiar', FechaFuncion: '2026-06-17T15:00:00', Disponible: true  },
  { Id: 7,  Pelicula: 'The Batman 2',             Sala: 'Sala 2 - Premium',  FechaFuncion: '2026-06-18T22:00:00', Disponible: false },
  { Id: 8,  Pelicula: 'Inside Out 2',             Sala: 'Sala 5 - Familiar', FechaFuncion: '2026-06-18T16:00:00', Disponible: true  },
  { Id: 9,  Pelicula: 'Gladiator II',             Sala: 'Sala 1 - IMAX',     FechaFuncion: '2026-06-19T21:30:00', Disponible: true  },
  { Id: 10, Pelicula: 'Joker: Folie à Deux',      Sala: 'Sala 3 - 3D',       FechaFuncion: '2026-06-19T19:00:00', Disponible: false },
  { Id: 11, Pelicula: 'Deadpool & Wolverine',     Sala: 'Sala 2 - Premium',  FechaFuncion: '2026-06-20T20:30:00', Disponible: true  },
  { Id: 12, Pelicula: 'Furiosa',                  Sala: 'Sala 4 - Standard', FechaFuncion: '2026-06-20T18:00:00', Disponible: true  },
  { Id: 13, Pelicula: 'Kung Fu Panda 4',          Sala: 'Sala 5 - Familiar', FechaFuncion: '2026-06-21T14:30:00', Disponible: true  },
  { Id: 14, Pelicula: 'Civil War',                Sala: 'Sala 3 - 3D',       FechaFuncion: '2026-06-21T22:30:00', Disponible: false },
  { Id: 15, Pelicula: 'Twisters',                 Sala: 'Sala 1 - IMAX',     FechaFuncion: '2026-06-22T19:00:00', Disponible: true  },
];

const DataService = {
  _load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_FUNCIONES));
      return [...SEED_FUNCIONES];
    }
    try { return JSON.parse(raw); } catch { return [...SEED_FUNCIONES]; }
  },
  _save(list) { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); },

  // GET /api/funciones
  getAll() { return this._load(); },

  // GET /api/funciones/{id}
  getById(id) { return this._load().find(f => f.Id === Number(id)) || null; },

  // POST /api/funciones
  create(funcion) {
    const list = this._load();
    const nextId = list.reduce((m, f) => Math.max(m, f.Id), 0) + 1;
    const nueva = { Id: nextId, ...funcion };
    list.push(nueva);
    this._save(list);
    return nueva;
  },

  // PUT /api/funciones/{id}
  update(id, funcion) {
    const list = this._load();
    const idx = list.findIndex(f => f.Id === Number(id));
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...funcion, Id: Number(id) };
    this._save(list);
    return list[idx];
  },

  // DELETE /api/funciones/{id}
  remove(id) {
    const list = this._load().filter(f => f.Id !== Number(id));
    this._save(list);
    return true;
  },

  reset() { localStorage.removeItem(STORAGE_KEY); return this._load(); }
};

window.DataService = DataService;
