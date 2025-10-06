# PharmaTrack Frontend

Sistema integral de gestión farmacéutica con arquitectura de microservicios. Frontend desarrollado con React, TypeScript, TailwindCSS y shadcn/ui.

## 🚀 Características

- **Dashboard** con monitoreo de servicios en tiempo real
- **Gestión de Inventario** (sucursales, stock, movimientos)
- **Catálogo de Productos** con búsqueda avanzada
- **Sistema de Recetas** médicas
- **Validación de Disponibilidad** de productos
- **Panel Analítico** con KPIs y gráficos
- **Interfaz Responsive** y moderna
- **Integración** con 5 microservicios

## 🛠️ Stack Tecnológico

### Frontend
- React 19 + TypeScript
- Vite (Build Tool)
- TailwindCSS (Styling)
- React Router (Routing)
- React Query (State Management)
- Axios (HTTP Client)
- Recharts (Charts)
- shadcn/ui (Components)

### Backend (Microservicios)
- **Inventario**: Java + Spring Boot + PostgreSQL
- **Recetas**: Python + FastAPI + MySQL
- **Catálogo**: Node.js + Express + MongoDB
- **Orquestador**: Sin base de datos
- **Analítico**: Python + AWS Athena

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con la URL del ALB

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🔧 Variables de Entorno

El archivo `.env` ya está configurado con las variables de tu infraestructura. **Solo necesitas la variable `VITE_API_BASE_URL`** para que el frontend funcione.

### Variables Críticas para el Frontend:
```env
# API Base URL - Application Load Balancer (REQUERIDA)
VITE_API_BASE_URL=http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com
```

### Variables de Backend (Referencia):
```env
# ==== Inventario (PostgreSQL en MV BD) ====
PG_HOST=172.31.25.95
PG_PORT=5432
PG_DB=inventario
PG_USER=carlosalith
PG_PASSWORD=111821

# ==== Recetas (MySQL en MV BD) ====
MYSQL_URL=mysql+pymysql://carlosalith:111821@172.31.25.95:3306/recetas

# ==== Catálogo (MongoDB en MV BD) ====
MONGO_URL=mongodb://carlosalith:111821@172.31.25.95:27017/catalogo?authSource=admin
CATALOGO_PORT=8084

# ==== Orquestador ====
ORQUESTADOR_PORT=8085

# ==== Analítico (Athena) ====
AWS_REGION=us-east-1
ATHENA_DB=pharmatrack_raw
ATHENA_OUTPUT=s3://resultados-athena-g6/

# ==== CORS (para TODOS los MS) ====
CORS_ORIGINS=*

# ==== ALB / Base paths ====
ALB_DNS=lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com
INVENTARIO_BASE_PATH=/inventario
RECETAS_BASE_PATH=/recetas
CATALOGO_BASE_PATH=/catalogo
ORQUESTADOR_BASE_PATH=/orquestador
ANALITICO_BASE_PATH=/analitico
```

> **Nota:** Las variables de backend son solo para referencia. El frontend solo necesita `VITE_API_BASE_URL` para conectarse al ALB.

## 🚀 Despliegue en AWS Amplify

### 1. Preparar el Repositorio

Asegúrate de que el código esté en un repositorio Git (GitHub, GitLab, etc.).

### 2. Conectar con AWS Amplify

1. Ve a la consola de AWS Amplify
2. Selecciona "Host web app"
3. Conecta tu repositorio Git
4. Selecciona la rama principal (main/master)

### 3. Configurar Build Settings

Amplify detectará automáticamente que es un proyecto Vite, pero puedes personalizar la configuración:

**Build Command:**
```bash
npm ci && npm run build
```

**Artifact Directory:**
```
dist
```

**Environment Variables:**
```
VITE_API_BASE_URL=http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com
```

### 4. Configuración Avanzada (amplify.yml)

Si necesitas más control, crea un archivo `amplify.yml` en la raíz:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

