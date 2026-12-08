# Consultas con el ORM de Django · Inventario UTLA

## 1. Todos los productos
Producto.objects.all()
Resultado: Teclado, Mouse, Monitor, Resma de Papel.

## 2. Productos disponibles
Producto.objects.filter(disponible=True)
Resultado: Teclado, Mouse, Monitor, Resma de Papel.

## 3. Productos de una categoría, por parte del nombre
Producto.objects.filter(categoria__nombre__icontains='oficina')
Resultado: Resma de Papel.

## 4. Cantidad de productos disponibles
Producto.objects.filter(disponible=True).count()
Resultado: 4

## 5. Productos de una categoría, desde la categoría
Categoria.objects.get(nombre='Periféricos').productos.all()
Resultado: Teclado, Mouse, Monitor.

## 6. SQL de la consulta 2
print(Producto.objects.filter(disponible=True).query)
Resultado: SELECT ... FROM "productos_producto"
           WHERE "productos_producto"."disponible"