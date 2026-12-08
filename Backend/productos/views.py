import platform

from django.utils import timezone
from rest_framework import generics
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Categoria, Producto
from .serializers import CategoriaSerializer, ProductoSerializer


@api_view(['GET'])
def estado(request):
    return Response({'app': 'Inventario UTLA', 'version': '1.0'})


@api_view(['GET'])
def info(request):
    return Response({
        'proyecto': 'backend',
        'fecha_hora': timezone.localtime().isoformat(),
        'python': platform.python_version(),
    })


class ProductoListCreateView(generics.ListCreateAPIView):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer

    def get_queryset(self):
        productos = super().get_queryset()
        disponible = self.request.query_params.get('disponible')
        if disponible == 'true':
            productos = productos.filter(disponible=True)
        elif disponible == 'false':
            productos = productos.filter(disponible=False)
        return productos


class ProductoDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer


class CategoriaListCreateView(generics.ListCreateAPIView):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer


class CategoriaDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer