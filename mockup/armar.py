#!/usr/bin/env python3
"""Arma el deck de presentación: un solo HTML con las fuentes, los logos y los
artes incrustados, para poder abrirlo o enviarlo sin carpeta de recursos.

    python3 mockup/armar.py

Entra:  mockup/plantilla.html · salidas/semana-01/*.png · salidas/3d/*.png
        marca/logo/*.svg · sistema/grano.png
Sale:   mockup/SkillTech-semana-01-presentacion.html
"""
import base64, io, os, re, sys
from PIL import Image
from fontTools.ttLib import TTFont
from fontTools.subset import main as subset

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TMP  = os.path.join(RAIZ, 'mockup', '.tmp')
os.makedirs(TMP, exist_ok=True)

# caracteres que usa el deck (español + signos)
GLIFOS = ('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '
          '.,;:·—–-_()[]{}«»""\'\'¿?¡!/\\|+=%&@#*°áéíóúÁÉÍÓÚàèìòùäëïöüÄËÏÖÜñÑçÇ'
          '→←↑↓×÷©®™$€…§‹›')

PIEZAS = ['01-presentacion', '02-caso-uaeh', '03-logica-1', '03-logica-2',
          '03-logica-3', '03-logica-4', '03-logica-5', 'A1-articulo-labxperience']
OBJETOS = ['cristal', 'engrane', 'equis', 'flotantes']


def b64(ruta):
    with open(ruta, 'rb') as f:
        return base64.b64encode(f.read()).decode()


def fuente(nombre, archivo):
    """Recorta la fuente variable a los glifos del deck y la pasa a woff2."""
    sal = os.path.join(TMP, nombre + '.woff2')
    subset([archivo, '--text=' + GLIFOS, '--layout-features=kern,liga,calt,tnum,case',
            '--flavor=woff2', '--no-hinting', '--desubroutinize',
            '--output-file=' + sal])
    return b64(sal)


def webp(origen, calidad=93, lado=None):
    im = Image.open(origen)
    if lado:
        w, h = im.size
        e = lado / max(w, h)
        im = im.resize((round(w * e), round(h * e)), Image.LANCZOS)
    if im.mode == 'P':
        im = im.convert('RGBA')
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=calidad, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()


def simbolo(ident, ruta):
    """Convierte un SVG del logo en <symbol>, para usarlo con <use> sin repetirlo."""
    svg = open(ruta, encoding='utf-8').read()
    vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
    cuerpo = svg[svg.index('>', svg.index('<svg')) + 1: svg.rindex('</svg>')]
    cuerpo = re.sub(r'<\?xml.*?\?>', '', cuerpo, flags=re.S).strip()
    return '<symbol id="%s" viewBox="%s">%s</symbol>' % (ident, vb, cuerpo)


def main():
    p = lambda *x: os.path.join(RAIZ, *x)
    html = open(p('mockup', 'plantilla.html'), encoding='utf-8').read()

    html = html.replace('{{FONT_MON}}',
                        fuente('mon', '/usr/share/fonts/truetype/brand/montserrat.ttf'))
    html = html.replace('{{FONT_PLEX}}',
                        fuente('plex', '/usr/share/fonts/truetype/brand/ibmplexsans.ttf'))
    html = html.replace('{{GRANO}}', b64(p('sistema', 'grano.png')))

    html = html.replace('{{SIMBOLOS}}', '\n'.join([
        simbolo('lg',  p('marca', 'logo', 'skilltech-sin-slogan-blanco.svg')),
        simbolo('lgc', p('marca', 'logo', 'skilltech-sin-slogan-color.svg')),
        simbolo('lgo', p('marca', 'logo', '_original-con-slogan-blanco.svg')),
    ]))

    artes = {}
    for n in PIEZAS:
        artes[n] = webp(p('salidas', 'semana-01', n + '.png'))
    for n in OBJETOS:
        artes[n] = webp(p('salidas', '3d', n + '.png'), calidad=88, lado=620)

    # cada arte entra una sola vez, en un diccionario que el guion reparte
    dic = '{\n' + ',\n'.join('"%s":"%s"' % (k, v) for k, v in artes.items()) + '\n}'
    html = html.replace('{{ARTES}}', dic)

    usados = set(re.findall(r'data-img="([^"]+)"', html))
    huerfanos = usados - set(artes)
    if huerfanos:
        sys.exit('data-img sin arte: ' + ', '.join(sorted(huerfanos)))

    faltan = re.findall(r'\{\{[^}]+\}\}', html)
    if faltan:
        sys.exit('faltan marcadores por sustituir: ' + ', '.join(sorted(set(faltan))))

    sal = p('mockup', 'SkillTech-semana-01-presentacion.html')
    open(sal, 'w', encoding='utf-8').write(html)
    print('%s · %.2f MB' % (os.path.relpath(sal, RAIZ), os.path.getsize(sal) / 1048576))


if __name__ == '__main__':
    main()
