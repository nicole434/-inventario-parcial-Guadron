from django.db import models
from productos.models import Producto


class Movimiento(models.Model):
    TIPOS = [('entrada', 'Entrada'), ('salida', 'Salida')]

    producto = models.ForeignKey(
        Producto,
        on_delete=models.CASCADE,
        related_name='movimientos'
    )
    tipo = models.CharField(max_length=7, choices=TIPOS)
    cantidad = models.PositiveIntegerField()
    fecha = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.get_tipo_display()} de {self.cantidad} · {self.producto}'