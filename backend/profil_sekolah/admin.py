
from django.contrib import admin
from django.core.exceptions import ValidationError
from django.db import models

from .models import ProfilSekolah, HeroSlide


# Batas maksimal ukuran gambar: 1 MB
MAX_IMAGE_SIZE = 2 * 1024 * 1024  # 2 MB

# Validator ukuran gambar
def validate_image_size(value):
    if value and value.size > MAX_IMAGE_SIZE:
        raise ValidationError(
            "Ukuran gambar terlalu besar! "
            "Maksimal ukuran gambar adalah 2 MB. "
            "Silakan kompres gambar terlebih dahulu."
        )


# Mixin untuk peringatan dan validasi upload gambar
class ImageUploadHelpTextMixin:

    def formfield_for_dbfield(self, db_field, request, **kwargs):

        formfield = super().formfield_for_dbfield(
            db_field,
            request,
            **kwargs
        )

        if isinstance(db_field, models.ImageField) and formfield:

            # Pesan informasi di bawah kolom upload
            formfield.help_text = (
                "Perhatian: Ukuran gambar maksimal 2 MB per file. "
                "Gunakan format JPG, JPEG, atau WebP."
            )

            # Validasi ukuran file
            if validate_image_size not in formfield.validators:
                formfield.validators.append(validate_image_size)

        return formfield


# Inline Hero Slide pada halaman Profil Sekolah
class HeroSlideInline(ImageUploadHelpTextMixin, admin.TabularInline):
    model = HeroSlide
    extra = 1
    fields = ('image', 'caption', 'order', 'is_active')


# Admin Hero Slide
@admin.register(HeroSlide)
class HeroSlideAdmin(ImageUploadHelpTextMixin, admin.ModelAdmin):
    list_display = (
        'sekolah',
        'caption',
        'order',
        'is_active',
        'created_at',
    )

    list_filter = ('is_active', 'sekolah')

    search_fields = (
        'sekolah__nama_sekolah',
        'caption',
    )

    ordering = ('sekolah', 'order')


# Admin Profil Sekolah
@admin.register(ProfilSekolah)
class ProfilSekolahAdmin(ImageUploadHelpTextMixin, admin.ModelAdmin):

    list_display = (
        'nama_sekolah',
        'nama_singkat',
        'nama_kepala_sekolah',
        'jabatan_kepala_sekolah',
        'email',
        'nomor_telepon',
        'diperbarui_pada',
    )

    search_fields = (
        'nama_sekolah',
        'nama_singkat',
        'alamat',
    )

    fieldsets = (
        ('Informasi Sekolah', {
            'fields': (
                'nama_sekolah',
                'nama_singkat',
                'deskripsi',
                'tentang_sekolah',
                'sejarah',
                'visi',
                'misi',
            ),
        }),

        ('Identitas Visual', {
            'fields': (
                'logo',
            ),
        }),

        ('Informasi Kontak', {
            'fields': (
                'alamat',
                'email',
                'nomor_telepon',
            ),
        }),

        ('Lokasi Sekolah', {
            'fields': (
                'latitude',
                'longitude',
                'google_maps_url',
            ),
        }),

        ('Kepala Sekolah', {
            'fields': (
                'nama_kepala_sekolah',
                'jabatan_kepala_sekolah',
                'sambutan_kepala_sekolah',
                'foto_kepala_sekolah',
            ),
        }),

        ('Informasi Sistem', {
            'fields': (
                'diperbarui_pada',
            ),
        }),
    )

    inlines = (HeroSlideInline,)

    readonly_fields = (
        'diperbarui_pada',
    )
