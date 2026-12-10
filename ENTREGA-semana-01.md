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

## 3. Dirección de arte: de rojo plano a escena iluminada

La primera vuelta se apegó literalmente al «rojo plano #CB151D» del lineamiento y quedó
demasiado plana frente a las referencias. Esta versión usa el lenguaje de las referencias:
**fondo oscuro con un foco de luz, objetos con volumen real, vidrio, viñeta y grano.**

El rojo de marca sigue siendo el color de la escena; lo que cambió es que ahora tiene
una fuente de luz y una caída a negro en lugar de un plano uniforme.

### Objetos 3D renderizados, no ilustrados

Los objetos de vidrio se **renderizan por raymarching** con un shader propio
(`sistema/3d/`), no son gradientes simulados: hay refracción con tres índices —de ahí la
dispersión de color en los cantos—, reflexión total interna, absorción Beer-Lambert y
sombra suave.

| Objeto | Qué es | Dónde se usa |
|---|---|---|
| `cristal.png` | Gema tallada: mesa, corona, cintura y pabellón, con facetas repetidas a 8 y 16 caras. Es la **trama facetada del lineamiento llevada a volumen** | Pieza 1 y cierre del carrusel |
| `engrane.png` | Engrane de vidrio, 14 dientes | Portada del carrusel de Lógica |
| `equis.png` | **X de LabXperience** en volumen, con cantos biselados | Portada de artículo |
| `flotantes.png` | Cápsulas y esferas sueltas para profundidad de campo | Fondos desenfocados |

Se regeneran con:

```bash
node sistema/3d/render3d.js sistema/3d/trabajos.json
```

### Capas de la escena

Cada pieza se arma con las mismas capas, en orden: `escena` (foco radial que cae a negro)
· `haz` (el rayo que entra en cuadro) · objeto 3D con su `bloom` · contenido ·
`vineta` (sella los bordes) · `grano` (tile de ruido de 256 px que quita el acabado vectorial).

- **Vidrio esmerilado** (`.vidrio`): `backdrop-filter` con blur, borde claro de 1.5 px y
  luz interior. Es la tarjeta del testimonio y la del diagrama escalera.
- **Titulares con caída de luz** (`.luzt`): degradado de blanco a rosa apagado recortado
  sobre el texto, con sombra proyectada. Es lo que les da peso.
- **El equipo técnico** ya no es mancha negra plana: tiene degradado de cuerpo, halo rojo
  desenfocado del lado de la luz y sombra de contacto en el piso.
- **Tipografía fantasma** (`.fantasma`): el eco monumental en contorno detrás de la escena.

### Qué se conserva del lineamiento

Margen de seguridad de 80 px · ningún texto por debajo de 28 px · logo siempre sin slogan ·
tipografía monumental Montserrat con IBM Plex Sans de apoyo · tarjeta de borde fino con
cruz de mira (sigue disponible como `.mira`) · línea de tiempo en círculos · láminas
numeradas · portada que funciona sola · cierre con claim y logo.

### Qué se apartó del lineamiento

**El «rojo plano» ya no es plano.** Es la decisión central de esta vuelta y es deliberada.
Si el brand guideline tiene que ganar sobre las referencias, se revierte bajando el foco
de la escena a un color sólido: es un cambio de una línea en `sistema/sistema.css`.

---

## 4. Cómo presentarlo

`mockup/SkillTech-semana-01-presentacion.html` es un deck de 11 diapositivas pensado para
mostrarlo en una junta: cada arte aparece dentro de un mockup de LinkedIn —tarjeta de
escritorio para las imágenes sueltas, teléfono para el carrusel— con la ficha de la pieza
y las decisiones de arte al lado.

| | |
|---|---|
| Archivo | Uno solo: fuentes, logos y artes van incrustados. No necesita internet ni carpeta de recursos |
| Peso | 1.1 MB. Se puede enviar por correo |
| Teclado | `←` `→` o espacio para avanzar · `G` índice · `F` pantalla completa · `Esc` cerrar |
| Ratón | Rueda o arrastre para avanzar. Clic en cualquier arte para verla grande |
| Carrusel | Avanza solo mientras esa diapositiva está en pantalla; las miniaturas y las flechas del teléfono lo llevan a mano |
| PDF | `mockup/SkillTech-semana-01-presentacion.pdf`, 11 páginas apaisadas, por si hay que repartirlo |

Las diapositivas son: portada · el cambio de dirección · el logo · los objetos de vidrio ·
los cuatro posts, uno por diapositiva · la semana completa · lo que falta · el cierre con
la semana 2.

Para rearmarlo después de cambiar un arte: `python3 mockup/armar.py`, y `node mockup/pdf.js`
si también hace falta el PDF.

## 5. Lo que falta validar

**Láminas 3 y 4 del carrusel.** La guía pide foto de equipo real recortado en negro.
No tengo acceso al catálogo fotográfico de SkillTech y la guía prohíbe stock, así que
dibujé **ilustración técnica original**: un entrenador de automatización sobre bastidor
rodante (PLC con bornes, HMI, regleta, botonera y paro de emergencia) y un puesto de
simulación con visor de RV. Cuerpo con degradado, línea blanca y halo rojo del lado de
la luz, para que queden dentro de la escena y no encima de ella.

Quedan bien como están, y además dan una lámina consistente con el resto. Si prefieres
foto real, el layout está hecho para sustituirla: el bloque de ilustración se cambia por
la foto y el texto no se mueve.

**X de LabXperience.** Es recurso exclusivo de LabXperience y no venía en los archivos.
La modelé en volumen —dos brazos biselados de vidrio rojo, renderizados con el mismo
shader que los demás objetos. **Hay que validarla contra el asset oficial** antes de
publicar; la silueta es la que habría que respetar.

**Pieza 2, el caso UAEH.** La guía dice que no se diseña hasta tener la cita aprobada, así
que la entrego como **maqueta**: la foto va marcada como pendiente, la cita es
representativa y el crédito dice «Nombre Apellido · Cargo». No publicar así.

---

## 6. Lo que falta antes de publicar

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

## 7. Contenido

- `contenido/semana-01-copies.md` — copies de LinkedIn y Facebook para las 4 publicaciones.
- `contenido/semana-01-articulo-labxperience.md` — el artículo completo (≈740 palabras),
  estructurado en las 5 etapas, listo para LinkedIn el 15 de enero y para el blog en febrero.

---

## 8. Cómo editar y volver a exportar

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
