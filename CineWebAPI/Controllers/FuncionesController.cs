using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CineWebAPI.Models;

namespace CineWebAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FuncionesController : ControllerBase
{
    private readonly CineContext _context;

    public FuncionesController(CineContext context)
    {
        _context = context;
    }

    // =========================
    // GET ALL
    // =========================
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var funciones = await _context.Funciones.ToListAsync();
        return Ok(funciones);
    }

    // =========================
    // GET BY ID
    // =========================
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var funcion = await _context.Funciones.FindAsync(id);

        if (funcion == null)
            return NotFound(new { message = "Función no encontrada" });

        return Ok(funcion);
    }

    // =========================
    // CREATE
    // =========================
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Funcion funcion)
    {
        if (funcion == null)
            return BadRequest();

        _context.Funciones.Add(funcion);
        await _context.SaveChangesAsync();

        return Ok(funcion);
    }

    // =========================
    // UPDATE
    // =========================
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] Funcion updated)
    {
        var funcion = await _context.Funciones.FindAsync(id);

        if (funcion == null)
            return NotFound(new { message = "Función no encontrada" });

        funcion.Pelicula = updated.Pelicula;
        funcion.Sala = updated.Sala;
        funcion.FechaFuncion = updated.FechaFuncion;
        funcion.Disponible = updated.Disponible;

        await _context.SaveChangesAsync();

        return Ok(funcion);
    }

    // =========================
    // DELETE
    // =========================
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var funcion = await _context.Funciones.FindAsync(id);

        if (funcion == null)
            return NotFound(new { message = "Función no encontrada" });

        _context.Funciones.Remove(funcion);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Eliminado correctamente" });
    }
}