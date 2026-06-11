using System.ComponentModel.DataAnnotations;

namespace CineWebAPI.Models;

public class Funcion
{
    public int Id { get; set; }

    [Required(ErrorMessage = "La película es obligatoria")]
    public string Pelicula { get; set; } = string.Empty;

    [Required(ErrorMessage = "La sala es obligatoria")]
    public string Sala { get; set; } = string.Empty;

    [Required(ErrorMessage = "La fecha es obligatoria")]
    public DateTime FechaFuncion { get; set; }

    public bool Disponible { get; set; }
}
