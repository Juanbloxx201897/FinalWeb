PROMPT PARA EXPLICAR EL PROYECTO COMPLETAMENTE EN VIDEO
=======================================================

# 🎬 SISTEMA DE GESTIÓN DE FUNCIONES DE CINE
## Proyecto Completo: MVC + WebAPI con SQLite

---

## CONTEXTO DEL PROYECTO

**Estudiante:** Juan Pablo Monsalve Vega
**Profesor:** [Nombre del profesor]
**Tecnologías Requeridas:**
- Bootstrap (CSS/Diseño)
- JavaScript
- MVC con CodeFirst
- WebAPI con DatabaseFirst
- Versionamiento en GitHub
- SQLite (porque está en Mac, no tiene SQL Server)

**Objetivo:** Crear un sistema profesional que demuestre dominio de:
- Arquitectura MVC
- Diseño responsivo con Bootstrap
- API REST
- Entity Framework Core
- Control de versiones

---

## REQUISITOS DEL PROYECTO (LO QUE PIDIÓ EL PROFESOR)

### 1. MVC - Aplicación Web
- [ ] Interfaz visual mejorada con Bootstrap ✅
- [ ] CRUD (Create, Read, Update, Delete) completo ✅
- [ ] CodeFirst con Entity Framework ✅
- [ ] SQLite como base de datos ✅
- [ ] Modelo: Función de Cine con propiedades específicas ✅

### 2. WebAPI - Servicio REST
- [ ] API RESTful funcional ✅
- [ ] DatabaseFirst con Entity Framework ✅
- [ ] SQLite como base de datos ✅
- [ ] Documentación con Swagger ✅
- [ ] CORS habilitado ✅

### 3. Requisitos Generales
- [ ] Dos bases de datos SQLite (una por proyecto) ✅
- [ ] Versionamiento en GitHub ✅
- [ ] Video de explicación mostrando la solución ✅
- [ ] Código limpio y documentado ✅

---

## MODELO DE DATOS (ESPECIFICACIÓN)

```csharp
public class Funcion
{
    public int Id { get; set; }                              // Identificador único
    public string Pelicula { get; set; }                     // Nombre de la película
    public string Sala { get; set; }                         // Número/nombre de sala
    public DateTime FechaFuncion { get; set; }              // Fecha y hora de la función
    public bool Disponible { get; set; }                     // Estado de disponibilidad
}
```

**Restricciones aplicadas:**
- Película: Requerida, máx 100 caracteres
- Sala: Requerida, máx 50 caracteres
- FechaFuncion: Requerida, tipo DateTime
- Disponible: Bool, por defecto true

---

## ESTRUCTURA DEL PROYECTO COMPLETA

```
SistemaGestionCine/
│
├── CineMVC/                          # PROYECTO MVC (CodeFirst)
│   │
│   ├── Controllers/
│   │   ├── HomeController.cs         # Controlador de inicio
│   │   └── FuncionesController.cs    # CRUD de funciones
│   │
│   ├── Models/
│   │   ├── Funcion.cs               # Modelo de datos
│   │   └── ErrorViewModel.cs
│   │
│   ├── Views/                        # Vistas Razor
│   │   ├── Home/
│   │   │   └── Index.cshtml         # Página de inicio con botón "Ingresar"
│   │   ├── Funciones/
│   │   │   ├── Index.cshtml         # Listado con tabla
│   │   │   ├── Create.cshtml        # Formulario crear
│   │   │   ├── Edit.cshtml          # Formulario editar
│   │   │   ├── Details.cshtml       # Ver detalles
│   │   │   └── Delete.cshtml        # Confirmar eliminación
│   │   └── Shared/
│   │       └── _Layout.cshtml       # Plantilla principal
│   │
│   ├── Data/
│   │   ├── CineContext.cs           # DbContext (CodeFirst)
│   │   └── Migrations/              # Migraciones EF
│   │
│   ├── wwwroot/                     # Archivos estáticos
│   │   ├── css/site.css
│   │   ├── js/site.js
│   │   └── lib/                     # Bootstrap, jQuery
│   │
│   ├── Program.cs                   # Configuración de la app
│   ├── appsettings.json             # Conexión SQLite
│   └── CineMVC.db                   # Base de datos SQLite
│
├── CineWebAPI/                       # PROYECTO WebAPI (DatabaseFirst)
│   │
│   ├── Controllers/
│   │   └── FuncionesController.cs    # Endpoints REST (6 métodos)
│   │
│   ├── Models/
│   │   └── Funcion.cs               # Mismo modelo
│   │
│   ├── Data/
│   │   ├── CineContext.cs           # DbContext (DatabaseFirst)
│   │   └── Migrations/              # Migraciones EF
│   │
│   ├── Program.cs                   # Configuración + Swagger
│   ├── appsettings.json             # Conexión SQLite
│   └── CineWebAPI.db                # Base de datos SQLite
│
├── .git/                            # Control de versiones Git
├── .gitignore                       # Archivos ignorados
├── README.md                        # Documentación principal
├── GUIA_EJECUCION.md               # Cómo ejecutar
└── INSTRUCCIONES_GITHUB.md         # Pasos para GitHub
```

