import zipfile
from xml.sax.saxutils import escape

MANIFEST = """<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
 <manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.text"/>
 <manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>
 <manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/>
 <manifest:file-entry manifest:full-path="meta.xml" manifest:media-type="text/xml"/>
</manifest:manifest>"""

META = """<?xml version="1.0" encoding="UTF-8"?>
<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
 xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0"
 xmlns:dc="http://purl.org/dc/elements/1.1/" office:version="1.2">
 <office:meta>
  <dc:title>AZUR — Documento del sitio web</dc:title>
  <dc:subject>Descripcion completa del sitio AZUR</dc:subject>
  <meta:generator>Bolt</meta:generator>
 </office:meta>
</office:document-meta>"""

STYLES = """<?xml version="1.0" encoding="UTF-8"?>
<office:document-styles xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
 xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0"
 xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0"
 xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" office:version="1.2">
 <office:font-face-decls>
  <style:font-face style:name="Arial" svg:font-family="Arial"/>
 </office:font-face-decls>
 <office:styles>
  <style:default-style style:family="paragraph">
   <style:text-properties style:font-name="Arial" fo:font-size="11pt" fo:color="#1e293b"/>
  </style:default-style>
  <style:style style:name="Standard" style:family="paragraph"/>
  <style:style style:name="Title" style:family="paragraph" style:parent-style-name="Standard">
   <style:paragraph-properties fo:margin-bottom="0.2in"/>
   <style:text-properties fo:font-size="28pt" fo:font-weight="bold" fo:color="#0c4a6e"/>
  </style:style>
  <style:style style:name="Subtitle" style:family="paragraph" style:parent-style-name="Standard">
   <style:paragraph-properties fo:margin-bottom="0.3in"/>
   <style:text-properties fo:font-size="14pt" fo:font-style="italic" fo:color="#475569"/>
  </style:style>
  <style:style style:name="Heading_20_1" style:display-name="Heading 1" style:family="paragraph" style:parent-style-name="Standard">
   <style:paragraph-properties fo:margin-top="0.25in" fo:margin-bottom="0.12in"/>
   <style:text-properties fo:font-size="18pt" fo:font-weight="bold" fo:color="#0369a1"/>
  </style:style>
  <style:style style:name="Heading_20_2" style:display-name="Heading 2" style:family="paragraph" style:parent-style-name="Standard">
   <style:paragraph-properties fo:margin-top="0.18in" fo:margin-bottom="0.08in"/>
   <style:text-properties fo:font-size="14pt" fo:font-weight="bold" fo:color="#075985"/>
  </style:style>
  <style:style style:name="BodyText" style:family="paragraph" style:parent-style-name="Standard">
   <style:paragraph-properties fo:margin-bottom="0.08in" fo:line-height="150%"/>
  </style:style>
  <style:style style:name="Bullet" style:family="paragraph" style:parent-style-name="BodyText"/>
 </office:styles>
</office:document-styles>"""


def p(text, style="BodyText"):
    return f'<text:p text:style-name="{style}">{escape(text)}</text:p>'


def bullet(text):
    return f'<text:p text:style-name="Bullet">• {escape(text)}</text:p>'


def h1(text):
    return p(text, "Heading_20_1")


def h2(text):
    return p(text, "Heading_20_2")


body = []
body.append(p("AZUR — Una experiencia tipográfica inmersiva", "Title"))
body.append(p("Documento de descripción del sitio web", "Subtitle"))

body.append(h1("1. ¿Qué es AZUR?"))
body.append(p("AZUR es un sitio web de una sola página que funciona como experiencia tipográfica inmersiva. En lugar de presentar información clásica, el sitio convierte la tipografía en el protagonista: cada letra respira, se mueve y compone un paisaje visual donde conviven el azul y el blanco. Está escrito íntegramente en español y está concebido como una pieza editorial interactiva más que como una web de contenidos tradicional."))
body.append(p("El sitio combina tres tipografías (Cormorant Garamond como serif editorial, Inter como sans geométrica y Space Mono como monoespaciada técnica), una paleta de azules profundos, grano de textura sutil, animaciones al hacer scroll y micro-interacciones que responden al cursor."))