### 5. Desplegar

1. Guarda la configuración
2. Amplify iniciará el proceso de build automáticamente
3. Una vez completado, tendrás una URL de producción

## 📊 Endpoints de la API

Todos los microservicios están detrás de un Application Load Balancer:

| Servicio | Base Path | Tecnología | Base de Datos |
|----------|-----------|------------|----------------|
| Inventario | `/inventario` | Java + Spring Boot | PostgreSQL |
| Recetas | `/recetas` | Python + FastAPI | MySQL |
| Catálogo | `/catalogo` | Node.js + Express | MongoDB |
| Orquestador | `/orquestador` | Sin BD | - |
| Analítico | `/analitico` | Python + Athena | AWS Athena |

### Ejemplos de Endpoints

```bash
# Health checks
GET /inventario/healthz
GET /recetas/recetas/healthz
GET /catalogo/healthz
GET /orquestador/healthz
GET /analitico/healthz

# Inventario
GET /inventario/sucursales?distrito=barranco
POST /inventario/sucursales
GET /inventario/stock?id_producto=10
PATCH /inventario/stock

# Recetas
POST /recetas/recetas
GET /recetas/recetas?estado=ACTIVA
GET /recetas/recetas/1

# Catálogo
GET /catalogo/productos?busqueda=flema
GET /catalogo/productos/10
POST /catalogo/productos

# Orquestador
GET /orquestador/disponibilidad?producto=10
POST /orquestador/receta/validar

# Analítico
GET /analitico/kpi/stockout
GET /analitico/kpi/fill-rate
```

## 🧪 Testing

```bash
# Ejecutar tests
npm run test

# Tests con UI
npm run test:ui

# Linting
npm run lint
```

## 📁 Estructura del Proyecto

```
src/
├── api/                    # Clientes API para microservicios
│   ├── axios.ts
│   ├── inventario.ts
│   ├── recetas.ts
│   ├── catalogo.ts
│   ├── orquestador.ts
│   └── analitico.ts
├── components/             # Componentes reutilizables
│   ├── ui/                # Componentes shadcn/ui
│   ├── common/            # Componentes comunes
│   └── layout/            # Layout principal
├── pages/                 # Páginas de la aplicación
│   ├── Dashboard.tsx
│   ├── Inventario/
│   ├── Catalogo/
│   ├── Recetas/
│   ├── Orquestador/
│   ├── Analitico/
│   └── About.tsx
├── lib/                   # Utilidades y configuración
│   ├── queryClient.ts
│   ├── utils.ts
│   └── __tests__/
├── types/                 # Tipos TypeScript
│   └── index.ts
├── router.tsx             # Configuración de rutas
├── App.tsx               # Componente principal
└── main.tsx              # Punto de entrada
```

## 🔗 Enlaces Útiles

- **Swagger UI**: Cada microservicio expone su documentación en `/swagger-ui.html`
- **AWS Amplify**: [Console](https://console.aws.amazon.com/amplify/)
- **Documentación React**: [react.dev](https://react.dev)
- **TailwindCSS**: [tailwindcss.com](https://tailwindcss.com)
- **shadcn/ui**: [ui.shadcn.com](https://ui.shadcn.com)

## 🐛 Solución de Problemas

### Error de CORS
Si encuentras errores de CORS, verifica que el ALB esté configurado correctamente y que los microservicios permitan las peticiones desde el dominio de Amplify.

### Variables de Entorno
Asegúrate de que `VITE_API_BASE_URL` esté configurada correctamente en Amplify.

### Build Fails
Verifica que todas las dependencias estén instaladas correctamente y que no haya errores de TypeScript.

## 📝 Notas de Desarrollo

- El proyecto usa React Query para el manejo de estado remoto
- Los toasts se manejan con Sonner
- Los gráficos se renderizan con Recharts
- El diseño es completamente responsive
- Se incluyen tests básicos con Vitest

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.