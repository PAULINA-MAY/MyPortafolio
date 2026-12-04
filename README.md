# Portafolio – Fernanda May

SPA bilingüe (ES/EN) con React 19, TypeScript estricto y Tailwind CSS. Especificación en `AGENTE.md`.

## Objetivo

Presentar mi perfil profesional como Full Stack Developer ante reclutadores y posibles clientes. Con este portafolio quiero mostrar no solo las tecnologías con las que trabajo (React, Angular, NestJS, Node.js, TypeScript y SQL Server, entre otras), sino también las soluciones que he desarrollado, los problemas que he resuelto y mi capacidad para construir aplicaciones web completas, desde la interfaz hasta la API y la base de datos.

Para lograrlo, lo diseñé como una página única, bilingüe (español e inglés), responsiva y accesible, con una interfaz moderna y clara que facilita conocer mi experiencia, mis habilidades, mis proyectos destacados y mis servicios, y ponerse en contacto conmigo de forma directa.

## Comandos

- `npm run dev` – servidor de desarrollo
- `npm run build` – typecheck + build de producción
- `npm run preview` – previsualizar el build

## Pendientes (buscar `TODO` en el código)

- `src/data/profile.ts`: correo, GitHub, LinkedIn reales.
- `public/cv-fernanda-may.pdf`: agregar el CV.
- `src/data/projects.ts`: capturas (`image`), `repo` y `demo` de cada proyecto.
- `src/data/skills.ts`: los porcentajes (`level`) son estimaciones; ajústalos.
- Formulario: crear un formulario en Formspree y copiar `.env.example` a `.env` con `VITE_FORMSPREE_ID`.
