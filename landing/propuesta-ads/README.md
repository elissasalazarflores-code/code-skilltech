# Propuesta de landing · Google Ads, ola 1

Vistazo para la sesión del 17 de diciembre de 2026. **No es la versión final.**

Landing de la **campaña de equipo en stock** (antes de la web nueva). Línea gráfica A,
«Precisión técnica». Portada → catálogo de stock por área → LabXperience → respaldo →
formulario y datos de contacto.

- `index.html`: la landing, en un solo archivo (HTML, CSS y JS).
- `recursos/`: logo sin slogan, objetos 3D (engrane y X), grano y tipografías.

El botón amarillo **«Ver notas de medición»** muestra, para la revisión, por qué está cada
bloque, los campos ocultos que viajan a Odoo y el evento de conversión que se manda a
Tag Manager al enviar el formulario. En esta propuesta el formulario no envía nada.

## Qué falta antes de publicarla

| Pendiente | Quién |
|---|---|
| Precios: si se publican o solo se cotizan; 27 de 92 productos sin precio de stock | SkillTech |
| Qué significa «seminuevo» (exhibición, demo, garantía) | SkillTech |
| Marcas reales para el bloque de marcas | Comercial |
| Número de WhatsApp para la campaña | SkillTech |
| Caso UAEH con testimonio y logos autorizados, o quitar la tarjeta | SkillTech |
| Claim final («forma» o «transforma») | Sesión del 17 de diciembre |
| Liga real del aviso de privacidad | SkillTech |
| Conectar el envío del formulario a Odoo (o a correo mientras tanto) | Equipo de Odoo |
| Contenedor de Google Tag Manager y conversiones en Google Ads | Elissa |
| Quitar la barra de propuesta, las notas y el `noindex` | Elissa |

## Equipo en stock

La sección «Equipo disponible en stock» sale del archivo «Campaña de promoción 2026 · Stock
JPLS»: 51 soluciones, en el orden de prioridad del archivo, agrupadas por área. Solo se
publican nombre, marca, estado y piezas: **ni precios ni comentarios internos**, porque este
repositorio es público. Los códigos FH_I, FH_J y FH_K del archivo se tomaron como FM_I, FM_J
y FM_K (estaciones y mesas ELABO), que en la hoja de nombres aparecen sin productos.

## Para subirla

Se sube tal cual la carpeta `propuesta-ads/` a la carpeta del subdominio en cPanel
(Administrador de archivos → Cargar → Extraer). No necesita base de datos ni instalación.

## Campos del formulario

Los mismos del formulario de Odoo (`skilltech.odoo.com/contacto`): nombre, correo, móvil,
institución, cargo, estado, ciudad, mensaje y consentimiento. Se agregan, según el mapa de
sitio: qué solicita, tipo de institución y categoría (ya marcada). Ocultos: origen de
contacto («Landing Google Ads»), página, UTM y `gclid`, que se guardan durante la visita.
