using Microsoft.AspNetCore.Mvc;
using KariNationBackend.Data;
using KariNationBackend.DTOs;
using KariNationBackend.Models;
using KariNationBackend.Services;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

namespace KariNationBackend.Controllers;

[Route("api/songs")]
[ApiController]
public class SongsController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly FileStorageService _fileStorageService;

    public SongsController(ApplicationDbContext context, FileStorageService fileStorageService)
    {
        _context = context;
        _fileStorageService = fileStorageService;
    }

    [HttpPost("upload")]
    [Authorize]
    public async Task<IActionResult> UploadSong([FromForm] SongUploadDto dto)
    {
        var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
        
        // Handle null/empty user ID safely
        if (string.IsNullOrEmpty(userIdString) || !Guid.TryParse(userIdString, out Guid userId))
        {
            return Unauthorized("Invalid user token");
        }

        var filePath = await _fileStorageService.SaveAudioFile(dto.AudioFile);

        var song = new Song
        {
            Title = dto.Title,
            ArtistName = dto.ArtistName,
            FilePath = filePath,
            UserId = userId,
            CompetitionId = dto.CompetitionId
        };

        _context.Songs.Add(song);
        await _context.SaveChangesAsync();

        return Ok(new { Message = "Song uploaded successfully", song.Id });
    }

    [HttpGet]
    public async Task<IActionResult> GetAllSongs()
    {
        return Ok(await _context.Songs.ToListAsync());
    }

    [HttpDelete("{id}")]
    [Authorize(Policy = "SuperUserOnly")]
    public async Task<IActionResult> DeleteSong(Guid id)
    {
        var song = await _context.Songs.FindAsync(id);
        if (song == null) return NotFound();
        
        _context.Songs.Remove(song);
        await _context.SaveChangesAsync();
        
        return Ok(new { Message = "Song deleted successfully" });
    }
}