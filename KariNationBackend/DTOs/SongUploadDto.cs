using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace KariNationBackend.DTOs;

public class SongUploadDto
{
    [Required] public string Title { get; set; } = string.Empty;
    [Required] public string ArtistName { get; set; } = string.Empty;
    [Required] public IFormFile AudioFile { get; set; } = null!;
    [Required] public Guid CompetitionId { get; set; }
}