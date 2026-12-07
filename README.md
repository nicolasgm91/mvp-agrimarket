# AgriMarket

Plataforma web de comercio agrícola local que conecta a pequeños y medianos productores con consumidores finales y establecimientos comerciales (restaurantes, minimercados). Proyecto integrador de la materia Análisis y Diseño de Sistemas, Ingeniería de Software, semestre 2026-II.

## Funcionalidad

- **Flujo del comprador**: catálogo con filtros y búsqueda, detalle de producto, carrito con desglose del pedido (peso, subtotal, flete y descuento) y comprobante digital de despacho.
- **Flujo del productor**: publicación de cosechas en 3 pasos (una decisión por pantalla), gestión de cosechas con edición de precio y stock, pausa/reanudación de publicaciones y reportes de ventas.
- **Sesión**: registro con selección de rol (productor o comprador) e inicio de sesión.

El alcance del MVP es la capa de presentación con persistencia local: los datos se guardan en `localStorage` con datos de demostración (datos quemados). No incluye backend ni base de datos.

## Stack

- React 19 + TypeScript + Vite
- Estilos CSS con tokens de diseño (`src/styles/tokens.css`), nomenclatura BEM
- Pruebas: Vitest + Testing Library (cobertura mínima del 85% sobre componentes y hooks)
- Despliegue: Vercel

## Estructura

Organización por capas con separación de responsabilidades:

```
src/
├── types/       # contratos de datos (zod) y tipos derivados
├── services/    # reglas de negocio puras y único acceso a datos
├── hooks/       # estado compartido y lógica de pantalla
├── components/  # componentes del UI kit reutilizables
├── screens/     # vistas declarativas
├── styles/      # tokens de diseño del UI kit de Figma
└── test/        # pruebas unitarias y de componentes
```

## Scripts

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo
npm run build      # build de producción (tsc -b && vite build)
npm run test       # pruebas en modo observación
npm run test:run   # pruebas en modo ejecución única
npm run coverage   # pruebas con reporte de cobertura
npm run lint       # análisis estático con Oxlint
```

## Autor

Nicolás Gamba Moreno
Facultad de Ingeniería, Corporación Universitaria Iberoamericana
Análisis y Diseño de Sistemas, Ingeniería de Software — 2026
