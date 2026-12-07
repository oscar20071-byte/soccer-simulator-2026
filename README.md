# Soccer Simulator 2026 · v2.2 Cloud

Soccer Simulator 2026 conserva su interfaz v2.1 y sus módulos, ahora con backend Node.js + Express, PostgreSQL, acceso por clave de competición y auditoría SHA-256 de los partidos.

## Requisitos
- Node.js 20 o superior.
- PostgreSQL (Neon recomendado).
- Una instancia Node.js (Render recomendado).

## Despliegue en Render
1. Sube este repositorio a GitHub y crea un servicio Web en Render usando el repositorio.
2. Render detectará `render.yaml`. El comando de instalación es `npm install` y el inicio es `npm start`.
3. Crea una base de datos PostgreSQL en Neon.
4. En las variables de entorno del servicio Render configura:
   - `DATABASE_URL`: cadena de conexión de Neon.
   - `DATABASE_SSL`: `true`.
   - `SESSION_SECRET`: Render puede generarla automáticamente mediante el blueprint.
   - `NODE_ENV`: `production`.
5. Espera a que el servicio esté **Live** y abre su URL.

## Primer acceso
- En la pantalla inicial configura una sola cuenta de administrador. El usuario debe tener entre 3 y 32 caracteres; la contraseña, entre 10 y 72.
- El administrador crea cada competición con su nombre, temporada y formato. No se precargan competiciones.
- La clave de acceso se genera al crear la competición y se muestra una sola vez. Cópiala y compártela con sus participantes.
- Los participantes eligen la competición e introducen su clave. No necesitan correo ni una cuenta individual.
- El administrador puede renovar la clave o eliminar la competición.

## Almacenamiento y auditoría
- El estado de cada espacio de competición se guarda en PostgreSQL y se comparte con quienes acceden con su clave.
- Cada partido simulado se registra en `match_audits` con su acta JSON y huella SHA-256.
- La verificación compara la huella guardada con el acta almacenada y con el acta que muestra el navegador.
- SHA-256 permite detectar cambios en el acta auditada; no acredita por sí solo quién creó el resultado.
- Los datos antiguos de Soccer Simulator guardados en el navegador se pueden migrar al primer espacio que abra el administrador desde ese mismo navegador.

## Desarrollo local
1. Copia `.env.example` a `.env` y completa `DATABASE_URL` y `SESSION_SECRET`.
2. Ejecuta `npm install`.
3. Ejecuta `npm start`.
4. Abre `http://localhost:3000`.

También puedes ejecutar `npm run db:init` para crear las tablas manualmente. El servidor prepara el esquema automáticamente al arrancar.

## Importante
La aplicación ya no puede funcionar como plataforma multiusuario completa en GitHub Pages porque Pages solo aloja archivos estáticos. Para utilizar inicio de sesión, PostgreSQL, claves y auditoría, debe ejecutarse en un servicio Node.js como Render.