from django.shortcuts import get_object_or_404
from rest_framework import viewsets, status, generics
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.authtoken.models import Token
from rest_framework.decorators import action
from django.contrib.auth import authenticate
from .models import CustomUser, Competition, Song, Like, Rating, Play
from .serializers import (
    UserSerializer, LoginSerializer, 
    CompetitionSerializer, SongSerializer,
    LikeSerializer, RatingSerializer, PlaySerializer
)

class UserRegistrationView(generics.CreateAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'user': {'email': user.email},
            'token': token.key
        }, status=status.HTTP_201_CREATED)

class CustomAuthToken(ObtainAuthToken):
    serializer_class = LoginSerializer
    
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data,
                                           context={'request': request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user_id': user.pk,
            'email': user.email,
            'is_staff': user.is_staff
        })

class CompetitionViewSet(viewsets.ModelViewSet):
    queryset = Competition.objects.filter(is_active=True)
    serializer_class = CompetitionSerializer
    permission_classes = [IsAuthenticated]

class SongViewSet(viewsets.ModelViewSet):
    serializer_class = SongSerializer
    permission_classes = [IsAuthenticated]
    queryset = Song.objects.all()

    def perform_create(self, serializer):
        competition = serializer.validated_data['competition']
        if not competition.submission_open():
            return Response(
                {"error": "Submission period is closed for this competition"},
                status=status.HTTP_400_BAD_REQUEST
            )
        serializer.save(uploader=self.request.user)

    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        song = self.get_object()
        if Like.objects.filter(user=request.user, song=song).exists():
            Like.objects.filter(user=request.user, song=song).delete()
            return Response({'status': 'unliked'})
        else:
            Like.objects.create(user=request.user, song=song)
            return Response({'status': 'liked'})

    @action(detail=True, methods=['post'])
    def rate(self, request, pk=None):
        song = self.get_object()
        value = request.data.get('value')
        if not value or not 1 <= int(value) <= 5:
            return Response(
                {"error": "Invalid rating value (must be 1-5)"},
                status=status.HTTP_400_BAD_REQUEST
            )
        rating, created = Rating.objects.update_or_create(
            user=request.user,
            song=song,
            defaults={'value': value}
        )
        return Response({'status': 'rated' if created else 'rating updated'})

    @action(detail=True, methods=['post'])
    def play(self, request, pk=None):
        song = self.get_object()
        Play.objects.create(user=request.user, song=song)
        return Response({'status': 'play recorded'})

    @action(detail=False, methods=['get'])
    def top_10(self, request):
        competition_id = request.query_params.get('competition')
        if not competition_id:
            return Response(
                {"error": "Missing competition parameter"},
                status=status.HTTP_400_BAD_REQUEST
            )
        songs = Song.objects.filter(competition_id=competition_id).order_by('-composite_score')[:10]
        serializer = self.get_serializer(songs, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def most_played(self, request):
        competition_id = request.query_params.get('competition')
        if not competition_id:
            return Response(
                {"error": "Missing competition parameter"},
                status=status.HTTP_400_BAD_REQUEST
            )
        songs = Song.objects.filter(competition_id=competition_id).order_by('-total_plays')
        serializer = self.get_serializer(songs, many=True)
        return Response(serializer.data)

class LikeViewSet(viewsets.ModelViewSet):
    serializer_class = LikeSerializer
    permission_classes = [IsAuthenticated]
    queryset = Like.objects.all()

    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)

class RatingViewSet(viewsets.ModelViewSet):
    serializer_class = RatingSerializer
    permission_classes = [IsAuthenticated]
    queryset = Rating.objects.all()

    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)

class PlayViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = PlaySerializer
    permission_classes = [IsAuthenticated]
    queryset = Play.objects.all()

    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)