# 🎬 Sistema de Gestión de Funciones de Cine

Un proyecto completo de ASP.NET Core que demuestra la arquitectura MVC y WebAPI con Entity Framework Core y SQLite.

---

## 📋 Características

### MVC (CineMVC)
- **CRUD Completo** de Funciones de Cine
- **Bootstrap 5** para diseño responsivo y profesional
- **Validación de Formularios** con JavaScript
- **Entity Framework Core** Code-First
- **SQLite** como base de datos
- Interfaz moderna con emojis y animaciones

### WebAPI (CineWebAPI)
- **API RESTful** completa con CRUD
- **Swagger/OpenAPI** para documentación interactiva
- **CORS** habilitado para múltiples orígenes
- **Entity Framework Core** Database-First
- **SQLite** como base de datos
- Endpoints documentados con XML comments
- Manejo de errores y logging

---

## 🚀 Requisitos Previos

- **.NET 10.0** o superior
- **Visual Studio Code** o Visual Studio
- **SQLite** (incluido en .NET)
- **Git** para control de versiones

---

## 📁 Estructura del Proyecto

```
SistemaGestionCine/
├── CineMVC/
│   ├── Controllers/
│   ├── Models/
│   ├── Views/
│   ├── Data/
│   ├── Program.cs
│   └── appsettings.json
├── CineWebAPI/
│   ├── Controllers/
│   ├── Models/
│   ├── Data/
│   ├── Program.cs
│   └── appsettings.json
└── README.md
```

---

## 🔧 Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/SistemaGestionCine.git
cd SistemaGestionCine
```

### 2. CineMVC - Aplicación Web

```bash
cd CineMVC
dotnet restore
dotnet ef database update
dotnet run
```

**URL:** `https://localhost:5001`

### 3. CineWebAPI - API REST

```bash
cd ../CineWebAPI
dotnet restore
dotnet ef database update
dotnet run
```

**URL API:** `https://localhost:5002`  
**Swagger:** `https://localhost:5002/swagger`

---

## 📚 API Endpoints

### GET - Obtener todas las funciones
```
GET /api/funciones
```

### GET - Obtener función por ID
```
GET /api/funciones/{id}
```

### GET - Obtener funciones disponibles
```
GET /api/funciones/disponibles
```

### POST - Crear nueva función
```
POST /api/funciones
Content-Type: application/json

{
  "pelicula": "Avengers Endgame",
  "sala": "Sala 1",
  "fechaFuncion": "2026-06-15T20:30:00",
  "disponible": true
}
```

### PUT - Actualizar función
```
PUT /api/funciones/{id}
Content-Type: application/json

{
  "id": 1,
  "pelicula": "Avengers Endgame",
  "sala": "Sala 2",
  "fechaFuncion": "2026-06-15T20:30:00",
  "disponible": true
}
```

### DELETE - Eliminar función
```
DELETE /api/funciones/{id}
```

---

## 🎨 Características del MVC

### Vistas
- **Index:** Listado de funciones con acciones rápidas
- **Create:** Formulario para crear nuevas funciones con validación
- **Edit:** Formulario para editar funciones existentes
- **Details:** Vista detallada de una función
- **Delete:** Confirmación antes de eliminar

### Diseño
- Navbar responsivo con menú hamburguesa
- Cards con efecto hover
- Botones con iconos y emojis
- Alertas personalizadas
- Badges para estados
- Formularios con validación en tiempo real

---

## 🛠️ Tecnologías Utilizadas

- **ASP.NET Core 10.0**
- **Entity Framework Core 10.0**
- **SQLite**
- **Bootstrap 5**
- **Swagger/Swashbuckle**
- **C# 13**
- **HTML/CSS/JavaScript**

---

## 📝 Modelo de Datos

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

---

## 🔐 Control de Versiones

El proyecto está versionado en GitHub con commits significativos:

```bash
# Ver el historial
git log --oneline

# Crear una rama para nuevas características
git checkout -b feature/nueva-funcionalidad

# Hacer commit
git commit -m "feat: descripción del cambio"

# Hacer push
git push origin feature/nueva-funcionalidad
```

---

## 📧 Autor

**Juan Pablo Monsalve Vega**

- 📱 Proyecto educativo para demostrar arquitectura MVC y WebAPI
- 🎓 Basado en los requisitos del curso de ASP.NET Core

---

## 📄 Licencia

Este proyecto está bajo licencia MIT. Ver `LICENSE` para más detalles.

---

## 🎓 Conceptos Aprendidos

✅ **MVC Architecture** - Separación de responsabilidades  
✅ **CodeFirst** - Diseño de BD desde el código  
✅ **DatabaseFirst** - Generación de BD desde modelos  
✅ **Bootstrap** - Diseño web responsivo  
✅ **RESTful API** - Diseño de APIs modernas  
✅ **SQLite** - Base de datos ligera  
✅ **Entity Framework Core** - ORM para .NET  
✅ **Git & GitHub** - Control de versiones  

---

## 🚀 Próximas Mejoras

- [ ] Autenticación y autorización
- [ ] Búsqueda y filtrado avanzado
- [ ] Paginación en listados
- [ ] Exportar a PDF/Excel
- [ ] Notificaciones en tiempo real
- [ ] Tests unitarios

---

**Última actualización:** 11 de Junio, 2026
