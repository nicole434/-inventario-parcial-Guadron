from django.contrib import admin

from .models import Categoria, Producto, Proveedor

@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'descripcion')

@admin.register(Proveedor)
class ProveedorAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'telefono')

@admin.register(Producto)
class ProductoAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'categoria', 'proveedor', 'cantidad','stock_minimo', 'precio', 'disponible', 'unidad')
    list_filter = ('categoria', 'disponible')
    search_fields = ('nombre',)