using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace KariNationBackend.DTOs;


public class UserAuthDto
{
    [Required][EmailAddress] public string Email { get; set; } = string.Empty;
    [Required] public string Password { get; set; } = string.Empty;
    public bool IsSuperUser { get; set; }
}