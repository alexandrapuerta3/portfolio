# Portfolio · Alexandra Puerta Martín

Portfolio personal de **Alexandra Puerta Martín**, desarrolladora web junior.
Web estática hecha con **HTML, CSS y JavaScript**, sin frameworks ni dependencias, y publicada en **Render** como *Static Site*.

## Estructura

```
portfolio/
├── public/                  ← lo que se publica (carpeta de publicación en Render)
│   ├── index.html           ← la página
│   ├── css/styles.css       ← estilos (mobile-first)
│   ├── js/main.js           ← menú móvil y sección activa del menú
│   ├── img/                 ← foto, favicon, icono de iPhone e imagen para redes (Open Graph)
│   └── docs/                ← CV en PDF para descargar
├── cv/cv.html               ← fuente del CV (se convierte a PDF con el navegador)
├── tools/                   ← fuentes de la imagen Open Graph y del icono de iPhone
└── README.md
```

## Verlo en local

**Opción 1 (la más rápida):** abre `public/index.html` con doble clic en el navegador.

**Opción 2 (como en un servidor real):** desde la carpeta del proyecto ejecuta

```bash
python -m http.server 8000 -d public
```

y abre <http://localhost:8000>. Para pararlo, pulsa `Ctrl + C`.

También puedes usar la extensión **Live Server** de VS Code: clic derecho sobre `public/index.html` y luego **Open with Live Server**.

## Publicación en Render

| Ajuste | Valor |
|---|---|
| Tipo de servicio | Static Site |
| Rama | `main` |
| Build command | *(vacío)* |
| Publish directory | `public` |

Cada `git push` a `main` vuelve a publicar la web automáticamente.

## Actualizar el CV

1. Edita `cv/cv.html`.
2. Genera el PDF con Microsoft Edge (o Chrome), desde la carpeta del proyecto:

   ```bash
   "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --no-pdf-header-footer --print-to-pdf="public/docs/Alexandra-Puerta-Martin-CV.pdf" "file:///C:/Users/Alexandra/Desktop/portfolio/cv/cv.html"
   ```

   O ábrelo en el navegador, pulsa **Imprimir** y elige **Guardar como PDF** (tamaño A4, márgenes «Ninguno», sin encabezados ni pies y con «Gráficos de fondo» activado).
3. Comprueba que ocupa una sola página.

## Decisiones técnicas

- **Sin dependencias:** ni frameworks ni fuentes externas (se usa la fuente del sistema), para que cargue rápido.
- **Accesibilidad:** HTML semántico, enlace «Saltar al contenido», foco visible, contraste AA, textos alternativos, menú con `aria-expanded` que se cierra con `Escape`, y respeto a `prefers-reduced-motion`.
- **Sin JavaScript también funciona:** el menú se muestra completo.
- **Puntos de corte:** móvil por defecto, tablet desde 768 px y menú horizontal desde 1024 px.