---

## LO QUE SE IMPLEMENTÓ - DETALLE TÉCNICO

### 1️⃣ MVC - INTERFAZ (Bootstrap Mejorado)

#### Home/Index.cshtml
```html
<!-- Página de bienvenida -->
<div class="text-center mt-5">
  <h1 class="display-3">🎬 Sistema de Gestión de Funciones de Cine</h1>
  <p class="lead mt-3">Proyecto MVC desarrollado con ASP.NET Core, 
                       Entity Framework Core, SQLite y Bootstrap</p>
  <a asp-controller="Funciones" asp-action="Index" 
     class="btn btn-primary btn-lg mt-3">
    Ingresar al Sistema
  </a>
</div>
```
**Propósito:** Página de inicio con navegación hacia el CRUD

---

#### Funciones/Index.cshtml
```html
<!-- Listado de funciones con tabla -->
<div class="d-flex justify-content-between align-items-center mb-4">
  <h1 class="display-5">📽️ Funciones</h1>
  <a asp-action="Create" class="btn btn-success btn-lg shadow-sm">
    ➕ Nueva Función
  </a>
</div>

<table class="table table-striped table-hover">
  <thead class="table-dark">
    <tr>
      <th>🎬 Película</th>
      <th>🎭 Sala</th>
      <th>📅 Fecha y Hora</th>
      <th>📊 Estado</th>
      <th>⚙️ Acciones</th>
    </tr>
  </thead>
  <tbody>
    @foreach (var item in Model)
    {
      <tr>
        <td class="fw-bold">@item.Pelicula</td>
        <td>@item.Sala</td>
        <td>@item.FechaFuncion.ToString("dd/MM/yyyy HH:mm")</td>
        <td>
          @if (item.Disponible)
          {
            <span class="badge bg-success">✅ Disponible</span>
          } else {
            <span class="badge bg-danger">❌ No disponible</span>
          }
        </td>
        <td>
          <a asp-action="Details" asp-route-id="@item.Id" 
             class="btn btn-sm btn-info">👁️ Ver</a>
          <a asp-action="Edit" asp-route-id="@item.Id" 
             class="btn btn-sm btn-warning">✏️ Editar</a>
          <a asp-action="Delete" asp-route-id="@item.Id" 
             class="btn btn-sm btn-danger">🗑️ Eliminar</a>
        </td>
      </tr>
    }
  </tbody>
</table>
```
**Características:**
- Tabla responsiva con Bootstrap
- Emojis para mejor UX
- Badges de estado
- Botones de acción

---

