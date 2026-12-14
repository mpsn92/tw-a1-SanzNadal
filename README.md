# TW-A1 · Perfil tipo 'link in bio'

Página de perfil personal con enlaces al estilo de las utilizadas en redes sociales, desarrollada con **Angular** (Standalone Components) y **Tailwind CSS**. Diseñada con enfoque _mobile-first_, incluye foto de perfil, biografía, lista de enlaces generada desde un array, iconos de redes sociales, tarjeta de último proyecto destacado y modo oscuro controlado desde Angular.

**Autor/a:** Mari Paz Sanz Nadal
**Asignatura:** Diseño de Interfaces
**Curso:** DAW
**Código del ejercicio:** TW-A1

---

## 🧰 Tecnologías utilizadas

- [Angular](https://angular.dev/) (v17+ con Standalone Components).
- [Tailwind CSS v4](https://tailwindcss.com/) integrado mediante PostCSS (`@tailwindcss/postcss`).
- TypeScript y HTML.
- Nueva sintaxis de control de flujo de Angular (`@for`, `@if`).
- Nueva API de inputs basada en funciones (`input()`).
- Señales (`signal()`) para el contador de clics.
- **Sin archivos CSS propios de componentes**: todo el diseño se maqueta con utilidades de Tailwind y la variante `dark:`.

---

## ✅ Requisitos previos

- **Node.js** en versión LTS (≥ 18) y **npm** instalados.
- **Angular CLI** instalado de forma global (`npm install -g @angular/cli`).
- Editor recomendado: Visual Studio Code.
- Git configurado y cuenta en GitHub o GitLab.

---

## 🚀 Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/[tu-usuario]/tw-a1-[apellido].git
   cd tw-a1-[apellido]
   ```

2. Instala las dependencias:

```
bash
npm install
```

3. Arranca el servidor de desarrollo:

**bash**

```
ng serve -o
```

4. Genera la build de producción (opcional):

```
bash
ng build
```

tw-a1-[apellido]/
├── src/
│ ├── app/
│ │ ├── components/
│ │ │ ├── perfil/ # Foto, bio, iconos sociales y botón de tema
│ │ │ ├── lista-enlaces/ # Lista de enlaces con @for
│ │ │ ├── boton-enlace/ # Botón individual (hijo)
│ │ │ └── destacado/ # Tarjeta de último proyecto
│ │ ├── app.ts # Componente raíz
│ │ └── app.html # Plantilla raíz centrada (max-w-md)
│ ├── styles.css # @import "tailwindcss" + custom-variant dark
│ └── index.html
├── .postcssrc.json # Configuración de PostCSS para Tailwind
├── angular.json
├── package.json
└── README.md

---

### 🚀 ¿Qué hacemos ahora?

1. **Verifica en local**: ejecuta `ng serve -o` y comprueba:
   - El botón de modo oscuro cambia toda la página y, si recargas, mantiene el tema elegido.
   - Al hacer clic en un enlace se incrementa el contador de clics (badge morado).
   - En modo responsive (F12 → móvil), la tarjeta ocupa todo el ancho con márgenes cómodos y los botones son grandes.
2. **Sube a GitHub**: como en los ejercicios anteriores, crea el repo vacío `tw-a1-apellido`, haz los commits progresivos y `git push`.
