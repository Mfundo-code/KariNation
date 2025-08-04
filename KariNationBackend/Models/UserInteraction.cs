// Models/UserInteraction.cs
namespace KariNationBackend.Models;

public class UserInteraction
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public Guid SongId { get; set; }
    public bool HasLiked { get; set; } = false;
    public int Rating { get; set; } = 0;
    public int PlayCount { get; set; } = 0;
}