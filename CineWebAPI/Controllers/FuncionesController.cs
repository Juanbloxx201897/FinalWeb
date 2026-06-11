using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CineWebAPI.Data;
using CineWebAPI.Models;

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
    /// Obtiene todas las funciones
    /// </summary>
    /// <returns>Lista de funciones</returns>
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
    /// Obtiene una función por ID
    /// </summary>
    /// <param name="id">ID de la función</param>
    /// <returns>La función solicitada</returns>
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
    /// Obtiene funciones disponibles
    /// </summary>
    /// <returns>Lista de funciones disponibles</returns>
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
    /// Crea una nueva función
    /// </summary>
    /// <param name="funcion">Datos de la función a crear</param>
    /// <returns>La función creada</returns>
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
    /// Actualiza una función existente
    /// </summary>
    /// <param name="id">ID de la función</param>
    /// <param name="funcion">Datos actualizados</param>
    /// <returns>Sin contenido</returns>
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
    /// Elimina una función
    /// </summary>
    /// <param name="id">ID de la función a eliminar</param>
    /// <returns>Sin contenido</returns>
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
