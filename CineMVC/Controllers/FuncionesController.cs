using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CineMVC.Data;
using CineMVC.Models;

namespace CineMVC.Controllers;

public class FuncionesController : Controller
{
    private readonly CineContext _context;

    public FuncionesController(CineContext context)
    {
        _context = context;
    }

    // LISTAR
    public async Task<IActionResult> Index()
    {
        return View(await _context.Funciones.ToListAsync());
    }

    // DETALLES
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

    // CREAR
    public IActionResult Create()
    {
        return View();
    }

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

    // EDITAR
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null)
            return NotFound();

        var funcion = await _context.Funciones.FindAsync(id);

        if (funcion == null)
            return NotFound();

        return View(funcion);
    }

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

    // ELIMINAR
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