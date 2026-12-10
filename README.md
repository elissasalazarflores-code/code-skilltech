# SkillTech · Dirección de arte · Enero 2027

Piezas de redes sociales a partir de `SkillTech - Dirección de arte enero 2027.xlsx`.

- **`index.html`** — tablero de revisión: logo, las 8 artes de la semana 1 y la paleta.
- **`ENTREGA-semana-01.md`** — qué se entregó, qué decisiones se tomaron y qué falta.
- `marca/logo/` — logo sin slogan (SVG + PNG), blanco y color.
- `piezas/semana-01/` — artes editables (HTML + CSS).
- `salidas/semana-01/` — artes finales (PNG + el PDF del carrusel).
- `contenido/` — copies de LinkedIn y Facebook, y el artículo del 15 de enero.
- `sistema/` — sistema gráfico: tokens, recursos generativos y los exportadores.

## Exportar

```bash
node sistema/render.js piezas/semana-01 salidas/semana-01
```

Requiere Playwright con Chromium y las tipografías Montserrat e IBM Plex Sans
(`sistema/*.ttf`) instaladas en el sistema.
