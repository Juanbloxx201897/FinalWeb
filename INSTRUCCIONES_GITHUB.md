# 📋 Instrucciones para Crear Repositorio en GitHub

## Paso 1: Crear Repositorio en GitHub

1. Ve a [GitHub.com](https://github.com) y asegúrate de estar logueado
2. Haz clic en el icono `+` en la esquina superior derecha
3. Selecciona **"New repository"**
4. Completa los datos:
   - **Repository name:** `SistemaGestionCine`
   - **Description:** Sistema de Gestión de Funciones de Cine con MVC y WebAPI
   - **Public** (para que sea visible)
   - ❌ NO inicialices con README (ya tenemos uno)
   - ❌ NO agregues .gitignore (ya lo tenemos)

5. Haz clic en **"Create repository"**

---

## Paso 2: Conectar Repositorio Local con GitHub

Después de crear el repositorio, GitHub te mostrará las instrucciones. En tu terminal:

```bash
cd /Users/juanpablo/SistemaGestionCine

# Agregar el repositorio remoto (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/SistemaGestionCine.git

# Cambiar la rama a 'main' (si no lo está)
git branch -M main

# Hacer push del código al repositorio
git push -u origin main
```

---

## Paso 3: Configurar Ramas (Opcional pero Recomendado)

```bash
# Crear rama de desarrollo
git checkout -b develop
git push -u origin develop

# Crear rama para el MVC
git checkout -b feature/mvc-improvements
# ... hacer cambios ...
git add .
git commit -m "feat: mejoras en interfaz MVC"
git push origin feature/mvc-improvements

# Crear rama para el WebAPI
git checkout -b feature/webapi
# ... hacer cambios ...
git add .
git commit -m "feat: agregar endpoints de API"
git push origin feature/webapi
```

---

## Paso 4: Estructura de Commits Recomendada

### Ejemplos de commits apropiados:

```bash
# Características nuevas
git commit -m "feat: agregar validación de formularios"

# Correcciones
git commit -m "fix: corregir error en buscador"

# Documentación
git commit -m "docs: actualizar README con instrucciones"

# Mejoras de diseño
git commit -m "style: mejorar interfaz con Bootstrap"

# Refactorización
git commit -m "refactor: reorganizar estructura de carpetas"

# Tests
git commit -m "test: agregar pruebas unitarias"

# Chores (tareas sin impacto directo)
git commit -m "chore: actualizar dependencias"
```

---

## Paso 5: Ver tu Repositorio en GitHub

Después de hacer push, puedes visitar:
```
https://github.com/TU_USUARIO/SistemaGestionCine
```

---

## 🔄 Flujo de Trabajo Diario

### 1. Antes de empezar
```bash
git pull origin develop  # Obtener últimos cambios
```

### 2. Hacer cambios
```bash
git add .                # Agregar cambios
git commit -m "feat: descripción del cambio"
```

### 3. Subir cambios
```bash
git push origin feature/tu-rama
```

### 4. Crear Pull Request en GitHub
- Ve a tu repositorio
- Haz clic en "Pull requests"
- Haz clic en "New pull request"
- Selecciona tu rama y describe los cambios

---

## 📊 Ver tu Progreso en GitHub

GitHub te mostrará:
- **Commits:** Historial de cambios
- **Network:** Visualización de ramas
- **Insights:** Estadísticas de desarrollo
- **Releases:** Versiones del proyecto

---

## 🛠️ Comandos Útiles

```bash
# Ver estado
git status

# Ver historial
git log --oneline

# Ver cambios no commitidos
git diff

# Ver cambios staged
git diff --staged

# Deshacer último commit (cuidado!)
git reset --soft HEAD~1

# Cambiar a otra rama
git checkout nombre-rama

# Crear y cambiar a nueva rama
git checkout -b nueva-rama
```

---

## ⚠️ Consideraciones Importantes

1. **Nunca hagas push directamente a `main`**
   - Siempre usa ramas feature y haz pull requests

2. **Commit frecuentemente**
   - Commits pequeños y descriptivos son mejores

3. **No subas archivos sensibles**
   - Usa .gitignore para archivos locales, contraseñas, etc.

4. **Sincroniza frecuentemente**
   - Hace `git pull` regularmente para evitar conflictos

---

## 🎓 Recursos Útiles

- [Guía oficial de GitHub](https://guides.github.com/)
- [Git Documentation](https://git-scm.com/doc)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**Autor:** Juan Pablo Monsalve Vega  
**Última actualización:** 11 de Junio, 2026