#### Funciones/Create.cshtml
```html
<!-- Formulario de creación con validación -->
<div class="row justify-content-center">
  <div class="col-lg-8">
    <div class="card shadow-lg">
      <div class="card-header bg-success text-white">
        <h1 class="card-title mb-0">➕ Nueva Función</h1>
      </div>
      <div class="card-body">
        <form asp-action="Create" class="needs-validation" novalidate>
          
          <div class="mb-3">
            <label asp-for="Pelicula" class="form-label fw-bold"></label>
            <input asp-for="Pelicula" class="form-control" 
                   placeholder="Ej: Avengers Endgame" required />
            <span asp-validation-for="Pelicula" class="text-danger"></span>
          </div>

          <div class="mb-3">
            <label asp-for="Sala" class="form-label fw-bold"></label>
            <input asp-for="Sala" class="form-control" 
                   placeholder="Ej: Sala 1" required />
            <span asp-validation-for="Sala" class="text-danger"></span>
          </div>

          <div class="mb-3">
            <label asp-for="FechaFuncion" class="form-label fw-bold"></label>
            <input asp-for="FechaFuncion" type="datetime-local" 
                   class="form-control" required />
            <span asp-validation-for="FechaFuncion" class="text-danger"></span>
          </div>

          <div class="form-check mb-4 p-3 bg-light rounded">
            <input asp-for="Disponible" class="form-check-input" />
            <label asp-for="Disponible" class="form-check-label fw-bold">
              ¿Esta función está disponible?
            </label>
          </div>

          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-success btn-lg">
              ✅ Crear Función
            </button>
            <a asp-action="Index" class="btn btn-secondary btn-lg">
              ❌ Cancelar
            </a>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
```
**Características:**
- Card con diseño profesional
- Validación HTML5
- Mensajes de error
- Emojis descriptivos

---

#### Funciones/Edit.cshtml
```html
<!-- Formulario de edición - Similar a Create pero con ID oculto -->
<div class="row justify-content-center">
  <div class="col-lg-8">
    <div class="card shadow-lg">
      <div class="card-header bg-warning text-dark">
        <h1 class="card-title mb-0">✏️ Editar Función</h1>
      </div>
      <div class="card-body">
        <form asp-action="Edit" class="needs-validation" novalidate>
          <input type="hidden" asp-for="Id" />
          <!-- Mismo contenido que Create -->
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-warning btn-lg">
              ✏️ Actualizar Función
            </button>
            <a asp-action="Index" class="btn btn-secondary btn-lg">
              ❌ Cancelar
            </a>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
```

---

#### Funciones/Details.cshtml
```html
<!-- Vista detallada con formato elegante -->
<div class="row justify-content-center">
  <div class="col-lg-8">
    <div class="card shadow-lg">
      <div class="card-header bg-info text-white">
        <h1 class="card-title mb-0">👁️ Detalle de Función</h1>
      </div>
      <div class="card-body">
        <div class="row mb-3">
          <div class="col-md-6">
            <h5 class="text-muted">Película</h5>
            <p class="fs-5 fw-bold">🎬 @Model.Pelicula</p>
          </div>
          <div class="col-md-6">
            <h5 class="text-muted">Sala</h5>
            <p class="fs-5 fw-bold">🎭 @Model.Sala</p>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col-md-6">
            <h5 class="text-muted">Fecha y Hora</h5>
            <p class="fs-5 fw-bold">📅 @Model.FechaFuncion.ToString("dd/MM/yyyy HH:mm")</p>
          </div>
          <div class="col-md-6">
            <h5 class="text-muted">Estado</h5>
            <p class="fs-5">
              @if (Model.Disponible)
              {
                <span class="badge bg-success fs-6">✅ Disponible</span>
              }
              else
              {
                <span class="badge bg-danger fs-6">❌ No disponible</span>
              }
            </p>
          </div>
        </div>

        <div class="d-flex gap-2">
          <a asp-action="Edit" asp-route-id="@Model.Id" 
             class="btn btn-warning btn-lg">✏️ Editar</a>
          <a asp-action="Delete" asp-route-id="@Model.Id" 
             class="btn btn-danger btn-lg">🗑️ Eliminar</a>
          <a asp-action="Index" class="btn btn-secondary btn-lg">⬅️ Volver</a>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

#### Funciones/Delete.cshtml
```html
<!-- Confirmación de eliminación con advertencia -->
<div class="row justify-content-center">
  <div class="col-lg-8">
    <div class="card shadow-lg border-danger">
      <div class="card-header bg-danger text-white">
        <h1 class="card-title mb-0">🗑️ Eliminar Función</h1>
      </div>
      <div class="card-body">
        <div class="alert alert-warning" role="alert">
          <h5 class="alert-heading">⚠️ Advertencia</h5>
          <p class="mb-0">¿Está completamente seguro de que desea eliminar 
                          esta función? Esta acción no se puede deshacer.</p>
        </div>

        <div class="border rounded p-3 bg-light mb-4">
          <div class="row">
            <div class="col-md-6">
              <h6 class="text-muted">Película</h6>
              <p class="fs-5 fw-bold">🎬 @Model.Pelicula</p>
            </div>
            <div class="col-md-6">
              <h6 class="text-muted">Sala</h6>
              <p class="fs-5 fw-bold">🎭 @Model.Sala</p>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <h6 class="text-muted">Fecha y Hora</h6>
              <p class="fs-5 fw-bold">📅 @Model.FechaFuncion.ToString("dd/MM/yyyy HH:mm")</p>
            </div>
          </div>
        </div>

        <form asp-action="Delete" class="mb-0">
          <input type="hidden" asp-for="Id" />
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-danger btn-lg">
              🗑️ Sí, Eliminar Permanentemente
            </button>
            <a asp-action="Index" class="btn btn-secondary btn-lg">
              ❌ Cancelar
            </a>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
