# Inventario UTLA · estado al cierre de la sesión 8

Caso aislado de 102HAD1 – Herramientas Avanzadas para el Desarrollo de Aplicaciones (Ciclo II-2026).
Unidad IV – Reutilización del código: creación de bibliotecas propias.

## Contenido

```
src/
├─ components/
│  └─ Inventario.jsx     Presentación del inventario
├─ hooks/
│  ├─ README.md          Documentación de la biblioteca de hooks
│  ├─ useCounter.js      Contador con mínimo en cero (práctica guiada, paso 2)
│  ├─ useInventario.js   Estado, operaciones y persistencia (práctica guiada, paso 4)
│  └─ useToggle.js       Alternador booleano (práctica del estudiante, C1)
├─ utils/
│  └─ formato.js         truncarTexto y formatearUnidades (práctica guiada, paso 1)
├─ App.css               Vacío
├─ App.jsx               Barra superior y montaje de Inventario
├─ index.css             Colores UTLA sobre Bootstrap
└─ main.jsx              Importa Bootstrap y la hoja institucional
```

Incluye la práctica guiada y la práctica del estudiante de la sesión 8 resueltas
(`useToggle` con «Vista compacta» y «Ocultar resumen», y el README de la biblioteca),
que es el punto de partida de la sesión 9.

## Ejecución

```
npm install
npm run dev
```

Los datos se guardan en `localStorage` con la clave `'inventario'`, la misma de la sesión 7,
así que los productos cargados antes reaparecen.
