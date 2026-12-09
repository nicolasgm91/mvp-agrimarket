# Casos de prueba con resultados — AgriMarket MVP

Pruebas funcionales del MVP ejecutadas sobre el despliegue en producción
(https://mvp-agrimarket.vercel.app). Cada caso indica el resultado observado.
Las pruebas automáticas (unitarias y de componentes) se documentan en el
repositorio de código: 100 pruebas con Vitest + Testing Library, cobertura
superior al 85 % sobre componentes y hooks.

## Comprador

### CP-01 — Registro de cuenta con rol comprador
- Pasos: acceder a /registro, seleccionar "Soy comprador", diligenciar nombre,
  correo y contraseña (mínimo 8 caracteres), pulsar "Crear cuenta".
- Resultado esperado: la cuenta se crea y el sistema dirige al catálogo.
- Resultado observado: exitoso. El sistema dirige al catálogo con el menú del
  rol comprador.

### CP-02 — Validación de formato de correo en el ingreso
- Pasos: en /login, escribir un correo sin formato válido (p. ej. "jose"),
  contraseña válida, pulsar "Ingresar".
- Resultado esperado: el sistema no permite ingresar y muestra el mensaje
  "Ingresa un correo válido".
- Resultado observado: exitoso. El sistema permanece en /login y muestra el
  mensaje; no se crea sesión.

### CP-03 — Búsqueda y verificación de stock desde el catálogo
- Pasos: en /catalogo, localizar "Tomate chonto" y abrir su detalle.
- Resultado esperado: el detalle muestra las libras disponibles sin volver al
  catálogo.
- Resultado observado: exitoso. El detalle indica "250 lb disponibles".

### CP-04 — Carrito con desglose antes de confirmar
- Pasos: en el detalle, agregar 20 lb, revisar /carrito.
- Resultado esperado: el resumen muestra peso total (20 lb), subtotal
  ($48.000), flete ($9.500), descuento de primer pedido (-$5.000) y total
  ($52.500) antes de confirmar.
- Resultado observado: exitoso. El desglose coincide con los valores esperados.

### CP-05 — Confirmación del pedido y comprobante de despacho
- Pasos: en /carrito pulsar "Confirmar pedido".
- Resultado esperado: se genera el comprobante con número AGM-2026-000482,
  productor y ventana de entrega.
- Resultado observado: exitoso. El comprobante se emite con el desglose
  completo.

### CP-06 — Persistencia de la sesión y del comprobante al recargar
- Pasos: estando en /comprobante/AGM-2026-000482, recargar la página (F5).
- Resultado esperado: el comprobante y la sesión persisten.
- Resultado observado: exitoso. Tras la recarga, el comprobante sigue visible.

## Productor

### CP-07 — Publicación de cosecha en tres pasos
- Pasos: desde /panel, "Nueva cosecha": elegir producto (tarjetas grandes),
  cantidad y precio por libra con vista previa, confirmar.
- Resultado esperado: la cosecha se publica y aparece en el catálogo.
- Resultado observado: exitoso. La cosecha publicada se muestra en el catálogo.

### CP-08 — Edición de precio y stock de una cosecha
- Pasos: en /cosechas, "Editar" sobre una cosecha, cambiar precio y stock, guardar.
- Resultado esperado: el cambio se refleja en la lista y en el catálogo.
- Resultado observado: exitoso.

### CP-09 — Pausar y reanudar una publicación
- Pasos: en /cosechas, "Pausar" una cosecha activa; verificar el catálogo;
  volver y "Reanudar"; verificar de nuevo el catálogo.
- Resultado esperado: al pausar la cosecha sale del catálogo; al reanudar
  vuelve con su stock.
- Resultado observado: exitoso (corrección H6 verificada en producción: al
  pausar "Tomate chonto" desaparece del catálogo; al reanudar reaparece con
  250 lb disponibles).

## Validaciones (casos negativos)

### CP-10 — Cantidad fuera de rango en el detalle
- Pasos: en el detalle de un producto, escribir cantidad 0 e intentar agregar.
- Resultado esperado: el sistema impide agregar con cantidad inválida.
- Resultado observado: exitoso. El botón permanece deshabilitado con cantidad
  0.

### CP-11 — Stock insuficiente en la confirmación
- Pasos: intentar confirmar un pedido con cantidad superior al stock
  disponible.
- Resultado esperado: el sistema rechaza la operación con un mensaje claro y
  no descuenta stock.
- Resultado observado: exitoso. Mensaje "Solo hay X lb disponibles de …" y el
  catálogo permanece intacto.
