# CRM con Inteligencia Artificial

Sistema de Gestión de Relaciones con Clientes (CRM) potenciado con herramientas de IA para automatizar y optimizar la interacción con clientes, análisis de datos y toma de decisiones.

## Características

- **Gestión de Clientes**: Administración completa del ciclo de vida del cliente
- **Automatización con IA**: Integración con modelos de lenguaje para análisis de sentimiento, resumen de conversaciones y predicciones
- **Dashboard Inteligente**: Visualización de métricas y insights generados por IA
- **API RESTful**: Backend robusto con arquitectura limpia

## Arquitectura

```
/
├── packages/backend/      # API NestJS + TypeORM + PostgreSQL
│   ├── src/
│   │   ├── application/   # Casos de uso y servicios
│   │   ├── domain/        # Entidades y lógica de negocio
│   │   └── infrastructure/# Controladores, DB, interceptores
│   └── Dockerfile
├── packages/frontend/     # React 19 + Vite + TypeScript
│   └── Dockerfile
└── docker-compose.yml     # Orquestación de servicios
```

## Stack Tecnológico

### Backend
- **NestJS** - Framework Node.js escalable
- **TypeORM** - ORM para PostgreSQL
- **Zod** - Validación de esquemas
- **PostgreSQL** - Base de datos relacional

### Frontend
- **React 19** - UI library
- **Vite** - Build tool ultrarrápido
- **TypeScript** - Tipado estático

### Infraestructura
- **Docker** - Contenedores multi-stage
- **Nginx** - Servidor web para el frontend

## Requisitos

- Docker y Docker Compose
- Node.js 20+ (para desarrollo local)

## Instalación

### Con Docker (Recomendado)

```bash
# Construir y levantar todos los servicios
docker-compose up --build

# Acceder a:
# - Frontend: http://localhost:80
# - API: http://localhost:3000
```

### Desarrollo Local

**Backend:**
```bash
cd packages/backend
npm install
npm run start:dev    # Puerto 3000
```

**Frontend:**
```bash
cd packages/frontend
npm install
npm run dev          # Puerto 5173 (Vite default)
```

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run start:dev` | Backend con hot-reload |
| `npm run test` | Tests unitarios (Jest) |
| `npm run test:e2e` | Tests end-to-end |
| `npm run lint` | ESLint con auto-fix |
| `npm run format` | Formateo con Prettier |
| `npm run dev` | Frontend Vite dev server |
| `npm run build` | Build de producción |

## Estructura del Proyecto

El backend sigue una arquitectura en capas:

- **Domain**: Entidades y reglas de negocio puras
- **Application**: Casos de uso, servicios y lógica de aplicación
- **Infrastructure**: Controladores HTTP, repositorios, filtros e interceptores

Características implementadas:
- Patrón Unit of Work para transacciones
- Repositorio genérico con soporte transaccional
- Interceptores de respuesta estandarizados
- Manejo global de excepciones
- Validación con Zod

## Roadmap de IA

- [ ] Análisis de sentimiento en interacciones con clientes
- [ ] Generación automática de resúmenes de conversaciones
- [ ] Predicción de churn con modelos de ML
- [ ] Asistente virtual integrado
- [ ] Clasificación automática de leads
- [ ] Recomendaciones personalizadas

## Licencia

ISC