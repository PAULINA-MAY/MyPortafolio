<div align="center">

# Portafolio · Fernanda May

**Full Stack Developer** · Mérida, Yucatán, México

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

Página única, bilingüe (ES/EN), responsiva y accesible, con fondos animados futuristas.

</div>

---

## 🎯 Objetivo

Presentar mi perfil profesional como Full Stack Developer ante reclutadores y posibles clientes. Con este portafolio quiero mostrar no solo las tecnologías con las que trabajo (React, Angular, NestJS, Node.js, TypeScript y SQL Server, entre otras), sino también las soluciones que he desarrollado, los problemas que he resuelto y mi capacidad para construir aplicaciones web completas, desde la interfaz hasta la API y la base de datos.

Para lograrlo, lo diseñé como una página única, bilingüe (español e inglés), responsiva y accesible, con una interfaz moderna y clara que facilita conocer mi experiencia, mis habilidades, mis proyectos destacados y mis servicios, y ponerse en contacto conmigo de forma directa.

## ✨ Características

- **Bilingüe sin recargar:** español por defecto e inglés, con selector en el navbar. La preferencia se guarda en `localStorage`.
- **Fondo futurista animado:** orbes de luz, cuadrícula en movimiento, línea de escaneo y una red de partículas que se dispersan al acercar el puntero.
- **Navbar con scrollytelling:** píldora que se desliza hasta la sección activa, barra de progreso de la página y modo compacto al hacer scroll.
- **Presentación animada:** saludo "Hola, soy" con efecto de escritura para mi nombre.
- **Secciones:** Inicio, Sobre mí, Habilidades, Proyectos, Servicios y Contacto, con tarjetas de vidrio y animaciones de entrada.
- **Habilidades:** barras de progreso con contadores animados.
- **Formulario de contacto:** con validación y envío mediante Formspree.
- **Accesible:** HTML semántico, `aria-*`, foco visible y respeto a `prefers-reduced-motion`.

## 🛠️ Tecnologías utilizadas

| Categoría | Tecnologías |
| --- | --- |
| **Base** | React 19 · TypeScript 7 (modo estricto) · Vite 8 |
| **Estilos** | Tailwind CSS 4 · CSS personalizado (animaciones y variables CSS) |
| **Patrones de React** | Context API · Hooks personalizados (`useLanguage`, `useReveal`, `useCountUp`, `useTypewriter`, `useScrollSpy`) |
| **APIs del navegador** | Canvas 2D · IntersectionObserver · ResizeObserver · `requestAnimationFrame` · `localStorage` |
| **Servicios** | Formspree (formulario de contacto) · Google Fonts (Roboto y Open Sans) |
| **Herramientas** | npm · `@vitejs/plugin-react` · `@tailwindcss/vite` · Git y GitHub |

No se usan librerías extra para animaciones, iconos ni traducciones: todo está hecho con las herramientas anteriores.

## 🎨 Diseño

Paleta **Theme 2**, más dos tintes claros derivados para el texto y los acentos sobre fondos oscuros.

| Token | Color | Uso |
| --- | --- | --- |
| `primary` | ![#10223D](https://img.shields.io/badge/-%20%20%20-10223D?style=flat-square) `#10223D` | Navbar, base y degradados |
| `secondary` | ![#2B1F4A](https://img.shields.io/badge/-%20%20%20-2B1F4A?style=flat-square) `#2B1F4A` | Degradados |
| `tertiary` | ![#4A264C](https://img.shields.io/badge/-%20%20%20-4A264C?style=flat-square) `#4A264C` | Degradados |
| `quaternary` | ![#673245](https://img.shields.io/badge/-%20%20%20-673245?style=flat-square) `#673245` | Secciones alternas |
| `quinary` | ![#784C34](https://img.shields.io/badge/-%20%20%20-784C34?style=flat-square) `#784C34` | Secciones alternas y footer |
| `accent-light` | ![#F0C4D3](https://img.shields.io/badge/-%20%20%20-F0C4D3?style=flat-square) `#F0C4D3` | Acentos y botones (derivado) |
| `accent-2-light` | ![#F3CDB0](https://img.shields.io/badge/-%20%20%20-F3CDB0?style=flat-square) `#F3CDB0` | Acentos secundarios (derivado) |

Tipografías: **Roboto** para títulos y **Open Sans** para el texto.

## 🚀 Primeros pasos

```bash
npm install
npm run dev
```

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Revisión de tipos y build de producción |
| `npm run preview` | Previsualizar el build |

## 📁 Estructura

```text
src/
├── components/   Navbar, Hero, About, Skills, Projects, Services, Contact,
│                 Section, Icon y FuturisticBackground
├── data/         profile, skills, projects y services
├── hooks/        useReveal, useCountUp, useTypewriter y useScrollSpy
├── i18n/         translations, LanguageContext y useLanguage
├── App.tsx
├── main.tsx
└── index.css     Tema de Tailwind y animaciones
```

## 📝 Pendientes

Busca `TODO` en el código:

- [ ] `src/data/profile.ts`: correo, GitHub y LinkedIn reales.
- [ ] `public/cv-fernanda-may.pdf`: agregar el CV.
- [ ] `src/data/projects.ts`: capturas (`image`), `repo` y `demo` de cada proyecto.
- [ ] `src/data/skills.ts`: los porcentajes (`level`) son estimaciones; ajústalos.
- [ ] Formulario: crear un formulario en Formspree y copiar `.env.example` a `.env` con `VITE_FORMSPREE_ID`.

---

<div align="center">

Hecho por **Fernanda May**

</div>
