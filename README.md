# Biblioteca con Express y Redux (NativeScript + Angular)

## 1. Servidor
    cd server
    npm install
    npm start

## 2. Ngrok (en otra terminal)
    ngrok http 3000

Copia la URL https en `src/app/shared/config.ts`.

## 3. App (en la carpeta principal)
    npm install
    ns run android

## Dónde está cada requisito
| # | Requisito | Archivo |
|---|-----------|---------|
| 1 | API Express con GET y filtro por querystring | server/index.js |
| 2 | Caja de texto, botón y resultados filtrados | src/app/buscar |
| 3 | URL de Ngrok configurable | src/app/shared/config.ts |
| 4 | Service con la petición HTTP | src/app/shared/libros-api.service.ts |
| 5 | Lectura persistente del usuario (ApplicationSettings) | src/app/shared/ajustes.service.ts |
| 6 | Pantalla para editar el usuario | src/app/ajustes |
| 7 | Ícono de favorito | src/app/buscar |
| 8 | Sección de favoritos | src/app/favoritos |
| 9 | "Leer ahora" despacha una acción | src/app/favoritos, src/app/store |
| 10 | Lista reactiva con select del Store | src/app/inicio |

Los favoritos y la lista de lectura viven en el store (memoria) y se vacían al cerrar la app.
