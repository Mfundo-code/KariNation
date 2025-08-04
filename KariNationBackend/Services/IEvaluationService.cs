using System.Collections.Generic;
using KariNationBackend.Models; 

namespace KariNationBackend.Services;

public interface IEvaluationService
{
    double CalculateCompositeScore(Song song);
    List<Song> GetTop10Songs(List<Song> songs);
    List<Song> GetMostPlayedSongs(List<Song> songs);
}