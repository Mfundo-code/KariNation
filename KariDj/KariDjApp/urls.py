from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    UserRegistrationView,
    CustomAuthToken,
    CompetitionViewSet,
    SongViewSet,
    LikeViewSet,
    RatingViewSet,
    PlayViewSet
)

router = DefaultRouter()
router.register(r'competitions', CompetitionViewSet, basename='competition')
router.register(r'songs', SongViewSet, basename='song')
router.register(r'likes', LikeViewSet, basename='like')
router.register(r'ratings', RatingViewSet, basename='rating')
router.register(r'plays', PlayViewSet, basename='play')

urlpatterns = [
    path('register/', UserRegistrationView.as_view(), name='register'),
    path('login/', CustomAuthToken.as_view(), name='login'),
    path('', include(router.urls)),
]