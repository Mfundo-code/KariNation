from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from .models import Like, Rating, Play, Song

@receiver([post_save, post_delete], sender=Like)
def update_like_stats(sender, instance, **kwargs):
    song = instance.song
    song.total_likes = song.like_set.count()
    song.save(update_fields=['total_likes'])
    song.update_composite_score()

@receiver([post_save, post_delete], sender=Rating)
def update_rating_stats(sender, instance, **kwargs):
    song = instance.song
    ratings = song.rating_set.all()
    song.total_ratings = ratings.count()
    song.rating_sum = sum(r.value for r in ratings)
    song.save(update_fields=['total_ratings', 'rating_sum'])
    song.update_composite_score()

@receiver(post_save, sender=Play)
def update_play_stats(sender, instance, created, **kwargs):
    if created:
        song = instance.song
        song.total_plays = song.play_set.count()
        song.save(update_fields=['total_plays'])
        song.update_composite_score()