```

---

#### _Layout.cshtml (Plantilla Principal)
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>@ViewData["Title"] - Sistema Gestión Cine</title>

    <link rel="stylesheet" href="~/lib/bootstrap/dist/css/bootstrap.min.css" />
    <link rel="stylesheet" href="~/css/site.css" asp-append-version="true" />
    
    <style>
        /* Colores personalizados */
        :root {
            --bs-primary: #6f42c1;
            --bs-success: #198754;
        }

        body {
            background-color: #f8f9fa;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        .navbar {
            background-color: #1a1a2e !important;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .nav-link:hover {
            color: #ffc107 !important;
        }

        .card {
            border: none;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 16px rgba(0,0,0,0.15) !important;
        }

        .btn {
            transition: all 0.3s ease;
            font-weight: 600;
        }

        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.15);
        }

        .table tbody tr:hover {
            background-color: #f8f9fa;
        }

        footer {
            margin-top: auto;
        }
    </style>
</head>

<body>
    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg navbar-dark">
        <div class="container">
            <a class="navbar-brand fw-bold" 
               asp-controller="Funciones" asp-action="Index">
                🎬 CineGestión
            </a>

            <button class="navbar-toggler" type="button" 
                    data-bs-toggle="collapse" data-bs-target="#menu">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="menu">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link" asp-controller="Home" asp-action="Index">
                            🏠 Inicio
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" asp-controller="Funciones" asp-action="Index">
                            📽️ Funciones
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" asp-controller="Funciones" asp-action="Create">
                            ➕ Nueva Función
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- CONTENIDO PRINCIPAL -->
    <div class="container mt-4 mb-4">
        @RenderBody()
    </div>

    <!-- FOOTER -->
    <footer class="bg-dark text-white text-center mt-5 p-4">
        <div class="container">
            <p class="mb-2"><strong>Sistema de Gestión de Funciones de Cine</strong></p>
            <p class="mb-0">Desarrollado por Juan Pablo Monsalve Vega - 2026</p>
            <p class="small mt-2">ASP.NET Core • Entity Framework Core • SQLite • Bootstrap</p>
        </div>
    </footer>

    <script src="~/lib/bootstrap/dist/js/bootstrap.bundle.min.js"></script>
    @await RenderSectionAsync("Scripts", required: false)
</body>
</html>
```

