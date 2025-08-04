using System.Security.Claims;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using KariNationBackend.Data;
using KariNationBackend.DTOs;
using KariNationBackend.Models;
using Microsoft.EntityFrameworkCore;
using BCrypt.Net;
using System.Text;
using Microsoft.AspNetCore.Authorization; // Added this

namespace KariNationBackend.Controllers;

[Route("api/users")]
[ApiController]
[Authorize(Policy = "SuperUserOnly")] // Fixed with proper using
public class UsersController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public UsersController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllUsers()
    {
        return Ok(await _context.Users.ToListAsync());
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteUser(Guid id)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null) return NotFound();
        
        _context.Users.Remove(user);
        await _context.SaveChangesAsync();
        
        return Ok(new { Message = "User deleted successfully" });
    }
}