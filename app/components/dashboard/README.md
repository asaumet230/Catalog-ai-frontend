# Dashboard Components Structure

Esta carpeta contiene todos los componentes específicos del dashboard de CatalogAI, organizados por funcionalidad.

## 📂 Estructura

```
dashboard/
├── sidebar/              # Barra lateral de navegación
├── header/              # Header con búsqueda y notificaciones
├── metrics/             # Cards de métricas principales
├── catalogs/            # Lista y gestión de catálogos
├── activity/            # Timeline de actividad
├── statistics/          # Gráficos y estadísticas
├── cta/                 # Call-to-action (crear catálogos)
├── quick-actions/       # Panel de acciones rápidas
└── index.ts             # Barrel export principal
```

## 🎯 Uso

Importa los componentes desde el barrel export:

```typescript
import {
  Sidebar,
  DashboardHeader,
  MetricsGrid,
  CatalogList,
  ActivityTimeline,
  StatisticsPanel,
  CreateCatalogCTA,
  QuickActionsPanel
} from '@/app/components/dashboard';
```

## 📋 Componentes por Módulo

### Sidebar
- `Sidebar` - Componente principal del sidebar
- `SidebarNav` - Links de navegación
- `SidebarFooter` - Footer con info de usuario

### Header
- `DashboardHeader` - Header principal del dashboard
- `SearchBar` - Búsqueda global
- `NotificationBell` - Campana de notificaciones
- `UserMenu` - Menú dropdown del usuario

### Metrics
- `MetricsGrid` - Grid de 4 métricas principales
- `MetricCard` - Card individual de métrica

### Catalogs
- `CatalogList` - Lista completa de catálogos
- `CatalogCard` - Card individual de catálogo
- `CatalogFilters` - Filtros y búsqueda
- `CatalogStatusBadge` - Badge de estado (completado, procesando, error)

### Activity
- `ActivityTimeline` - Timeline de actividad reciente
- `ActivityItem` - Item individual del timeline

### Statistics
- `StatisticsPanel` - Panel completo de estadísticas
- `ProductsChart` - Gráfico de productos procesados por día
- `PlatformChart` - Gráfico de distribución de plataformas
- `CategoryList` - Lista de categorías más generadas

### CTA
- `CreateCatalogCTA` - Sección completa de call-to-action
- `CTACard` - Card individual (Match & Organize / Generate from Scratch)

### Quick Actions
- `QuickActionsPanel` - Panel de acciones rápidas
- `QuickActionButton` - Botón individual de acción

## 🔗 Relación con Interfaces

Todos los componentes usan tipos de:
```typescript
import type {
  DashboardMetrics,
  Catalog,
  Activity,
  // ... etc
} from '@/app/interfaces';
```

## 🎨 Estilo

Los componentes siguen el sistema de diseño de CatalogAI:
- **Glassmorphism**: `bg-white/5 backdrop-blur-sm border border-white/10`
- **Gradientes**: cyan-blue, emerald-teal, orange-red
- **Fonts**: Outfit (títulos), Lato (cuerpo)
- **Componentes base**: Usar `Button` y `Card` de `@/app/components/ui`

## 📝 Convenciones

### Server vs Client Components
- Por defecto, crear **Server Components** (sin 'use client')
- Solo agregar `'use client'` si necesita:
  - useState, useEffect, hooks de React
  - Event handlers (onClick, onChange)
  - Browser APIs

### Naming
- Componentes: PascalCase (`MetricCard.tsx`)
- Archivos: PascalCase matching component name
- Folders: kebab-case (`quick-actions/`)

### Exports
- Usar named exports (no default)
- Cada módulo tiene su `index.ts` para barrel exports
- El `index.ts` principal re-exporta todo

## 🚀 Próximos Pasos

1. Crear componentes del Sidebar
2. Crear Header con búsqueda
3. Implementar MetricsGrid
4. Desarrollar CatalogList
5. Y seguir con el resto...
