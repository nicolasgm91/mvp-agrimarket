# Mapa de navegación — AgriMarket MVP

Estructura de rutas de la aplicación (React Router), con protección por
sesión. Verificada sobre el despliegue en producción.

## Rutas públicas

| Ruta | Pantalla | Descripción |
|---|---|---|
| `/login` | Login | Inicio de sesión con correo y contraseña |
| `/registro` | Registro | Creación de cuenta con selección de rol (productor o comprador) |

## Rutas protegidas (requieren sesión)

### Comprador

| Ruta | Pantalla | Descripción |
|---|---|---|
| `/catalogo` | Catálogo | Exploración con filtros por categoría, búsqueda y tarjetas con precio por libra y stock |
| `/producto/:id` | Detalle | Stock real, precio por libra, cantidad y total estimado |
| `/carrito` | Carrito | Ítems con control de cantidad y resumen con desglose (peso, subtotal, flete, descuento, total) |
| `/comprobante/:id` | Comprobante | Comprobante de despacho con número AGM-2026, productor y entrega |
| `/pedidos` | Mis pedidos | Historial de pedidos de la sesión con enlace al comprobante |
| `/comprobantes` | Comprobantes | Vista de comprobantes emitidos |
| `/reportes` | Reportes | Indicadores calculados sobre los pedidos |

### Productor

| Ruta | Pantalla | Descripción |
|---|---|---|
| `/panel` | Panel | Saludo personalizado, métricas del mes, alerta de cosechas y tabla de cosechas |
| `/cosechas` | Mis cosechas | Gestión: filtros por estado, edición de precio y stock, pausar/reanudar |
| `/nueva-cosecha` | Nueva cosecha | Wizard de publicación en 3 pasos (una decisión por pantalla) |
| `/reportes` | Reportes | KPIs y gráfico derivados de los pedidos confirmados |

## Reglas de redirección

- Rutas protegidas sin sesión: redirigen a `/login`.
- Raíz `/` y rutas desconocidas: llevan a la pantalla del rol con sesión
  activa (catálogo para comprador, panel para productor) o al login si no hay
  sesión.

## Diagrama de referencia

El mapa visual (árbol de pantallas por rol con accesos desde la barra
lateral) está en el prototipo de Figma, página "02 - Wireframes y Flujos":
https://www.figma.com/design/ib5IRmsQHIevXwS6xyXOZ7
