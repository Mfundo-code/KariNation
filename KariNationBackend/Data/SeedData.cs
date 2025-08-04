using KariNationBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace KariNationBackend.Data;

public static class SeedData
{
   public static void Initialize(IServiceProvider serviceProvider)
{
    using var context = new ApplicationDbContext(
        serviceProvider.GetRequiredService<DbContextOptions<ApplicationDbContext>>());

    // Add admin user if doesn't exist
    if (!context.Users.Any(u => u.Role == "SuperUser"))
    {
        context.Users.Add(new User
        {
            Email = "admin@karination.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123", 12),
            Role = "SuperUser",
        });
        context.SaveChanges();
    }
}
}