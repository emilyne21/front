# Endpoints de PharmaTrack

## 🌐 Application Load Balancer (ALB)

**URL Base:** `http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com`

## 📋 Microservicios y Endpoints

### 1. 📦 Inventario (PostgreSQL)
**Base Path:** `/inventario`
**Tecnología:** Java + Spring Boot + PostgreSQL
**Puerto Backend:** 8081 (interno)

#### Endpoints Disponibles:
```bash
# Health Check
GET /inventario/healthz

# Sucursales
GET /inventario/sucursales?distrito=barranco
POST /inventario/sucursales
PUT /inventario/sucursales/{id_sucursal}

# Stock
GET /inventario/stock?id_producto=10&id_sucursal=4&distrito=barranco
PATCH /inventario/stock

# Movimientos
GET /inventario/movimientos?producto_id=10&sucursal_id=4
```

### 2. 📋 Recetas (MySQL)
**Base Path:** `/recetas`
**Tecnología:** Python + FastAPI + MySQL
**Puerto Backend:** 8082 (interno)

#### Endpoints Disponibles:
```bash
# Health Check
GET /recetas/recetas/healthz

# Recetas
POST /recetas/recetas
GET /recetas/recetas?estado=ACTIVA&desde=2024-01-01&hasta=2024-12-31
GET /recetas/recetas/{id_receta}
POST /recetas/recetas/{id_receta}/detalle
```

### 3. 🔍 Catálogo (MongoDB)
**Base Path:** `/catalogo`
**Tecnología:** Node.js + Express + MongoDB
**Puerto Backend:** 8084

#### Endpoints Disponibles:
```bash
# Health Check
GET /catalogo/healthz

# Productos
GET /catalogo/productos?busqueda=flema&codigo_atc=777&requiere_receta=true&habilitado=true&tamano_pagina=50&pagina=1
GET /catalogo/productos/{id}
GET /catalogo/productos/codigos-barras/{ean}
POST /catalogo/productos
PUT /catalogo/productos/{id}
```

### 4. ⚙️ Orquestador
**Base Path:** `/orquestador`
**Tecnología:** Sin base de datos
**Puerto Backend:** 8085

#### Endpoints Disponibles:
```bash
# Health Check
GET /orquestador/healthz

# Disponibilidad
GET /orquestador/disponibilidad?producto=10&busqueda=flema&distrito=barranco&stock_minimo=1
GET /orquestador/ficha-producto/{producto}

# Validación de Recetas
POST /orquestador/receta/validar
GET /orquestador/receta/{id}/validacion
```

### 5. 📊 Analítico (Athena)
**Base Path:** `/analitico`
**Tecnología:** Python + AWS Athena
**Puerto Backend:** 8086 (interno)

#### Endpoints Disponibles:
```bash
# Health Check
GET /analitico/healthz

# KPIs
GET /analitico/kpi/stockout?distrito=barranco
GET /analitico/kpi/fill-rate?desde=2024-01-01&hasta=2024-12-31&distrito=barranco
GET /analitico/top/quiebres?limite=20
GET /analitico/kpi/cobertura
```

## 🔧 Configuración de Base de Datos

### PostgreSQL (Inventario)
```env
PG_HOST=172.31.25.95
PG_PORT=5432
PG_DB=inventario
PG_USER=carlosalith
PG_PASSWORD=111821
```

### MySQL (Recetas)
```env
MYSQL_URL=mysql+pymysql://carlosalith:111821@172.31.25.95:3306/recetas
```

### MongoDB (Catálogo)
```env
MONGO_URL=mongodb://carlosalith:111821@172.31.25.95:27017/catalogo?authSource=admin
```

### AWS Athena (Analítico)
```env
AWS_REGION=us-east-1
ATHENA_DB=pharmatrack_raw
ATHENA_OUTPUT=s3://resultados-athena-g6/
```

## 🌐 CORS Configuration

Todos los microservicios están configurados con:
```env
CORS_ORIGINS=*
```

## 📝 Ejemplos de Uso

### Consultar Disponibilidad
```bash
curl "http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com/orquestador/disponibilidad?producto=10&distrito=barranco"
```

### Crear Nueva Receta
```bash
curl -X POST "http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com/recetas/recetas" \
  -H "Content-Type: application/json" \
  -d '{"id_sucursal": 1, "nombre_paciente": "Juan Pérez"}'
```

### Buscar Productos
```bash
curl "http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com/catalogo/productos?busqueda=flema&habilitado=true"
```

## 🔍 Swagger UI

Cada microservicio expone su documentación en:
- Inventario: `http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com/inventario/swagger-ui.html`
- Recetas: `http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com/recetas/swagger-ui.html`
- Catálogo: `http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com/catalogo/swagger-ui.html`
- Orquestador: `http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com/orquestador/swagger-ui.html`
- Analítico: `http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com/analitico/swagger-ui.html`
