from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator

class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('Users must have an email address')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(email, password, **extra_fields)

class CustomUser(AbstractBaseUser, PermissionsMixin):
    email = models.EmailField(unique=True)
    date_joined = models.DateTimeField(default=timezone.now)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    
    objects = CustomUserManager()
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []
    
    def __str__(self):
        return self.email

class Competition(models.Model):
    name = models.CharField(max_length=255)
    submission_start = models.DateTimeField()
    submission_end = models.DateTimeField()
    evaluation_end = models.DateTimeField()
    like_weight = models.FloatField(default=1.0)
    rating_weight = models.FloatField(default=1.0)
    play_weight = models.FloatField(default=1.0)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name
    
    def submission_open(self):
        now = timezone.now()
        return self.submission_start <= now <= self.submission_end
    
    def evaluation_open(self):
        now = timezone.now()
        return self.submission_start <= now <= self.evaluation_end

class Song(models.Model):
    title = models.CharField(max_length=255)
    artist_name = models.CharField(max_length=255)
    audio_file = models.FileField(upload_to='songs/')
    uploader = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    competition = models.ForeignKey(Competition, on_delete=models.CASCADE)
    upload_time = models.DateTimeField(auto_now_add=True)
    total_likes = models.PositiveIntegerField(default=0)
    total_plays = models.PositiveIntegerField(default=0)
    total_ratings = models.PositiveIntegerField(default=0)
    rating_sum = models.PositiveIntegerField(default=0)
    composite_score = models.FloatField(default=0.0)

    @property
    def average_rating(self):
        return self.rating_sum / self.total_ratings if self.total_ratings > 0 else 0
    
    def update_composite_score(self):
        self.composite_score = (
            (self.total_likes * self.competition.like_weight) +
            (self.average_rating * self.competition.rating_weight) +
            (self.total_plays * self.competition.play_weight)
        )
        self.save(update_fields=['composite_score'])
    
    def __str__(self):
        return f"{self.title} by {self.artist_name}"

class Like(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    song = models.ForeignKey(Song, on_delete=models.CASCADE)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'song')

class Rating(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    song = models.ForeignKey(Song, on_delete=models.CASCADE)
    value = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'song')

class Play(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    song = models.ForeignKey(Song, on_delete=models.CASCADE)
    timestamp = models.DateTimeField(auto_now_add=True)