using Microsoft.EntityFrameworkCore;

namespace CineWebAPI.Models;

public class CineContext : DbContext
{
    public CineContext(DbContextOptions<CineContext> options)
        : base(options)
    {
    }

    public DbSet<Funcion> Funciones { get; set; }
}