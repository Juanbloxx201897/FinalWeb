namespace CineWebAPI.Models;

public class Funcion
{
    public int Id { get; set; }
    public string Pelicula { get; set; }
    public string Sala { get; set; }
    public DateTime FechaFuncion { get; set; }
    public bool Disponible { get; set; }
}