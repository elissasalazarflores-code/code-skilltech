# Entrega · SkillTech · Semana 1 de enero 2027

Abrir **`index.html`** para revisar todo junto (logo, las 8 artes y la paleta).

---

## 1. Logo sin slogan

Quité el slogan *«Inventa Transforma Emprende»* de los dos archivos, trazo por trazo:
34 subtrazos en cada versión. No se rasterizó nada ni se tapó con una caja — el vector
quedó limpio.

Además **reequilibré el lockup**: sin el slogan, el wordmark quedaba alto respecto al
símbolo, así que lo bajé ~105 unidades para centrarlo ópticamente contra la esfera.
El símbolo, el wordmark y el ® no se tocaron en forma ni color.

| Archivo | Uso |
|---|---|
| `marca/logo/skilltech-sin-slogan-blanco.svg` + PNG 1200 / 2400 px | Versión blanca, sobre rojo o negro |
| `marca/logo/skilltech-sin-slogan-color.svg` + PNG 1200 / 2400 px | Versión a color, solo sobre fondo oscuro |
| `marca/logo/_original-con-slogan-*.svg` | Los originales recibidos, como referencia |
| `marca/logo/_comparacion-sin-slogan.png` | Comparación visual: versión nueva contra el original |

> **Sigue pendiente la versión para fondo claro** que pide la guía para la Versión B.
> La versión a color tiene las letras «Skill» en blanco, así que sobre blanco desaparecen.
> Las piezas de Versión B de la semana 2 (Showroom, Energía Limpia) la van a necesitar.

---

## 2. Las 8 artes

| # | Fecha | Pieza | Archivo | Medida |
|---|---|---|---|---|
| 1 | 11 ene | Presentación | `01-presentacion.png` | 1080 × 1350 |
| 2 | 13 ene | Caso UAEH | `02-caso-uaeh.png` | 1080 × 1350 |
| 3 | 14 ene | Lógica, láminas 1–5 | `03-logica-1..5.png` + `03-dia-mundial-de-la-logica-carrusel.pdf` | 1080 × 1350 |
| A1 | 15 ene | Portada de artículo | `A1-articulo-labxperience.png` | 1200 × 644 |

Todo en `salidas/semana-01/`. El PDF de 5 páginas es el que se sube a LinkedIn; los PNG
sueltos sirven para Facebook.

**Lineamientos verificados en las ocho:** margen de seguridad de 80 px, ningún texto por
debajo de 28 px, logo siempre sin slogan, láminas numeradas, portada del carrusel que
funciona sola, cierre con claim y logo.

---

## 3. Decisiones de dirección de arte

**La trama facetada se generó, no se dibujó a mano.** Es una malla triangular con los
vértices desplazados y luz calculada por faceta, en rojos tono sobre tono. Se disuelve en
el rojo plano sin costura. Está en `sistema/recursos.js` con semilla fija: la misma semilla
da siempre la misma trama, así que las piezas son reproducibles.

**La tarjeta con cruz de mira** quedó como borde de 2 px con cruces de registro que montan
las cuatro esquinas. Sin relleno, para que no compita con el rojo.

**Profundidad sin romper el rojo plano.** Las referencias que compartiste tienen mucho
brillo y volumen; la guía pide rojo plano. El equilibrio fue dejar el fondo plano y poner
todo el relieve en la trama facetada más una viñeta muy suave. Si quieres ir más cerca de
las referencias, el parámetro `fuerza` de la trama lo sube sin tocar nada más.

**Jerarquía de los textos de las láminas.** Los textos de la pestaña *Láminas* van
completos y palabra por palabra; solo los partí en dos niveles tipográficos (gancho en
Montserrat, apoyo en IBM Plex) para que se lean en celular.

---

## 4. Lo que me aparté de la guía, y por qué

**Láminas 3 y 4 del carrusel.** La guía pide foto de equipo real recortado en negro.
No tengo acceso al catálogo fotográfico de SkillTech y la guía prohíbe stock, así que
dibujé **ilustración técnica original**: un entrenador de automatización sobre bastidor
rodante (PLC con bornes, HMI, regleta, botonera y paro de emergencia) y un puesto de
simulación con visor de RV. Masas en negro y línea blanca, coherente con el diagrama de
la lámina 2.

Quedan bien como están, y además dan una lámina consistente con el resto. Si prefieres
foto real, el layout está hecho para sustituirla: el bloque de ilustración se cambia por
la foto y el texto no se mueve.

**X de LabXperience.** Es recurso exclusivo de LabXperience y no venía en los archivos.
La construí geométrica, con cortes rectos y un brazo en rojo profundo para que se lea el
cruce. **Hay que validarla contra el asset oficial** antes de publicar.

**Pieza 2, el caso UAEH.** La guía dice que no se diseña hasta tener la cita aprobada, así
que la entrego como **maqueta**: la foto va marcada como pendiente, la cita es
representativa y el crédito dice «Nombre Apellido · Cargo». No publicar así.

---

## 5. Lo que falta antes de publicar

| Pieza | Qué falta | De quién depende |
|---|---|---|
| 2 · Caso UAEH | Cita aprobada por la persona que la dice | Cuenta / UAEH |
| 2 · Caso UAEH | Foto del laboratorio (o cuadro del video del caso) | SkillTech |
| 2 · Caso UAEH | Nombre y cargo reales | Cuenta / UAEH |
| A1 · Artículo | Validar la X de LabXperience contra el asset oficial | Marca |
| 3 · Láminas 3 y 4 | Decidir: ilustración (como está) o foto de catálogo propio | Dirección de arte |
| Versión B | Logo para fondo claro | Marca |

El nombre de la UAEH va en tipografía, sin su logo, como pide la guía. Tampoco se usó el
sello de la casa certificadora.

---

## 6. Contenido

- `contenido/semana-01-copies.md` — copies de LinkedIn y Facebook para las 4 publicaciones.
- `contenido/semana-01-articulo-labxperience.md` — el artículo completo (≈740 palabras),
  estructurado en las 5 etapas, listo para LinkedIn el 15 de enero y para el blog en febrero.

---

## 7. Cómo editar y volver a exportar

Las artes son HTML + CSS, no imágenes planas: se edita el texto y se vuelve a exportar.

```bash
node sistema/render.js piezas/semana-01 salidas/semana-01
```

```bash
node sistema/pdf.js salidas/semana-01 03-logica salidas/semana-01/03-dia-mundial-de-la-logica-carrusel.pdf
```

Para exportar una sola pieza, se agrega un filtro: `node sistema/render.js piezas/semana-01 salidas/semana-01 02-`

El sistema vive en `sistema/sistema.css` (tokens, tipografía, tarjeta con cruz de mira,
línea de tiempo en círculos) y `sistema/recursos.js` (trama facetada, ilustración técnica,
X de LabXperience). La línea de tiempo en círculos ya está construida porque la piden los
carruseles de LabXperience y Educación de la semana 2 y 3.
