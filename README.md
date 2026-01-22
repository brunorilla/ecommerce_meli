# Mercado Libre E-commerce Challenge

Aplicación full stack de e-commerce que consume la API de Mercado Libre, permitiendo buscar productos y ver sus detalles. Desarrollada con arquitectura limpia y buenas prácticas de desarrollo.

## Características

- Búsqueda de productos por texto o categoría
- Vista detallada de productos con descripción
- Navegación por categorías (breadcrumb)
- Soporte multiidioma (Español, Inglés, Portugués)
- Diseño responsive
- Lazy loading de páginas
- Manejo centralizado de errores
- Tests unitarios

## Tecnologías

### Backend

| Tecnología | Versión | Uso |
|------------|---------|-----|
| Node.js | 18+ | Runtime |
| Express | 4.21 | Framework HTTP |
| TypeScript | 5.7 | Tipado estático |
| Jest | 29.7 | Testing |
| Axios | 1.7 | Cliente HTTP |

### Frontend

| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 19.0 | UI Library |
| Vite | 6.1 | Build tool |
| Redux Toolkit | 2.5 | Estado global |
| React Router | 7.1 | Routing |
| TailwindCSS | 4.0 | Estilos |
| i18next | 24.2 | Internacionalización |
| Vitest | 3.0 | Testing |

## Requisitos

- Node.js >= 18
- Yarn o npm

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/ecommerce_meli.git
cd ecommerce_meli
```

### 2. Backend

```bash
cd backend
yarn install
```

Crear archivo `.env`:

```env
PORT=5000
NODE_ENV=development
MELI_API_URL=https://api.mercadolibre.com
MELI_SITE_ID=MLA
AUTHOR_NAME=Tu Nombre
AUTHOR_LASTNAME=Tu Apellido
```

### 3. Frontend

```bash
cd frontend
yarn install
```

Crear archivo `.env`:

```env
VITE_API_URL=http://localhost:5000
```

## Comandos

### Backend

| Comando | Descripción |
|---------|-------------|
| `yarn dev` | Inicia servidor en modo desarrollo |
| `yarn build` | Compila TypeScript a JavaScript |
| `yarn start` | Ejecuta el servidor en producción |
| `yarn test` | Ejecuta tests con Jest |

### Frontend

| Comando | Descripción |
|---------|-------------|
| `yarn dev` | Inicia servidor de desarrollo |
| `yarn build` | Build para producción |
| `yarn preview` | Preview del build |
| `yarn test` | Ejecuta tests con Vitest |
| `yarn coverage` | Genera reporte de cobertura |
| `yarn lint` | Ejecuta ESLint |

## Estructura del Proyecto

```
ecommerce_meli/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuración y constantes
│   │   ├── controllers/     # Controladores HTTP
│   │   ├── domain/          # Tipos e interfaces
│   │   ├── infrastructure/  # Servicios externos
│   │   ├── middleware/      # Middleware (errores, logging)
│   │   ├── routes/          # Definición de rutas
│   │   └── index.ts         # Punto de entrada
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── adapters/        # Transformación de datos
│   │   ├── components/      # Componentes React
│   │   ├── config/          # Configuración y constantes
│   │   ├── hooks/           # Custom hooks
│   │   ├── locales/         # Traducciones (i18n)
│   │   ├── pages/           # Páginas/vistas
│   │   ├── services/        # Servicios de API
│   │   ├── store/           # Redux store
│   │   ├── types/           # Tipos TypeScript
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── .editorconfig
├── .gitignore
└── README.md
```

## API Endpoints

### Búsqueda de productos

```http
GET /api/items?q={query}
GET /api/items?category={categoryId}
```

**Respuesta:**

```json
{
  "author": {
    "name": "string",
    "lastname": "string"
  },
  "categories": [
    { "id": "string", "name": "string" }
  ],
  "items": [
    {
      "id": "string",
      "title": "string",
      "price": {
        "currency": "string",
        "amount": 0,
        "decimals": 0
      },
      "picture": "string",
      "condition": "new|used",
      "free_shipping": true,
      "location": "string"
    }
  ]
}
```

### Detalle de producto

```http
GET /api/items/{id}
```

**Respuesta:**

```json
{
  "author": {
    "name": "string",
    "lastname": "string"
  },
  "item": {
    "id": "string",
    "title": "string",
    "price": {
      "currency": "string",
      "amount": 0,
      "decimals": 0
    },
    "picture": "string",
    "condition": "new|used",
    "free_shipping": true,
    "sold_quantity": 0,
    "description": "string",
    "categories": []
  }
}
```

### Health Check

```http
GET /health
```

## Arquitectura

### Backend

El backend sigue una arquitectura en capas:

- **Controllers**: Manejan las solicitudes HTTP y respuestas
- **Infrastructure**: Contiene la lógica de integración con APIs externas
- **Domain**: Define las interfaces y tipos del dominio
- **Middleware**: Manejo centralizado de errores y logging

### Frontend

El frontend implementa:

- **Redux Toolkit** para el manejo de estado global
- **Lazy loading** de páginas para mejor rendimiento
- **Adaptadores** para transformar datos del backend
- **Custom hooks** para encapsular lógica de negocio

## Testing

### Backend

```bash
cd backend
yarn test
```

### Frontend

```bash
cd frontend
yarn test
yarn coverage  # Con reporte de cobertura
```

## Licencia

MIT
