# 🌽 Sabores de El Salvador

**Auténtica gastronomía salvadoreña — Landing page completa**

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Publicado-blue?style=flat-square)](https://edwinmerariguch-ops/gastronomia-el-salvador)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)



## 🔗 URL del Sitio Publicado


https://edwinmerariguch-ops/gastronomia-el-salvador





## 📋 Descripción del Proyecto

Landing page de una sola página para **Sabores de El Salvador**, una pupusería y restaurante familiar fundado en 1987 en Santa Ana. El sitio presenta:

- Historia del restaurante y sus fundadores
- Menú completo con pupusas, platos típicos, bebidas y postres
- Servicios: pupusería artesanal, restaurante, tour gastronómico y eventos privados
- Historia y origen de los ingredientes salvadoreños (maíz, loroco, chipilín, frijoles)
- Formulario de reserva de mesa con validación completa en JavaScript
- Diseño responsivo con tema editorial cálido inspirado en haciendas coloniales



## 📑 Secciones Implementadas

| # | Sección | Descripción |
|---|---------|-------------|
| 1 | **Hero** | Fondo oscuro con título, subtítulo, estadísticas y CTAs. Animación de plato rotatorio (DOM). |
| 2 | **Navbar** | Fija con scroll, anclas, menú hamburguesa y resaltado activo según scroll. |
| 3 | **Nosotros** | Historia de la familia Ramírez, pilares del negocio y cita de la fundadora. |
| 4 | **Servicios** | Grid 2×2 con Pupusería, Restaurante, Tour Gastronómico y Eventos Privados. |
| 5 | **Menú** | Tabs interactivos con 4 categorías: Pupusas, Platos Típicos, Bebidas y Postres. |
| 6 | **Historia** | Timeline de ingredientes (Maíz, Loroco, Frijoles, Chipilín) con contexto cultural. |
| 7 | **Formulario** | Reserva de mesa con validación JS completa, estado de éxito y mensajes de error. |
| 8 | **Footer** | Redes sociales, navegación, contacto, año dinámico y créditos. |



## 🛠️ Tecnologías Utilizadas

- **HTML5** — Semántica, ARIA roles, accesibilidad
- **CSS3** — Variables CSS, Grid, Flexbox, animaciones, diseño responsivo
- **JavaScript Vanilla** — DOM manipulation, validación, IntersectionObserver, eventos
- **Google Fonts** — Playfair Display, Crimson Pro, DM Mono
- **GitHub Pages** — Hosting gratuito



## ✅ Funcionalidades de JavaScript

### Manipulación del DOM
- Navbar: cambio de estilos al hacer scroll (`classList.add/remove`)
- Menú hamburguesa: toggle de clases, `aria-expanded`, bloqueo de scroll
- Tabs de menú: cambio dinámico de paneles con animación `fadeInUp`
- Plato hero: rotación automática de emojis y nombres de platillos (intervalo)
- Scroll reveal: `IntersectionObserver` para animar elementos al entrar en viewport
- Año dinámico en footer: `new Date().getFullYear()`
- Back-to-top: visibilidad condicional según posición de scroll

### Validación del Formulario
- **Nombre**: obligatorio, mínimo 3 caracteres, solo letras y acentos
- **Teléfono**: formato salvadoreño (+503) o internacional
- **Email**: formato RFC básico con regex
- **Fecha**: obligatoria, no puede ser pasada, máximo 6 meses
- **Hora, Personas, Servicio**: selección requerida
- **Términos**: checkbox obligatorio
- Validación en tiempo real (`blur`, `input`, `change`)
- Scroll y focus automático al primer campo con error
- Estado de carga simulado (1.4 s) y mensaje de confirmación personalizado



## 📁 Estructura del Repositorio


gastronomia-el-salvador/
├── index.html      # Estructura HTML semántica completa
├── styles.css      # Estilos CSS con variables, Grid, Flexbox y animaciones
├── script.js       # JavaScript: DOM, validación, tabs, scroll reveal
└── README.md       # Documentación del proyecto




## 📦 Proceso de Publicación en GitHub Pages

### Paso 1: Crear repositorio

```bash
# Crear carpeta e inicializar Git
mkdir gastronomia-el-salvador
cd gastronomia-el-salvador
git init
```

### Paso 2: Agregar archivos y primer commit

```bash
git add index.html styles.css script.js README.md
git commit -m "feat: estructura inicial del proyecto"
```

### Paso 3: Conectar con GitHub y publicar

```bash
# Crear repo en github.com y conectar
git remote add origin https://github.com/edwinmerariguch-ops/gastronomia-el-salvador.git
git branch -M main
git push -u origin main
```

### Paso 4: Activar GitHub Pages

1. Ir a **Settings** del repositorio en GitHub
2. Sección **Pages** → Source: **Deploy from a branch**
3. Branch: **main** → Folder: **/ (root)**
4. Clic en **Save**
5. Esperar 2–3 minutos y acceder a `https://edwinmerariguch-ops/gastronomia-el-salvador`

---

## 📌 Historial de Commits Documentados

```bash
# Commit 1 — Estructura base
git commit -m "feat: estructura inicial HTML con todas las secciones"

# Commit 2 — Estilos base y tokens de diseño
git commit -m "style: sistema de tokens CSS, navbar y hero section"

# Commit 3 — Secciones de contenido
git commit -m "feat: secciones nosotros, servicios y menú con tabs"

# Commit 4 — Historia de ingredientes y formulario
git commit -m "feat: timeline de ingredientes y formulario de reserva"

# Commit 5 — JavaScript completo
git commit -m "feat: validación JS, tabs, scroll reveal e interacciones DOM"

# Commit 6 — Responsivo y ajustes finales
git commit -m "style: diseño responsivo mobile-first y correcciones visuales"

# Commit 7 — README y documentación
git commit -m "docs: README con documentación completa del proyecto"
```

---

## 🎨 Decisiones de Diseño

| Decisión | Justificación |
|----------|---------------|
| **Paleta terracota / crema / oro** | Evoca la tierra salvadoreña, las pupusas y los mercados coloniales |
| **Playfair Display** | Fuente serif elegante que conecta tradición con modernidad |
| **Fondo oscuro mahogany en hero** | Contraste dramático que resalta el contenido y da profundidad |
| **Timeline para historia** | Organización temporal que conecta los ingredientes con su origen cultural |
| **Tabs en menú** | Reduce el scroll y mejora la experiencia de exploración del menú |
| **Grid 2×2 en servicios** | Comparación clara entre los 4 servicios disponibles |

---

## 🌐 Alternativas de Hosting

Si prefieres otra plataforma gratuita:

- **Netlify**: Arrastra la carpeta a [netlify.com/drop](https://app.netlify.com/drop)
- **Vercel**: `npx vercel` desde la carpeta del proyecto


---

## 👨‍💻 Créditos

Proyecto desarrollado por: Edwin Merari Guch Majano

- **Temática**: Gastronomía de El Salvador 🇸🇻
- **Institución**: Academia Codigo
- **Estudiante**: Ing. Edwin Guch
- **Fecha**: 2026

---

*Sabores de El Salvador — Tres generaciones cocinando con alma* 🌽
