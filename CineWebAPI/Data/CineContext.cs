using Microsoft.EntityFrameworkCore;
using CineWebAPI.Models;

namespace CineWebAPI.Data;

public class CineContext : DbContext
{
    public CineContext(DbContextOptions<CineContext> options) : base(options)
    {
    }

    public DbSet<Funcion> Funciones { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configuración de la tabla Funciones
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
