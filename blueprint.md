# Blueprint: Plataforma de Streaming de Video

## Visión General

Este documento describe la arquitectura y el plan de desarrollo para una plataforma de streaming de video privada. La aplicación se construirá con Next.js en el frontend y se integrará con servicios de AWS para la autenticación, almacenamiento y distribución de video.

## Plan Actual

El objetivo de esta fase es refinar la estructura de enrutamiento y aplicar layouts específicos para las diferentes secciones de la aplicación.

### Pasos:

1.  **Crear Rutas de Autenticación (Sin Layout Principal):**
    *   `src/app/login/page.tsx`: Página de inicio de sesión.
    *   `src/app/signup/page.tsx`: Página de registro.

2.  **Crear Rutas de la Aplicación (con Layout Principal):**
    *   Se utilizará un grupo de rutas `(app)` para aplicar un layout con barra de navegación.
    *   `src/app/(app)/dashboard/page.tsx`: Panel principal con la galería de videos.
    *   `src/app/(app)/profile/page.tsx`: Página para que los usuarios gestionen su perfil.

3.  **Eliminar Rutas Redundantes:**
    *   Se eliminarán las rutas `/videos` y `/upload` para simplificar la navegación.
