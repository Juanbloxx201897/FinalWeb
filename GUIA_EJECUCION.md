# 🚀 Guía de Ejecución del Proyecto

## Requisitos Previos

- **Sistema Operativo:** macOS (como en tu caso), Windows o Linux
- **.NET 10.0** o superior
- **Visual Studio Code** o cualquier editor
- **SQLite** (viene incluido)
- **Git** para control de versiones

---

## 📁 Estructura Completa del Proyecto

```
SistemaGestionCine/
│
├── CineMVC/                          # Aplicación Web MVC
│   ├── Controllers/
│   │   ├── HomeController.cs
│   │   └── FuncionesController.cs
│   ├── Models/
│   │   ├── Funcion.cs
│   │   └── ErrorViewModel.cs
│   ├── Views/
│   │   ├── Home/
│   │   │   ├── Index.cshtml
│   │   │   └── Privacy.cshtml
│   │   ├── Funciones/
│   │   │   ├── Index.cshtml          (lista de películas)
│   │   │   ├── Create.cshtml         (crear película)
│   │   │   ├── Edit.cshtml           (editar película)
│   │   │   ├── Details.cshtml        (ver detalles)
│   │   │   └── Delete.cshtml         (eliminar película)
│   │   └── Shared/
│   │       ├── _Layout.cshtml        (plantilla principal)
│   │       └── _Layout.cshtml.css
│   ├── Data/
│   │   ├── CineContext.cs            (contexto de BD)
│   │   └── Migrations/               (migraciones EF)
│   ├── wwwroot/                      (archivos estáticos)
│   │   ├── css/
│   │   ├── js/
│   │   └── lib/                      (Bootstrap, jQuery, etc.)
│   ├── Program.cs                    (configuración de inicio)
│   ├── appsettings.json              (conexión a BD)
│   ├── CineMVC.csproj               (proyecto C#)
│   └── CineMVC.db                    (base de datos SQLite)
│
├── CineWebAPI/                       # API REST WebAPI
│   ├── Controllers/
│   │   └── FuncionesController.cs    (endpoints REST)
│   ├── Models/
│   │   └── Funcion.cs
│   ├── Data/
│   │   ├── CineContext.cs
│   │   └── Migrations/
│   ├── Program.cs                    (configuración + Swagger)
│   ├── appsettings.json              (conexión a BD)
│   ├── CineWebAPI.csproj            (proyecto C#)
│   └── CineWebAPI.db                 (base de datos SQLite)
│
├── .git/                             (control de versiones)
├── .gitignore                        (archivos a ignorar)
├── README.md                         (documentación principal)
├── INSTRUCCIONES_GITHUB.md          (guía GitHub)
└── GUIA_EJECUCION.md               (este archivo)
```

---

## ▶️ Cómo Ejecutar el Proyecto

### Opción 1: Terminal (Recomendado)

#### Terminal 1 - Ejecutar MVC

```bash
# Navegar a la carpeta del MVC
cd /Users/juanpablo/SistemaGestionCine/CineMVC

# Restaurar dependencias
dotnet restore

# Aplicar migraciones (si es necesario)
dotnet ef database update

# Ejecutar la aplicación
dotnet run
```

**Acceso:** `https://localhost:5001`

---

#### Terminal 2 - Ejecutar WebAPI

```bash
# En otra terminal, navegar a WebAPI
cd /Users/juanpablo/SistemaGestionCine/CineWebAPI

# Restaurar dependencias
dotnet restore

# Aplicar migraciones
dotnet ef database update

# Ejecutar la aplicación
dotnet run
```

**Acceso API:** `https://localhost:5002`  
**Swagger:** `https://localhost:5002/swagger`

---

### Opción 2: Visual Studio Code

#### Para el MVC

1. Abre VS Code
2. `Ctrl+Ñ` para abrir terminal
3. `cd CineMVC && dotnet run`
4. Abre `https://localhost:5001`

#### Para el WebAPI

1. Abre nueva terminal en VS Code
2. `cd CineWebAPI && dotnet run`
3. Abre `https://localhost:5002/swagger`

---

## 🎬 Flujo de Trabajo Completo

### 1. Iniciar ambas aplicaciones
- MVC en terminal 1: `cd CineMVC && dotnet run`
- WebAPI en terminal 2: `cd CineWebAPI && dotnet run`

### 2. Usar la aplicación MVC

1. Abre `https://localhost:5001`
2. Haz clic en **"Ingresar al Sistema"**
3. Se abrirá la lista de funciones
4. Prueba CRUD:
   - **➕ Nueva Función** - Crear una película
   - **👁️ Ver** - Ver detalles
   - **✏️ Editar** - Modificar datos
   - **🗑️ Eliminar** - Eliminar película