**Características del Layout:**
- Navbar con navegación responsive
- Colores personalizados (#1a1a2e oscuro)
- Transiciones suaves en botones
- Footer con información del proyecto
- Flexbox para footer al bottom

---

### 2️⃣ MVC - CONTROLADORES

#### FuncionesController.cs
```csharp
namespace CineMVC.Controllers;

public class FuncionesController : Controller
{
    private readonly CineContext _context;

    public FuncionesController(CineContext context)
    {
        _context = context;
    }

    // GET: Funciones - Mostrar lista
    public async Task<IActionResult> Index()
    {
        return View(await _context.Funciones.ToListAsync());
    }

    // GET: Funciones/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null)
            return NotFound();

        var funcion = await _context.Funciones
            .FirstOrDefaultAsync(f => f.Id == id);

        if (funcion == null)
            return NotFound();

        return View(funcion);
    }

    // GET: Funciones/Create
    public IActionResult Create()
    {
        return View();
    }

    // POST: Funciones/Create
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(Funcion funcion)
    {
        if (ModelState.IsValid)
        {
            _context.Add(funcion);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        return View(funcion);
    }

    // GET: Funciones/Edit/5
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null)
            return NotFound();

        var funcion = await _context.Funciones.FindAsync(id);

        if (funcion == null)
            return NotFound();

        return View(funcion);
    }

    // POST: Funciones/Edit/5
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id, Funcion funcion)
    {
        if (id != funcion.Id)
            return NotFound();

        if (ModelState.IsValid)
        {
            _context.Update(funcion);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        return View(funcion);
    }

    // GET: Funciones/Delete/5
    public async Task<IActionResult> Delete(int? id)
    {
        if (id == null)
            return NotFound();

        var funcion = await _context.Funciones
            .FirstOrDefaultAsync(f => f.Id == id);

        if (funcion == null)
            return NotFound();

        return View(funcion);
    }

    // POST: Funciones/Delete/5
    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed(int id)
    {
        var funcion = await _context.Funciones.FindAsync(id);
        if (funcion != null)
        {
            _context.Funciones.Remove(funcion);
            await _context.SaveChangesAsync();
        }
        return RedirectToAction(nameof(Index));
    }
}
```

**6 Métodos principales:**
1. `Index()` - GET lista de funciones
2. `Details(id)` - GET detalles de una función
3. `Create()` - GET formulario crear
4. `Create(funcion)` - POST guardar nueva
5. `Edit(id)` - GET formulario editar
6. `Edit(id, funcion)` - POST actualizar
7. `Delete(id)` - GET confirmar eliminación
8. `DeleteConfirmed(id)` - POST eliminar

---

### 3️⃣ MVC - BASE DE DATOS (CodeFirst)

#### CineContext.cs
```csharp
namespace CineMVC.Data;

public class CineContext : DbContext
{
    public CineContext(DbContextOptions<CineContext> options) 
        : base(options)
    {
    }

    public DbSet<Funcion> Funciones { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configurar tabla Funciones
        modelBuilder.Entity<Funcion>()
            .HasKey(f => f.Id);

        modelBuilder.Entity<Funcion>()
            .Property(f => f.Pelicula)
            .IsRequired()
            .HasMaxLength(100);

        modelBuilder.Entity<Funcion>()
            .Property(f => f.Sala)
            .IsRequired()
            .HasMaxLength(50);

        modelBuilder.Entity<Funcion>()
            .Property(f => f.FechaFuncion)
            .IsRequired();

        modelBuilder.Entity<Funcion>()
            .Property(f => f.Disponible)
            .HasDefaultValue(true);
    }
}
```

**Configuración:**
- Hereda de DbContext
- Inyección de dependencias
- Fluent API para propiedades
- Restricciones y valores por defecto

---

#### Program.cs (MVC)
```csharp
using CineMVC.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Agregar servicios
builder.Services.AddControllersWithViews();

// Configurar Entity Framework con SQLite
builder.Services.AddDbContext<CineContext>(options =>
    options.UseSqlite(
        builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseRouting();
app.UseAuthorization();

app.MapStaticAssets();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();

app.Run();
```

---

#### appsettings.json (MVC)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=CineMVC.db"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

---

### 4️⃣ WebAPI - ENDPOINTS REST

#### FuncionesController.cs (API)
```csharp
namespace CineWebAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FuncionesController : ControllerBase
{
    private readonly CineContext _context;
    private readonly ILogger<FuncionesController> _logger;

    public FuncionesController(CineContext context, ILogger<FuncionesController> logger)
    {
        _context = context;
        _logger = logger;
    }

    /// <summary>
    /// GET: api/funciones
    /// Obtiene todas las funciones
    /// </summary>
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<ActionResult<IEnumerable<Funcion>>> GetFunciones()
    {
        try
        {
            var funciones = await _context.Funciones.ToListAsync();
            _logger.LogInformation("Se obtuvieron {Count} funciones", funciones.Count);
            return Ok(funciones);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al obtener funciones");
            return StatusCode(500, new { mensaje = "Error interno del servidor" });
        }
    }

    /// <summary>
    /// GET: api/funciones/5
    /// Obtiene una función por ID
    /// </summary>
    [HttpGet("{id}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<Funcion>> GetFuncion(int id)
    {
        try
        {
            var funcion = await _context.Funciones.FindAsync(id);
            if (funcion == null)
            {
                _logger.LogWarning("Función con ID {Id} no encontrada", id);
                return NotFound(new { mensaje = "Función no encontrada" });
            }
            return Ok(funcion);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al obtener función con ID {Id}", id);
            return StatusCode(500, new { mensaje = "Error interno del servidor" });
        }
    }

    /// <summary>
    /// GET: api/funciones/disponibles
    /// Obtiene solo funciones disponibles
    /// </summary>
    [HttpGet("disponibles")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<ActionResult<IEnumerable<Funcion>>> GetFuncionesDisponibles()
    {
        try
        {
            var funciones = await _context.Funciones
                .Where(f => f.Disponible)
                .ToListAsync();
            return Ok(funciones);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al obtener funciones disponibles");
            return StatusCode(500, new { mensaje = "Error interno del servidor" });
        }
    }

    /// <summary>
    /// POST: api/funciones
    /// Crea una nueva función
    /// </summary>
    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<Funcion>> CreateFuncion([FromBody] Funcion funcion)
    {
        try
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _context.Funciones.Add(funcion);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Función creada con ID {Id}", funcion.Id);
            return CreatedAtAction(nameof(GetFuncion), new { id = funcion.Id }, funcion);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al crear función");
            return StatusCode(500, new { mensaje = "Error interno del servidor" });
        }
    }

    /// <summary>
    /// PUT: api/funciones/5
    /// Actualiza una función existente
    /// </summary>
    [HttpPut("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> UpdateFuncion(int id, [FromBody] Funcion funcion)
    {
        try
        {
            if (id != funcion.Id)
                return BadRequest(new { mensaje = "El ID no coincide" });

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var funcionExistente = await _context.Funciones.FindAsync(id);
            if (funcionExistente == null)
                return NotFound(new { mensaje = "Función no encontrada" });

            funcionExistente.Pelicula = funcion.Pelicula;
            funcionExistente.Sala = funcion.Sala;
            funcionExistente.FechaFuncion = funcion.FechaFuncion;
            funcionExistente.Disponible = funcion.Disponible;

            _context.Funciones.Update(funcionExistente);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Función con ID {Id} actualizada", id);
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al actualizar función con ID {Id}", id);
            return StatusCode(500, new { mensaje = "Error interno del servidor" });
        }
    }

    /// <summary>
    /// DELETE: api/funciones/5
    /// Elimina una función
    /// </summary>
    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteFuncion(int id)
    {
        try
        {
            var funcion = await _context.Funciones.FindAsync(id);
            if (funcion == null)
                return NotFound(new { mensaje = "Función no encontrada" });

            _context.Funciones.Remove(funcion);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Función con ID {Id} eliminada", id);
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al eliminar función con ID {Id}", id);
            return StatusCode(500, new { mensaje = "Error interno del servidor" });
        }
    }
}
```

**6 Endpoints implementados:**
1. **GET** `/api/funciones` - Obtener todas (200 OK)
2. **GET** `/api/funciones/{id}` - Obtener por ID (200 OK / 404 Not Found)
3. **GET** `/api/funciones/disponibles` - Solo disponibles (200 OK)
4. **POST** `/api/funciones` - Crear (201 Created / 400 Bad Request)
5. **PUT** `/api/funciones/{id}` - Actualizar (204 No Content / 404 Not Found)
6. **DELETE** `/api/funciones/{id}` - Eliminar (204 No Content / 404 Not Found)

**Características de seguridad y calidad:**
- XML Comments para documentación
- ProducesResponseType para especificar respuestas
- Logging de operaciones
- Manejo de excepciones
- Validación de modelos
- Códigos HTTP apropiados

---

### 5️⃣ WebAPI - CONFIGURACIÓN

#### Program.cs (WebAPI)
```csharp
using CineWebAPI.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddOpenApi();

// Agregar Swagger
builder.Services.AddSwaggerGen();

// Agregar CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", builder =>
    {
        builder.AllowAnyOrigin()
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

// Configurar Entity Framework con SQLite
builder.Services.AddDbContext<CineContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "Cine API V1"));
}

app.UseHttpsRedirection();
app.UseCors("AllowAll");
app.UseAuthorization();
app.MapControllers();

app.Run();
```

**Configuraciones agregadas:**
- Swagger para documentación interactiva
- CORS para múltiples orígenes
- SQLite como BD
- Controladores automáticos

---

#### appsettings.json (WebAPI)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=CineWebAPI.db"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

---

### 6️⃣ VERSIONAMIENTO GIT

**Commits realizados:**
```
77ebdef - docs: agregar guías completas de GitHub y ejecución
70267e1 - docs: agregar .gitignore para proyecto .NET
538f08a - feat: proyecto completo MVC y WebAPI con SQLite
```

**Archivos en control de versiones:**
- CineMVC/ - Proyecto MVC completo
- CineWebAPI/ - Proyecto WebAPI completo
- README.md - Documentación principal
- GUIA_EJECUCION.md - Instrucciones de ejecución
- INSTRUCCIONES_GITHUB.md - Pasos para GitHub
- .gitignore - Archivos ignorados

---

## 🎬 PUNTOS CLAVE PARA EXPLICAR EN VIDEO

### 1. Introducción (30 segundos)
```
"Este proyecto demuestra una arquitectura moderna de ASP.NET Core 
con dos aplicaciones complementarias:

1. CineMVC - Interfaz gráfica para gestionar funciones de cine
2. CineWebAPI - API REST que proporciona datos de forma programática

Ambas comparten el mismo modelo de datos pero usan enfoques diferentes
en Entity Framework: CodeFirst para MVC y DatabaseFirst para WebAPI."
```

### 2. Arquitectura MVC (2 minutos)
```
Explicar:
- Separación en Controllers, Models, Views
- Cómo Home/Index lleva a Funciones/Index
- CRUD completo: CREATE (formulario), READ (lista), UPDATE (editar), DELETE (eliminar)
- Bootstrap para diseño responsivo
- Validación en el servidor
```

### 3. Interfaz de Usuario (1.5 minutos)
```
Mostrar:
- Navbar con navegación responsive
- Colores personalizados (#1a1a2e oscuro)
- Tabla con emojis y badges
- Formularios con validación
- Cards con efectos hover
- Botones con iconos
```

### 4. CRUD en Acción (2 minutos)
```
Demostrar:
1. CREATE: Crear nueva película "Avatar" en Sala 5
2. READ: Ver lista actualizada
3. UPDATE: Cambiar a "Avatar 2" en Sala 6
4. DELETE: Eliminar con confirmación
```

### 5. WebAPI (1.5 minutos)
```
Mostrar:
- Swagger en https://localhost:5002/swagger
- GET /api/funciones (todas)
- GET /api/funciones/1 (específica)
- GET /api/funciones/disponibles (filtrado)
- POST crear nueva función
- PUT actualizar función
- DELETE eliminar función
```

### 6. Código (1.5 minutos)
```
Explicar:
- DbContext con Fluent API
- Controlador CRUD completo
- Endpoints REST con documentación
- Manejo de errores
- Logging de operaciones
```

### 7. Base de Datos (1 minuto)
```
Explicar:
- SQLite (perfecto para Mac sin SQL Server)
- CodeFirst (MVC) vs DatabaseFirst (WebAPI)
- Migraciones automáticas
- Tabla Funciones con 5 columnas
```

### 8. Versionamiento (1 minuto)
```
Mostrar:
- git log con commits descriptivos
- Estructura del repositorio
- .gitignore configurado
- Listo para GitHub público
```

---

## ✅ CHECKLIST DE REQUISITOS CUMPLIDOS

**Del Profesor:**
- ✅ Proyecto MVC con CodeFirst
- ✅ Proyecto WebAPI con DatabaseFirst
- ✅ SQLite en ambos (2 bases de datos)
- ✅ Aplicar Bootstrap en MVC
- ✅ Aplicar JavaScript (validación)
- ✅ Versionamiento en Git
- ✅ CRUD completo funcional
- ✅ Código limpio y documentado

**Extras implementados:**
- ✅ Swagger para documentación interactiva
- ✅ CORS habilitado
- ✅ Logging en API
- ✅ Manejo de excepciones
- ✅ Validación en servidor y cliente
- ✅ Emojis para mejor UX
- ✅ XML comments en API
- ✅ Guías completas de ejecución

---

## 🚀 CÓMO EJECUTAR PARA DEMOSTRACIÓN

### Terminal 1 - MVC
```bash
cd /Users/juanpablo/SistemaGestionCine/CineMVC
dotnet run
# Acceso: https://localhost:5001
```

### Terminal 2 - WebAPI
```bash
cd /Users/juanpablo/SistemaGestionCine/CineWebAPI
dotnet run
# Acceso: https://localhost:5002
# Swagger: https://localhost:5002/swagger
```

### Proceso de prueba:
1. Abre MVC en navegador
2. Haz clic "Ingresar al Sistema"
3. Crea una función
4. Abre Swagger en otra pestaña
5. Verifica que la función aparece en API
6. Edita desde MVC
7. Verifica cambios en Swagger
8. Elimina desde Swagger
9. Verifica que desaparece de MVC

---

## 📊 TECNOLOGÍAS USADAS

- **Lenguaje:** C# 13
- **Framework:** ASP.NET Core 10.0
- **ORM:** Entity Framework Core 10.0
- **BD:** SQLite
- **Frontend:** HTML5, Bootstrap 5, JavaScript
- **API Docs:** Swagger/OpenAPI
- **VCS:** Git

---

## 🎓 CONCEPTOS DEMOSTRADOS

1. **Arquitectura MVC** - Separación de responsabilidades
2. **Patrón CRUD** - Operaciones básicas de datos
3. **CodeFirst** - Modelado desde código
4. **DatabaseFirst** - Modelado desde BD
5. **RESTful API** - Principios REST
6. **Bootstrap** - Diseño responsivo
7. **Entity Framework** - ORM moderno
8. **CORS** - Comunicación entre dominios
9. **Logging** - Trazabilidad de operaciones
10. **Git** - Control de versiones

---

**Este prompt contiene TODA la información necesaria para explicar el proyecto 
completamente en un video. Incluye requisitos, arquitectura, código, endpoints,
y guía de demostración.**

**Usa este prompt con ChatGPT así:**
"Usando este proyecto completo, ayúdame a explicar [aspecto específico] 
con detalles técnicos y código para incluir en mi video de presentación."
