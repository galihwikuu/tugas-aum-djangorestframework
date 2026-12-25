from rest_framework import serializers
from .models import Guru, Ekstrakurikuler, Jurusan


class GuruSerializer(serializers.ModelSerializer):
    class Meta:
        model = Guru
        fields = '__all__'


class EkstrakurikulerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ekstrakurikuler
        fields = '__all__' 


class JurusanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Jurusan
        fields = '__all__'