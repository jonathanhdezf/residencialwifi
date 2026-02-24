# Arquitectura del Sistema FiberHub

## Vista General

FiberHub es una aplicación web completa para la gestión de redes WIFI en edificios residenciales. El sistema está construido con tecnologías modernas del lado del cliente que se comunican con una base de datos PostgreSQL a través de Supabase.

## Estructura de Componentes

### Frontend
- **HTML Semántico**: Estructura bien definida con elementos semánticos
- **CSS Moderno**: Diseño glassmorphism con variables CSS y animaciones
- **JavaScript Modular**: Lógica separada en módulos independientes
- **APIs Web**: Uso de Fetch API, Web Storage, y otras APIs modernas

### Backend
- **Supabase**: Plataforma de desarrollo basada en PostgreSQL
- **Autenticación**: Sistema de autenticación con roles
- **Base de Datos**: Relacional con políticas de seguridad
- **Realtime**: Funcionalidades en tiempo real

## Diagrama de Componentes

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   index.html    │────│  dashboard.html │────│   admin.html    │
│                 │    │                 │    │                 │
│  Login Page     │    │  Resident       │    │  Admin          │
│                 │    │  Dashboard      │    │  Dashboard      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         │                       │                       │
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   auth.js       │    │   store.js      │    │ notifications.js│
│                 │    │                 │    │                 │
│  Authentication │    │  Data Store     │    │  Notifications  │
│  Management     │    │  Management     │    │  Management     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                         ┌─────────────────┐
                         │ supabase.js     │
                         │                 │
                         │  Supabase       │
                         │  Integration    │
                         └─────────────────┘
                                 │
                         ┌─────────────────┐
                         │ PostgreSQL DB   │
                         │                 │
                         │  Profiles       │
                         │  Payments       │
                         │  Messages       │
                         │  Settings       │
                         └─────────────────┘
```

## Flujos de Trabajo

### Flujo de Autenticación
1. Usuario ingresa credenciales en `index.html`
2. `auth.js` procesa la autenticación con Supabase
3. Se verifica la existencia del perfil en la base de datos
4. Se redirige según el rol del usuario (residente/admin)

### Flujo de Datos
1. El componente solicita datos a `store.js`
2. `store.js` interactúa con Supabase para obtener/actualizar datos
3. Los datos se retornan al componente solicitante
4. La interfaz se actualiza con los nuevos datos

## Patrones de Diseño

### Módulos JavaScript
- Cada funcionalidad está encapsulada en su propio módulo
- Importación/exportación clara de funciones y objetos
- Separación de lógica de presentación y lógica de negocio

### Componentes Reutilizables
- Elementos UI consistentes a través de la aplicación
- Estilos CSS centralizados con variables
- Comportamientos JavaScript predecibles

## Seguridad

### Autenticación
- Validación de credenciales con Supabase
- Verificación de existencia de perfil
- Control de acceso basado en roles

### Autorización
- Políticas Row Level Security en PostgreSQL
- Validación de permisos en cada operación
- Auditoría de acciones críticas

## Rendimiento

### Optimización Frontend
- Carga diferida de recursos
- Actualización eficiente de la interfaz
- Gestión óptima de eventos

### Gestión de Estado
- Almacenamiento local mínimo
- Sincronización con servidor cuando sea necesario
- Actualización incremental de datos

## Responsividad

### Diseño Adaptativo
- Layout flexible para diferentes tamaños de pantalla
- Componentes adaptables a dispositivos móviles
- Interacciones táctiles optimizadas