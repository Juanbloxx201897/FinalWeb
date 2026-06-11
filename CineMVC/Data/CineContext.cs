using Microsoft.EntityFrameworkCore;
using CineMVC.Models;

namespace CineMVC.Data;

public class CineContext : DbContext
{
    public CineContext(DbContextOptions<CineContext> options)
        : base(options)
    {
    }

    public DbSet<Funcion> Funciones { get; set; }
}