from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser, Competition, Song, Like, Rating, Play

# Custom User Admin
class CustomUserAdmin(UserAdmin):
    model = CustomUser
    list_display = ('email', 'is_staff', 'is_active', 'date_joined')
    list_filter = ('is_staff', 'is_active', 'date_joined')
    search_fields = ('email',)
    ordering = ('-date_joined',)
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Permissions', {'fields': ('is_staff', 'is_active')}),
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'password1', 'password2', 'is_staff', 'is_active')
        }),
    )

# Competition Admin
class CompetitionAdmin(admin.ModelAdmin):
    list_display = ('name', 'submission_start', 'submission_end', 'evaluation_end', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('name',)
    date_hierarchy = 'submission_start'
    ordering = ('-submission_start',)

# Song Admin
class SongAdmin(admin.ModelAdmin):
    list_display = ('title', 'artist_name', 'competition', 'uploader', 'upload_time', 'composite_score')
    list_filter = ('competition', 'uploader')
    search_fields = ('title', 'artist_name')
    raw_id_fields = ('uploader', 'competition')
    readonly_fields = ('total_likes', 'total_plays', 'total_ratings', 'rating_sum', 'composite_score')
    date_hierarchy = 'upload_time'
    ordering = ('-upload_time',)

# Interaction Models Admin
class LikeAdmin(admin.ModelAdmin):
    list_display = ('user', 'song', 'timestamp')
    raw_id_fields = ('user', 'song')
    date_hierarchy = 'timestamp'

class RatingAdmin(admin.ModelAdmin):
    list_display = ('user', 'song', 'value', 'timestamp')
    raw_id_fields = ('user', 'song')
    date_hierarchy = 'timestamp'

class PlayAdmin(admin.ModelAdmin):
    list_display = ('user', 'song', 'timestamp')
    raw_id_fields = ('user', 'song')
    date_hierarchy = 'timestamp'

# Register models
admin.site.register(CustomUser, CustomUserAdmin)
admin.site.register(Competition, CompetitionAdmin)
admin.site.register(Song, SongAdmin)
admin.site.register(Like, LikeAdmin)
admin.site.register(Rating, RatingAdmin)
admin.site.register(Play, PlayAdmin)