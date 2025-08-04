using KariNationBackend.Models;

namespace KariNationBackend.Services;

public class ScoreService
{
    public double CalculateCompositeScore(Song song)
    {
        // Weighted scoring algorithm
        const double likeWeight = 0.4;
        const double ratingWeight = 0.4;
        const double playWeight = 0.2;
        
        // Normalize values
        double likeScore = Math.Min(song.LikeCount / 100.0, 1.0);
        double ratingScore = song.AverageRating / 5.0;
        double playScore = Math.Min(song.PlayCount / 1000.0, 1.0);
        
        return (likeScore * likeWeight) + 
               (ratingScore * ratingWeight) + 
               (playScore * playWeight);
    }
}