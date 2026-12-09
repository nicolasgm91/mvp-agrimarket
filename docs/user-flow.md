# User Flow — AgriMarket MVP

El User Flow definido en el diseño (Actividad 2) se conserva sin cambios en el
MVP implementado: la navegación del código reproduce el flujo diseñado. La
profesora indicó que el User Flow no se rehace al pasar al desarrollo cuando el
MVP respeta el diseño ("no debe haber uno nuevo"), por lo que este documento
declara la continuidad y referencia el artefacto de diseño.

## Flujo del comprador

```
Inicio -> Catálogo -> Filtros -> Detalle de producto -> Carrito
   -> Confirmar pedido -> [¿Stock disponible?]
        Sí -> Comprobante de despacho -> Fin
        No -> Alerta de existencias -> vuelve al Detalle
```

En el código: `/catalogo` -> `/producto/:id` -> `/carrito` ->
`/comprobante/:id`. La validación de stock ocurre al agregar (tope por
disponibilidad) y al confirmar (transacción con descuento atómico y mensaje
claro si no hay existencias).

## Flujo del productor

```
Panel -> Nueva cosecha (3 pasos) -> Publicación activa -> visible en el catálogo
     -> Mis cosechas (editar precio/stock, pausar/reanudar)
```

En el código: `/panel` -> `/nueva-cosecha` (pasos 1, 2 y 3) -> `/cosechas`.
Pausar oculta la cosecha del catálogo; reanudar la vuelve a publicar
(corrección verificada en producción).

## Artefacto de diseño

User Flow completo en el prototipo de Figma, página "02 - Wireframes y Flujos":
https://www.figma.com/design/ib5IRmsQHIevXwS6xyXOZ7