body.append(h1("2. Secciones del sitio"))
body.append(p("El sitio está formado por siete secciones encadenadas verticalmente:"))
body.append(bullet("Pantalla inicial (Hero): gran composición tipográfica con el titular 'Azur habita el azul', reloj en tiempo real, menú de navegación, partículas de degradado en movimiento y marcas de coordenadas geográficas de Madrid."))
body.append(bullet("Cinta tipográfica (Marquee): banda continua y en movimiento infinito con palabras como 'Inmersivo', 'Tipográfico', 'Sensorial' alternando serif itálica y sans en negrita."))
body.append(bullet("Manifiesto: declaración editorial a gran escala sobre el diseño tipográfico, acompañada de cuatro principios numerados: Respirar, Habitar, Sentir y Perderse."))
body.append(bullet("Tipografía: sección en fondo azul oscuro que presenta las tres familias tipográficas (Cormorant, Inter y Space Mono) con tarjetas interactivas al pasar el cursor, y una demostración de escala tipográfica del 120 al 12 píxeles con la frase 'El azul no es un color, es una profundidad'."))
body.append(bullet("Experiencia: rejilla de cuatro tarjetas — Inmersión, Composición, Ritmo y Profundidad — con una palabra gigante de fondo que se desplaza con el scroll (efecto parallax)."))
body.append(bullet("Cita: bloque editorial centrado con la cita 'El diseño no es cómo se ve, sino cómo se siente al navegarlo', firmada como Manifiesto Azur."))
body.append(bullet("Contacto: cierre del sitio con llamada a la acción '¿Te atreves a navegar?', un formulario para suscribirse con el correo electrónico y el pie de página con enlaces a redes (Instagram, Behance, Are.na) y la firma 'Hecho con azur en Madrid'."))

body.append(h1("3. Diseño visual"))
body.append(p("Paleta de color: el sitio usa una escala propia de azules (del azul muy claro al azul casi negro) junto con blanco roto como fondo principal. Las secciones alternan fondo claro y fondo azul profundo para crear ritmo visual."))
body.append(p("Tipografías: Cormorant Garamond en itálica ligera para los momentos editoriales y emocionales; Inter en peso extrabold para titulares contundentes y mayúsculas; Space Mono para etiquetas, números, menús y detalles técnicos."))
body.append(p("Composición: rejilla flexible de doce columnas, amplio espacio en blanco, línea de progresión de scroll en la parte superior y elementos flotantes que se desplazan siguiendo el movimiento del ratón."))

body.append(h1("4. Interacciones y animaciones"))
body.append(bullet("Cursor magnético que acompaña al ratón por toda la página."))
body.append(bullet("Barra de progreso que indica cuánto del sitio se ha recorrido."))
body.append(bullet("Revelados suaves al hacer scroll: los bloques aparecen desvaneciéndose y subiendo, con retardo escalonado."))
body.append(bullet("Parallax de fondo con manchas de degradado flotantes y la palabra 'experiencia' gigante desplazándose."))
body.append(bullet("Botones magnéticos que se acercan al cursor, tarjetas que se iluminan y escalan al pasar por encima, y animación de brillo en el indicador de scroll."))

body.append(h1("5. Datos técnicos"))
body.append(bullet("Aplicación web construida con React y Vite, con estilos Tailwind CSS e iconos de Lucide."))
body.append(bullet("Estructura: punto de entrada principal que ordena las secciones; un archivo de secciones (pantalla inicial, cinta, manifiesto, tipografía, experiencia, cita y contacto) y otro de interacciones (cursor magnético, barra de progreso y parallax)."))
body.append(bullet("El título de la pestaña es 'AZUR — Una experiencia inmersiva' e incluye etiquetas de descripción y de compartir en redes sociales."))
body.append(bullet("El formulario de contacto actualmente solo confirma el envío en pantalla; no guarda todavía el correo en una base de datos."))
body.append(bullet("El sitio es totalmente responsivo: las maquetas se adaptan a móvil, tableta y escritorio."))

body.append(h1("6. Posibles próximos pasos"))
body.append(bullet("Guardar los correos suscritos en una base de datos para poder hacer envíos reales."))
body.append(bullet("Conectar los enlaces de redes sociales con las direcciones reales."))
body.append(bullet("Añadir una página de agradecimiento o un correo de bienvenida tras la suscripción."))

CONTENT = """<?xml version="1.0" encoding="UTF-8"?>
<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
 xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0"
 xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0"
 xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0"
 office:version="1.2">
 <office:automatic-styles>
  <style:style style:name="pm1" style:family="page-layout">
   <style:page-layout-properties fo:page-width="8.5in" fo:page-height="11in"
    style:print-orientation="portrait" fo:margin-top="0.8in" fo:margin-bottom="0.8in"
    fo:margin-left="0.9in" fo:margin-right="0.9in"/>
  </style:style>
 </office:automatic-styles>
 <office:body>
  <office:text>
""" + "\n".join(body) + """
  </office:text>
 </office:body>
</office:document-content>"""

with zipfile.ZipFile("/home/project/AZUR-documentacion-sitio.odt", "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("mimetype", "application/vnd.oasis.opendocument.text", compress_type=zipfile.ZIP_STORED)
    z.writestr("META-INF/manifest.xml", MANIFEST)
    z.writestr("content.xml", CONTENT)
    z.writestr("styles.xml", STYLES)
    z.writestr("meta.xml", META)

print("OK")
