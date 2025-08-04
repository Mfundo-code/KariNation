// Models/Song.cs
using System.ComponentModel.DataAnnotations;

namespace KariNationBackend.Models;

public class Song
{
    public Guid Id { get; set; } = Guid.NewGuid();
    [Required] public string Title { get; set; } = string.Empty;
    [Required] public string ArtistName { get; set; } = string.Empty;
    public string FilePath { get; set; } = string.Empty;
    public Guid UserId { get; set; }
    public Guid CompetitionId { get; set; }
    public int PlayCount { get; set; } = 0;
    public int LikeCount { get; set; } = 0;
    public double AverageRating { get; set; } = 0;
    public int RatingCount { get; set; } = 0;
    public double CompositeScore { get; set; } = 0;
}