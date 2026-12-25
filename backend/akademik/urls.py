from django.urls import path
from .views import GuruListAPIView, EkstrakurikulerListAPIView, JurusanListAPIView, JurusanDetailAPIView

urlpatterns = [
    path('guru/', GuruListAPIView.as_view(), name='guru-list'),
    path(
        'ekstrakurikuler/',
        EkstrakurikulerListAPIView.as_view(),
        name='ekstrakurikuler-list'
    ),
    path(
        'jurusan/',
        JurusanListAPIView.as_view(),
        name='jurusan-list'
    ),
    path(
        'jurusan/<slug:slug>/',
        JurusanDetailAPIView.as_view(),
        name='jurusan-detail'
    ),
]