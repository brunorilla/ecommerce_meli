# Challenge Mercado Libre

Este es un proyecto full stack de un e-commerce, desarrollado con un backend en **Node.js con Express** y un frontend en **React con Vite y Redux Toolkit**. El backend proporciona una API que consume datos de Mercado Libre, mientras que el frontend muestra los resultados de búsqueda y los detalles de los productos.

## Mejoras Implementadas

### Seguridad
- Helmet.js para headers de seguridad HTTP
- Rate limiting para prevenir abusos
- CORS configurado con origenes permitidos
- Validación de entrada con express-validator
- Variables de entorno validadas con Zod

### Arquitectura
- Separación de concerns (app.ts/index.ts)
- Manejo centralizado de errores
- Logger estructurado con Winston
- Configuración de ambiente validada
- Error Boundaries en React
- Lazy loading de rutas

### Performance
- Compresión de respuestas HTTP
- Timeout configurado en Axios
- Code splitting en frontend
- Optimización de imágenes con nginx
- Skeleton loaders para mejor UX
- Debounced search

### DevOps
- Docker y docker-compose
- CI/CD con GitHub Actions
- Health check endpoints
- Monitoreo de logs estructurados

### Desarrollo
- Monorepo con workspaces
- Documentación API con Swagger
- Testing mejorado
- TypeScript estricto

## Tecnologías utilizadas

### Backend

- Node.js 20
- Express
- TypeScript
- Jest para testing
- Axios para llamadas HTTP
- Winston para logging
- Helmet para seguridad
- express-rate-limit
- express-validator
- Zod para validación de schemas
- compression
- swagger-jsdoc

### Frontend

- React 19
- Vite
- Redux Toolkit
- React Router DOM v7
- TailwindCSS v4
- Styled Components
- i18next para internacionalización
- Vitest y Testing Library para tests
- react-helmet para SEO

---

## 🛠️ Instalación y configuración

### 1️⃣ Clonar el repositorio

```sh
git clone https://github.com/brunorilla/ecommerce_meli.git
cd ecommerce_meli
```

### 2️⃣ Opción A: Ejecutar con Docker (Recomendado)

```sh
# Construir y ejecutar con docker-compose
docker-compose up --build

# O usar los scripts de npm
yarn docker:up
```

La aplicación estará disponible en:
- Frontend: http://localhost
- Backend: http://localhost:5000
- Health Check: http://localhost:5000/health

### 2️⃣ Opción B: Ejecutar en desarrollo local

####  Instalar todas las dependencias

Desde la raíz del proyecto:

```sh
yarn install
```

####  Configurar el backend

Copiar el archivo `.env.example` en la carpeta `backend` y crear `.env`:

```sh
cp backend/.env.example backend/.env
```

Las variables de entorno disponibles son:

```env
PORT=5000
NODE_ENV=development
API_BASE_URL=https://api.mercadolibre.com
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=info
AUTHOR_NAME=Bruno
AUTHOR_LASTNAME=Rilla Santiago
```

####  Ejecutar el backend en modo desarrollo

```sh
yarn dev
```

El backend se ejecutará en `http://localhost:5000`.

####  Construir y ejecutar el backend en producción

```sh
yarn build
yarn start
```

####  Ejecutar tests en el backend

```sh
yarn test
```

---

####  Configurar el frontend

Copiar el archivo `.env.example` en la carpeta `frontend` y crear `.env`:

```sh
cp frontend/.env.example frontend/.env
```

Las variables de entorno disponibles son:

```env
VITE_API_URL=http://localhost:5000
VITE_ENV=development
```

####  Ejecutar ambos servicios simultáneamente

Desde la raíz del proyecto:

```sh
yarn dev
```

O ejecutarlos individualmente:

```sh
# Terminal 1 - Backend
yarn dev:backend

# Terminal 2 - Frontend
yarn dev:frontend
```

####  Ejecutar el frontend en modo desarrollo

```sh
yarn dev
```

El frontend se ejecutará en `http://localhost:5173` por defecto.

####  Construir el frontend para producción

```sh
yarn build
```

####  Ejecutar tests en el frontend

```sh
yarn test
```

---

##  Estructura del Proyecto

