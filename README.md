# Soccer Simulator 2026 · v2.3 Local

Simulador de fútbol estático para GitHub Pages. No necesita servidor, PostgreSQL, Neon, Render, cuentas ni claves externas.

## Publicación en GitHub Pages
1. Mantén los archivos del simulador en la rama principal.
2. En GitHub abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`.
5. Guarda y abre la URL de GitHub Pages del repositorio.

No se requiere ejecutar `npm install` ni configurar variables de entorno.

## Funciones
- Gestión local de clubes, jugadores, plantillas y alineaciones.
- Creación y gestión de competiciones, calendarios y partidos.
- Simulación de partidos, lesiones, sanciones y estadísticas.
- Premios, estadios, historial y configuración.
- Copiar informes, tablas y estadísticas para Discord.
- Exportar e importar respaldos JSON.
- Huella SHA-256 local por partido y verificación desde el navegador.
- Almacenamiento mediante `localStorage` y funcionamiento PWA con caché.

## Límites de la versión local
- Los datos quedan guardados en el navegador y dispositivo donde se utilizan.
- Borrar los datos del navegador puede eliminar el progreso; exporta respaldos JSON periódicamente.
- Los participantes no comparten automáticamente sus cambios ni existe sincronización entre dispositivos.
- No hay cuentas, claves de acceso compartidas ni panel de administración en línea.
- La huella SHA-256 se calcula en el navegador. Sirve para comprobar si el acta guardada coincide con su huella, pero no es un registro inmutable ni una prueba independiente contra alguien que pueda modificar los datos locales.

## Respaldo recomendado
En **Configuración**, utiliza la opción de exportar respaldo JSON y conserva una copia fuera del navegador. Para continuar en otro dispositivo, importa ese archivo allí.
