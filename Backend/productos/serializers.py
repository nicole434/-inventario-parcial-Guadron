from rest_framework import serializers
from .models import Categoria, Producto


class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ['id', 'nombre', 'descripcion']


class ProductoSerializer(serializers.ModelSerializer):
    categoria_detalle = CategoriaSerializer(source='categoria', read_only=True)

    class Meta:
        model = Producto
        fields = '__all__'

    def validate_nombre(self, valor):
        if len(valor.strip()) < 4:
            raise serializers.ValidationError(
                'El nombre debe tener al menos 4 caracteres.')
        return valor