// DTOs/InteractionDto.cs
namespace KariNationBackend.DTOs;

public class InteractionDto
{
    public Guid SongId { get; set; }
    public bool? Like { get; set; }
    public int? Rating { get; set; }
}