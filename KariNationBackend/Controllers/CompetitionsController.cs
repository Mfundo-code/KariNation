using Microsoft.AspNetCore.Mvc;
using KariNationBackend.Data;
using KariNationBackend.DTOs;
using KariNationBackend.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.Extensions.Logging;

namespace KariNationBackend.Controllers;

[Route("api/competitions")]
[ApiController]
[Authorize(Policy = "SuperUserOnly")]
public class CompetitionsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public CompetitionsController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> CreateCompetition([FromBody] CompetitionDto dto)
    {
        var competition = new Competition
        {
            Name = dto.Name,

            SubmissionStartDate = dto.SubmissionStartDate.ToUniversalTime(),
            SubmissionEndDate = dto.SubmissionEndDate.ToUniversalTime(),
            EvaluationEndDate = dto.EvaluationEndDate.ToUniversalTime()

        };

           // Deactivate previous competitions
         await _context.Competitions
             .Where(c => c.IsActive)
             .ForEachAsync(c => c.IsActive = false);

         _context.Competitions.Add(competition);
        await _context.SaveChangesAsync();
    
        return Ok(new { 
            Message = "Competition created", 
            Id = competition.Id 
         });
    }

    [HttpGet]
    public async Task<IActionResult> GetAllCompetitions()
    {
        return Ok(await _context.Competitions.ToListAsync());
    }
}