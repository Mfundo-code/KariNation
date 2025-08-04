// DTOs/CompetitionDto.cs
using System.ComponentModel.DataAnnotations;

namespace KariNationBackend.DTOs;

public class CompetitionDto
{
    [Required] public string Name { get; set; } = string.Empty;
    [Required] public DateTime SubmissionStartDate { get; set; }
    [Required] public DateTime SubmissionEndDate { get; set; }
    [Required] public DateTime EvaluationEndDate { get; set; }
}