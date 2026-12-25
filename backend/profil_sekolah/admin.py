
from django.contrib import admin
from .models import ProfilSekolah, HeroSlide

class ImageUploadHelpTextMixin:
    def formfield_for_dbfield(self, db_field, request, **kwargs):
        if db_field.get_internal_type() == "ImageField":
            kwargs["help_text"] = (
                "Perhatian: Ukuran gambar disarankan maksimal 1 MB per file. "
                "Gunakan format JPG, JPEG, atau WebP agar upload lebih lancar."
            )

        return super().formfield_for_dbfield(db_field, request, **kwargs)
    
class HeroSlideInline(ImageUploadHelpTextMixin, admin.TabularInline):
    model = HeroSlide
    extra = 1
    fields = ('image', 'caption', 'order', 'is_active')


@admin.register(HeroSlide)
class HeroSlideAdmin(ImageUploadHelpTextMixin, admin.ModelAdmin):
    list_display = ('sekolah', 'caption', 'order', 'is_active', 'created_at')
    list_filter = ('is_active', 'sekolah')
    search_fields = ('sekolah__nama_sekolah', 'caption')
    ordering = ('sekolah', 'order')


@admin.register(ProfilSekolah)
class ProfilSekolahAdmin(admin.ModelAdmin):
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
