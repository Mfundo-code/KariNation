// Models/Competition.cs
using System.ComponentModel.DataAnnotations;

namespace KariNationBackend.Models;

public class Competition
{
    public Guid Id { get; set; } = Guid.NewGuid();
    [Required] public string Name { get; set; } = string.Empty;
    public DateTime SubmissionStartDate { get; set; }
    public DateTime SubmissionEndDate { get; set; }
    public DateTime EvaluationEndDate { get; set; }
    public bool IsActive { get; set; } = true;
}