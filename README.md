# Proyecto Ventas

Sistema de gestión de ventas con **Backend** en Node.js/Express y **Frontend** en Angular. Permite administrar clientes, productos, ventas y reportes.

## Estructura del Proyecto

Proyecto/
├─ BACKEND/ # Servidor Node.js/Express
├─ FRONTEND/ # Aplicación Angular
├─ DOCUMENTACION/ # (opcional) Documentos del proyecto



## Requisitos

- [Node.js](https://nodejs.org/) >= 16
- [npm](https://www.npmjs.com/)
- [Angular CLI](https://angular.io/cli)
- [Git](https://git-scm.com/)

## Clonar el Proyecto

```bash
git clone https://github.com/mchl27/Proyecto-Ventas.git
cd Proyecto-Ventas

Configuración del Backend
cd BACKEND
npm install


Crea un archivo .env con tus variables de entorno:
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASS=tu_contraseña
DB_NAME=ventas
PORT=3000


Levanta el servidor:
npm start


El backend estará en http://localhost:3000.

Configuración del Frontend
cd FRONTEND
npm install
ng serve

La aplicación Angular estará en http://localhost:4200.


Producción

Para construir el frontend para producción:
ng build --prod


ego puedes servirlo desde un servidor web o integrarlo al backend.

Notas

.gitignore ya configurado para ignorar node_modules, builds y archivos temporales.

Se recomienda tener Node.js y Angular actualizados.

Contribuciones

¡Bienvenidas! Abre un pull request para sugerir cambios.
