# Biblioteca de hooks · Inventario UTLA

## useCounter(valorInicial = 0)

Contador que no baja de cero.

**Parámetros:** `valorInicial` (número, opcional, 0 por defecto).

**Devuelve:** un objeto `{ valor, incrementar, decrementar, resetear }`.

**Ejemplo:**

```jsx
const cantidad = useCounter(1)
<button onClick={cantidad.incrementar}>+</button>
```

## useInventario()

Lista de productos guardada en `localStorage` con la clave `'inventario'`.

**Parámetros:** ninguno.

**Devuelve:** un objeto `{ items, agregar, cambiar, vaciar, total }`.

- `agregar(nombre, cantidad)` suma un producto nuevo.
- `cambiar(id, delta)` modifica la cantidad sin bajar de cero.
- `vaciar()` deja la lista sin elementos.
- `total` es la suma de todas las cantidades.

**Ejemplo:**

```jsx
const { items, agregar, total } = useInventario()
agregar('Teclado', 3)
```

## useToggle(valorInicial = false)

Valor booleano que alterna entre `true` y `false`. Guarda el estado en memoria, no en `localStorage`.

**Parámetros:** `valorInicial` (booleano, opcional, `false` por defecto).

**Devuelve:** un arreglo `[activo, alternar]`, como `useState`; quien lo usa elige los nombres al desestructurar.

**Ejemplo:**

```jsx
const [verResumen, alternarResumen] = useToggle(true)
<button onClick={alternarResumen}>
  {verResumen ? 'Ocultar resumen' : 'Mostrar resumen'}
</button>
```
