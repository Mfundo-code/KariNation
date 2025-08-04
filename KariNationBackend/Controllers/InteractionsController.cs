using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using KariNationBackend.Data;
using KariNationBackend.DTOs;
using KariNationBackend.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;

[ApiController]
[Route("api/interactions")]
[Authorize]
public class InteractionsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public InteractionsController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> RecordInteraction([FromBody] InteractionDto dto)
    {
        // Fixed: Safe GUID parsing with null check
        var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userIdString) || !Guid.TryParse(userIdString, out Guid userId))
        {
            return Unauthorized("Invalid user token");
        }
        
        var now = DateTime.UtcNow;
        
        // Get active competition
        var competition = await _context.Competitions
            .FirstOrDefaultAsync(c => c.IsActive);
        
        if (competition == null || now > competition.EvaluationEndDate)
            return BadRequest("No active competition or evaluation period ended");

        var song = await _context.Songs.FindAsync(dto.SongId);
        if (song == null) return NotFound();

        var interaction = await _context.UserInteractions
            .FirstOrDefaultAsync(i => i.UserId == userId && i.SongId == dto.SongId);

        if (interaction == null)
        {
            interaction = new UserInteraction
            {
                UserId = userId,
                SongId = dto.SongId
            };
            _context.UserInteractions.Add(interaction);
        }

        // Process like
        if (dto.Like.HasValue)
        {
            if (dto.Like.Value && !interaction.HasLiked)
            {
                song.LikeCount++;
                interaction.HasLiked = true;
            }
            else if (!dto.Like.Value && interaction.HasLiked)
            {
                song.LikeCount--;
                interaction.HasLiked = false;
            }
        }

        // Process rating
        if (dto.Rating.HasValue)
        {
            if (interaction.Rating > 0) // Update existing rating
            {
                song.AverageRating = ((song.AverageRating * song.RatingCount) - interaction.Rating + dto.Rating.Value) / song.RatingCount;
            }
            else // New rating
            {
                song.RatingCount++;
                song.AverageRating = ((song.AverageRating * (song.RatingCount - 1)) + dto.Rating.Value) / song.RatingCount;
            }
            interaction.Rating = dto.Rating.Value;
        }

        // Process play
        song.PlayCount++;
        interaction.PlayCount++;

        await _context.SaveChangesAsync();
        return Ok();
    }
}