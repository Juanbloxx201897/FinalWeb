# Sistema de Gestión de Funciones de Cine — Frontend

Panel administrativo moderno construido con **Bootstrap 5 + HTML5 + CSS3 + JavaScript vanilla**, listo para integrarse con un backend en **ASP.NET Core MVC + Entity Framework**.

## Estructura de carpetas

```
cine/
├── index.html              → Dashboard (página principal)
├── funciones.html          → Listado / gestión de funciones
├── crear.html              → Formulario de creación
├── editar.html             → Formulario de edición
├── detalle.html            → Vista detallada de una función
│
├── css/
│   └── styles.css          → Tema oscuro, variables, componentes
│
├── js/
│   ├── app.js              → Layout: sidebar, navbar, helpers (Utils)
│   ├── data.js             → Capa de datos (mock) — reemplazar por fetch a la API
│   ├── dashboard.js        → Lógica del dashboard (stats + Chart.js)
│   ├── funciones.js        → Listado, búsqueda, filtros, paginación, eliminar
│   ├── form.js             → Crear / Editar (formulario compartido)
│   └── detalle.js          → Vista de detalle
│
├── data/
│   └── funciones.json      → Datos de ejemplo en JSON
│
└── README.md
```

## Ubicación recomendada en un proyecto ASP.NET Core MVC

Cuando integres con tu backend, coloca los archivos así dentro del proyecto MVC:

```
MiProyecto/
├── wwwroot/
│   ├── css/styles.css              ← desde cine/css/
│   ├── js/                         ← desde cine/js/ (todos los .js)
│   └── lib/                        ← Bootstrap, Bootstrap Icons, Chart.js (opcional)
│
├── Views/
│   ├── Shared/_Layout.cshtml       ← navbar + sidebar (de app.js convertido a Razor)
│   ├── Funciones/
│   │   ├── Index.cshtml            ← reemplaza funciones.html
│   │   ├── Create.cshtml           ← reemplaza crear.html
│   │   ├── Edit.cshtml             ← reemplaza editar.html
│   │   ├── Details.cshtml          ← reemplaza detalle.html
│   │   └── Delete.cshtml           ← (o usar modal de Bootstrap como ahora)
│   └── Home/Index.cshtml           ← reemplaza index.html (Dashboard)
│
├── Controllers/FuncionesController.cs
├── Models/Funcion.cs
└── Data/ApplicationDbContext.cs
```

## Modelo C# sugerido

```csharp
public class Funcion
{
    public int Id { get; set; }
    public string Pelicula { get; set; }
    public string Sala { get; set; }
    public DateTime FechaFuncion { get; set; }
    public bool Disponible { get; set; }
}
```

## Cómo reemplazar los datos simulados

Toda la persistencia está aislada en `js/data.js` (objeto `DataService`).
Cuando tengas el backend, reemplaza cada método por una llamada `fetch()`:

```js
const DataService = {
  async getAll()         { return (await fetch('/api/funciones')).json(); },
  async getById(id)      { return (await fetch(`/api/funciones/${id}`)).json(); },
  async create(funcion)  { return (await fetch('/api/funciones', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(funcion) })).json(); },
  async update(id, f)    { return (await fetch(`/api/funciones/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(f) })).json(); },
  async remove(id)       { return (await fetch(`/api/funciones/${id}`, { method:'DELETE' })).ok; },
};
```

Después marca como `async` los lugares donde se usa (`dashboard.js`, `funciones.js`, `form.js`, `detalle.js`) y antepón `await`.

## Endpoints REST sugeridos para el `FuncionesController`

| Método | Ruta                       | Acción              |
|--------|----------------------------|---------------------|
| GET    | `/api/funciones`           | Listar todas        |
| GET    | `/api/funciones/{id}`      | Obtener por Id      |
| POST   | `/api/funciones`           | Crear               |
| PUT    | `/api/funciones/{id}`      | Actualizar          |
| DELETE | `/api/funciones/{id}`      | Eliminar            |

## Características incluidas

- Diseño profesional oscuro tipo admin moderno
- Sidebar lateral colapsable + navbar superior fija
- Bootstrap Icons en toda la interfaz
- Tarjetas estadísticas + gráficos (Chart.js)
- Tabla responsive con búsqueda en tiempo real, filtros y ordenamiento
- Paginación
- Formularios con validación visual de Bootstrap
- Modal de confirmación para eliminar
- Toasts de notificación
- 100% responsive
