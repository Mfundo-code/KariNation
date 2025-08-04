using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace KariNationBackend.Migrations
{
    /// <inheritdoc />
    public partial class AddUserInteractionTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "StartDate",
                table: "Competitions",
                newName: "SubmissionStartDate");

            migrationBuilder.RenameColumn(
                name: "EndDate",
                table: "Competitions",
                newName: "SubmissionEndDate");

            migrationBuilder.AddColumn<double>(
                name: "AverageRating",
                table: "Songs",
                type: "float",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<Guid>(
                name: "CompetitionId",
                table: "Songs",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<double>(
                name: "CompositeScore",
                table: "Songs",
                type: "float",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<int>(
                name: "LikeCount",
                table: "Songs",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "PlayCount",
                table: "Songs",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "RatingCount",
                table: "Songs",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<DateTime>(
                name: "EvaluationEndDate",
                table: "Competitions",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Competitions",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.CreateTable(
                name: "UserInteractions",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SongId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    HasLiked = table.Column<bool>(type: "bit", nullable: false),
                    Rating = table.Column<int>(type: "int", nullable: false),
                    PlayCount = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserInteractions", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Songs_CompetitionId",
                table: "Songs",
                column: "CompetitionId");

            migrationBuilder.CreateIndex(
                name: "IX_UserInteractions_UserId_SongId",
                table: "UserInteractions",
                columns: new[] { "UserId", "SongId" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Songs_Competitions_CompetitionId",
                table: "Songs",
                column: "CompetitionId",
                principalTable: "Competitions",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Songs_Competitions_CompetitionId",
                table: "Songs");

            migrationBuilder.DropTable(
                name: "UserInteractions");

            migrationBuilder.DropIndex(
                name: "IX_Songs_CompetitionId",
                table: "Songs");

            migrationBuilder.DropColumn(
                name: "AverageRating",
                table: "Songs");

            migrationBuilder.DropColumn(
                name: "CompetitionId",
                table: "Songs");

            migrationBuilder.DropColumn(
                name: "CompositeScore",
                table: "Songs");

            migrationBuilder.DropColumn(
                name: "LikeCount",
                table: "Songs");

            migrationBuilder.DropColumn(
                name: "PlayCount",
                table: "Songs");

            migrationBuilder.DropColumn(
                name: "RatingCount",
                table: "Songs");

            migrationBuilder.DropColumn(
                name: "EvaluationEndDate",
                table: "Competitions");

            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Competitions");

            migrationBuilder.RenameColumn(
                name: "SubmissionStartDate",
                table: "Competitions",
                newName: "StartDate");

            migrationBuilder.RenameColumn(
                name: "SubmissionEndDate",
                table: "Competitions",
                newName: "EndDate");
        }
    }
}
