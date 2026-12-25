from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Guru, Ekstrakurikuler, Jurusan
from .serializers import GuruSerializer, EkstrakurikulerSerializer, JurusanSerializer


class GuruListAPIView(generics.ListAPIView):
    queryset = Guru.objects.filter(aktif=True)
    serializer_class = GuruSerializer
    permission_classes = [AllowAny]


class EkstrakurikulerListAPIView(generics.ListAPIView):
    queryset = Ekstrakurikuler.objects.filter(aktif=True)
    serializer_class = EkstrakurikulerSerializer
    permission_classes = [AllowAny]


class JurusanListAPIView(generics.ListAPIView):
    queryset = Jurusan.objects.filter(aktif=True).order_by('urutan')
    serializer_class = JurusanSerializer
    permission_classes = [AllowAny]


class JurusanDetailAPIView(generics.RetrieveAPIView):
    queryset = Jurusan.objects.filter(aktif=True)
    serializer_class = JurusanSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'