# SkillTech · Dirección de arte · Enero 2027

Piezas de redes sociales a partir de `SkillTech - Dirección de arte enero 2027.xlsx`.

- **`mockup/SkillTech-semana-01-presentacion.html`** — deck para presentar: las artes
  dentro de mockups de LinkedIn, navegable con el teclado. Un solo archivo, se abre
  en cualquier navegador y se puede enviar por correo tal cual.
- **`mockup/SkillTech-semana-01-presentacion.pdf`** — el mismo deck en PDF, 11 páginas.
- **`index.html`** — tablero de revisión: logo, las 8 artes de la semana 1 y la paleta.
- **`ENTREGA-semana-01.md`** — qué se entregó, qué decisiones se tomaron y qué falta.
- `marca/logo/` — logo sin slogan (SVG + PNG), blanco y color.
- `piezas/semana-01/` — artes editables (HTML + CSS).
- `salidas/semana-01/` — artes finales (PNG + el PDF del carrusel).
- `contenido/` — copies de LinkedIn y Facebook, y el artículo del 15 de enero.
- `sistema/` — sistema gráfico: tokens, recursos generativos y los exportadores.
- `sistema/3d/` — shader de raymarching y renderizador de los objetos de vidrio.
- `salidas/3d/` — los objetos 3D ya renderizados (PNG con transparencia).

## Exportar

```bash
node sistema/render.js piezas/semana-01 salidas/semana-01
```

Para volver a renderizar los objetos de vidrio (raymarching en WebGL 2):

```bash
node sistema/3d/render3d.js sistema/3d/trabajos.json
```

Para rearmar el deck de presentación después de cambiar un arte:

```bash
python3 mockup/armar.py        # incrusta fuentes, logos y artes en un solo HTML
node mockup/pdf.js             # y, si hace falta, lo pasa a PDF
```

Requiere Playwright con Chromium y las tipografías Montserrat e IBM Plex Sans
(`sistema/*.ttf`) instaladas en el sistema.
