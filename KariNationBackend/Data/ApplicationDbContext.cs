using KariNationBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace KariNationBackend.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Song> Songs { get; set; }
        public DbSet<Competition> Competitions { get; set; }
        public DbSet<UserInteraction> UserInteractions { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();

            modelBuilder.Entity<UserInteraction>()
                .HasIndex(ui => new { ui.UserId, ui.SongId })
                .IsUnique();

            // Fixed: Corrected relationship configuration
            modelBuilder.Entity<Song>()
                .HasOne<Competition>()  // Generic version without navigation property
                .WithMany()
                .HasForeignKey(s => s.CompetitionId);
        }
    }
}