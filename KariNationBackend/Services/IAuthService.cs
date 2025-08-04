
using KariNationBackend.Models;

namespace KariNationBackend.Services;

public interface IAuthService
{
    string GenerateJwtToken(User user);
}