```
 ecommerce_meli
 ┣  .github
 ┃ ┗  workflows
 ┃    ┗  ci.yml
 ┣  backend
 ┃ ┣  src
 ┃ ┃ ┣  config
 ┃ ┃ ┃ ┣  axios.ts
 ┃ ┃ ┃ ┗  environment.ts
 ┃ ┃ ┣  controllers
 ┃ ┃ ┃ ┣  ProductController.ts
 ┃ ┃ ┃ ┗  ProductController.test.ts
 ┃ ┃ ┣  domain
 ┃ ┃ ┃ ┗  Product.ts
 ┃ ┃ ┣  docs
 ┃ ┃ ┃ ┗  swagger.json
 ┃ ┃ ┣  infrastructure
 ┃ ┃ ┃ ┗  ProductService.ts
 ┃ ┃ ┣  middleware
 ┃ ┃ ┃ ┣  errorHandler.ts
 ┃ ┃ ┃ ┣  requestLogger.ts
 ┃ ┃ ┃ ┗  validators.ts
 ┃ ┃ ┣  routes
 ┃ ┃ ┃ ┗  ProductRoutes.ts
 ┃ ┃ ┣  utils
 ┃ ┃ ┃ ┗  logger.ts
 ┃ ┃ ┣  app.ts
 ┃ ┃ ┣  index.ts
 ┃ ┃ ┗  swagger.ts
 ┃ ┣  .dockerignore
 ┃ ┣  .env.example
 ┃ ┣  Dockerfile
 ┃ ┣  jest.config.js
 ┃ ┣  package.json
 ┃ ┗  tsconfig.json
 ┣  frontend
 ┃ ┣  src
 ┃ ┃ ┣  components
 ┃ ┃ ┃ ┣  __tests__
 ┃ ┃ ┃ ┣  Breadcrumb.tsx
 ┃ ┃ ┃ ┣  ErrorBoundary.tsx
 ┃ ┃ ┃ ┣  ErrorMessage.tsx
 ┃ ┃ ┃ ┣  Header.tsx
 ┃ ┃ ┃ ┣  LanguageSelector.tsx
 ┃ ┃ ┃ ┣  LoadingScreen.tsx
 ┃ ┃ ┃ ┣  LoadingSkeleton.tsx
 ┃ ┃ ┃ ┣  ProductDetail.tsx
 ┃ ┃ ┃ ┣  SearchBox.tsx
 ┃ ┃ ┃ ┣  SearchResultsItem.tsx
 ┃ ┃ ┃ ┗  SearchResultsList.tsx
 ┃ ┃ ┣  config
 ┃ ┃ ┃ ┗  environment.ts
 ┃ ┃ ┣  hooks
 ┃ ┃ ┃ ┣  __tests__
 ┃ ┃ ┃ ┣  useDebounce.ts
 ┃ ┃ ┃ ┣  useProductDetail.ts
 ┃ ┃ ┃ ┗  useSearchProducts.ts
 ┃ ┃ ┣  pages
 ┃ ┃ ┃ ┣  __tests__
 ┃ ┃ ┃ ┣  HomePage.tsx
 ┃ ┃ ┃ ┣  ProductDetailPage.tsx
 ┃ ┃ ┃ ┗  SearchResultsPage.tsx
 ┃ ┃ ┣  services
 ┃ ┃ ┃ ┣  __tests__
 ┃ ┃ ┃ ┗  productService.ts
 ┃ ┃ ┣  store
 ┃ ┃ ┃ ┣  slices
 ┃ ┃ ┃ ┃ ┣  productsSlice.ts
 ┃ ┃ ┃ ┃ ┗  productsSlice.test.ts
 ┃ ┃ ┃ ┗  index.ts
 ┃ ┃ ┣  App.tsx
 ┃ ┃ ┣  i18n.ts
 ┃ ┃ ┗  main.tsx
 ┃ ┣  .dockerignore
 ┃ ┣  .env.example
 ┃ ┣  Dockerfile
 ┃ ┣  nginx.conf
 ┃ ┣  package.json
 ┃ ┣  tsconfig.json
 ┃ ┗  vite.config.ts
 ┣  .gitignore
 ┣  docker-compose.yml
 ┣  package.json
 ┣  CONTRIBUTING.md
 ┗  README.md
```

---

##  Endpoints de la API

### Health Check

```
GET /health
```

Retorna el estado del servicio.

### Búsqueda de productos

```
GET /api/items?q=:query
GET /api/items?category=:category
```

**Ejemplos:**
- `GET http://localhost:5000/api/items?q=iphone`
- `GET http://localhost:5000/api/items?category=MLA1051`

### Detalle de producto

```
GET /api/items/:id
```

**Ejemplo:** `GET http://localhost:5000/api/items/MLA12345`

### Documentación Swagger

La documentación completa de la API está disponible en:
- `GET /api-docs` (cuando se implementa swagger-ui-express)
- Archivo JSON: `backend/src/docs/swagger.json`

---

## Scripts disponibles

### Desde la raíz del proyecto

```sh
yarn install:all      # Instalar dependencias de todo el monorepo
yarn dev             # Ejecutar backend y frontend simultáneamente
yarn build           # Construir todo para producción
yarn test            # Ejecutar todos los tests
yarn docker:build    # Construir imágenes Docker
yarn docker:up       # Levantar contenedores
yarn docker:down     # Detener contenedores
yarn docker:rebuild  # Reconstruir y levantar
```

---

## CI/CD

El proyecto incluye GitHub Actions que automáticamente:

1. Ejecuta tests del backend
2. Ejecuta tests del frontend
3. Verifica linting
4. Construye ambos proyectos
5. Construye imágenes Docker (en main branch)

El pipeline se ejecuta en:
- Push a `main`, `develop`, o ramas `claude/**`
- Pull requests a `main` o `develop`

---

## Contribuir

Por favor lee [CONTRIBUTING.md](CONTRIBUTING.md) para detalles sobre nuestro código de conducta y el proceso para enviarnos pull requests.

---

## Autor

**Bruno Rilla Santiago**

---

## Licencia

Este proyecto está bajo la Licencia MIT.