### 3. Usar la API WebAPI

#### Con Swagger (Recomendado)
1. Abre `https://localhost:5002/swagger`
2. Prueba los endpoints interactivamente
3. Haz POST/GET/PUT/DELETE desde la interfaz

#### Con cURL (Terminal)
```bash
# Obtener todas las funciones
curl https://localhost:5002/api/funciones

# Obtener una función específica
curl https://localhost:5002/api/funciones/1

# Crear una función (JSON)
curl -X POST https://localhost:5002/api/funciones \
  -H "Content-Type: application/json" \
  -d '{
    "pelicula": "Avatar",
    "sala": "Sala 3",
    "fechaFuncion": "2026-06-15T20:30:00",
    "disponible": true
  }'

# Actualizar una función
curl -X PUT https://localhost:5002/api/funciones/1 \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "pelicula": "Avatar 2",
    "sala": "Sala 3",
    "fechaFuncion": "2026-06-15T20:30:00",
    "disponible": true
  }'

# Eliminar una función
curl -X DELETE https://localhost:5002/api/funciones/1
```

#### Con Postman
1. Descargar [Postman](https://www.postman.com/)
2. Importar colección (o crear manualmente)
3. Probar cada endpoint

---

## 🐛 Solución de Problemas

### Puerto ya en uso
Si obtienes error "Address already in use":

```bash
# En Mac, encontrar proceso usando puerto
lsof -i :5001
lsof -i :5002

# Matar el proceso (reemplaza PID)
kill -9 <PID>

# O cambiar puerto en launchSettings.json
```

### Base de datos corrupta
```bash
# Eliminar y recrear BD
rm CineMVC/CineMVC.db
rm CineWebAPI/CineWebAPI.db

# Recrear migraciones
cd CineMVC && dotnet ef database update
cd ../CineWebAPI && dotnet ef database update
```

### No compila
```bash
# Limpiar build anterior
dotnet clean

# Restaurar dependencias
dotnet restore

# Compilar
dotnet build
```

---

## 📊 Características para Demostrar

### MVC
- ✅ Interfaz moderna con Bootstrap
- ✅ CRUD completo funcional
- ✅ Validación de formularios
- ✅ Estilos personalizados
- ✅ Emojis y animaciones
- ✅ Código limpio y organizado

### WebAPI
- ✅ 6 endpoints REST funcionando
- ✅ Documentación con Swagger
- ✅ Manejo de errores
- ✅ Logging de operaciones
- ✅ CORS habilitado
- ✅ XML comments documentados

### Versionamiento
- ✅ Proyecto en Git
- ✅ Commits descriptivos
- ✅ .gitignore configurado
- ✅ Listo para GitHub

---

## 📝 Checklist Antes de Grabar Video

- [ ] Ambas aplicaciones compilan sin errores
- [ ] Ambas aplicaciones ejecutan sin problemas
- [ ] MVC muestra interfaz completa
- [ ] CRUD del MVC funciona (Create, Read, Update, Delete)
- [ ] WebAPI responde en Swagger
- [ ] Git tiene commits significativos
- [ ] Código está limpio y comentado

---

## 🎥 Sugerencias para el Video

1. **Introducción (30 seg)**
   - Mostrar estructura de carpetas
   - Explicar qué es MVC vs WebAPI

2. **MVC Demo (2 min)**
   - Mostrar página de inicio
   - Crear una función
   - Editar una función
   - Ver detalles
   - Eliminar con confirmación

3. **WebAPI Demo (2 min)**
   - Mostrar Swagger
   - Hacer GET de funciones
   - Hacer POST de nueva función
   - Hacer PUT de función
   - Hacer DELETE

4. **Código (2 min)**
   - Mostrar estructura de carpetas
   - Explicar DbContext
   - Explicar Controllers
   - Mostrar Models

5. **Git (1 min)**
   - Mostrar `git log`
   - Mostrar branches
   - Explicar commits

---

**Tiempo total estimado del video:** 8-10 minutos

---

## 🔗 Enlaces Útiles

- [Microsoft Docs - ASP.NET Core](https://docs.microsoft.com/aspnet/core/)
- [Entity Framework Core Docs](https://docs.microsoft.com/en-us/ef/core/)
- [Bootstrap Documentation](https://getbootstrap.com/docs/)
- [Swagger/OpenAPI](https://swagger.io/)

---

**Autor:** Juan Pablo Monsalve Vega  
**Última actualización:** 11 de Junio, 2026
