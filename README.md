# Sistema de Gestión de Biblioteca (Arquitectura de Microservicios)

## Autor: Jorge Patricio Chonlong Alcívar

Este proyecto es una aplicación web integral para la gestión de una biblioteca, construida bajo una arquitectura distribuida de microservicios en el backend y una interfaz de usuario moderna (SPA) en el frontend.

## 🚀 Tecnologías Utilizadas

**Backend:**
* [NestJS](https://nestjs.com/) (Framework Node.js)
* [TypeORM](https://typeorm.io/) (ORM para interacción con bases de datos)
* [PostgreSQL](https://www.postgresql.org/) (Sistema de base de datos relacional)
* TypeScript

**Frontend:**
* [Angular](https://angular.dev/) (Framework SPA, Componentes Standalone)
* [Tailwind CSS](https://tailwindcss.com/) (Framework CSS de utilidades)
* TypeScript

---

## 🏗 Estructura del Proyecto (Monorepo)

El proyecto está organizado en un único repositorio que contiene tanto el frontend como los múltiples servicios del backend de forma modular:

```text
biblioteca-microservicios/
├── backend/
│   ├── ms-usuarios/    # Microservicio para gestión y autenticación de usuarios
│   ├── ms-libros/      # Microservicio para catálogo e inventario
│   └── ms-prestamos/   # Microservicio para transacciones y validaciones cruzadas
└── frontend/           # Aplicación cliente web