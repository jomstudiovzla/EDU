# Memorial · José Eduardo Olivar (jocedu)

Photo book y memorial creativo listo para **generadores de sitios estáticos** (Antigravity CLI, Hugo, Eleventy, Astro, Quartz, etc.).

> Perfil de referencia: [instagram.com/jocedu](https://www.instagram.com/jocedu/)  
> Portfolio: [behance.net/jocedu](https://www.behance.net/jocedu)

---

## Estructura

```text
memorial-jocedu/
├── assets/
│   ├── images/          # Fotos, collages, stills, portada
│   ├── videos/          # Reels exportados (ej. Spooktober)
│   └── qr/              # Códigos QR de experiencias AR
├── content/
│   ├── _index.md        # Portada homenaje
│   ├── 01-biografia.md
│   ├── 02-identidad-visual.md
│   ├── 03-proyectos.md
│   ├── 04-realidad-aumentada.md
│   ├── 05-mensajes.md
│   └── media-map.md     # Checklist de producción (draft)
├── config.yaml          # Metadatos del sitio (agnóstico)
├── antigravity.yaml     # Config de ejemplo para Antigravity CLI
├── .eleventy.js         # Opcional: Eleventy
├── package.json         # Opcional: scripts npm
└── README.md
```

---

## Limitación importante (Instagram)

**No se puede** extraer ni incrustar de forma automática y fiable:

- biografía exacta en vivo del perfil  
- historias destacadas  
- comentarios de publicaciones  
- fotos y reels en calidad original  

Todo el material multimedia y las citas textuales de comentarios deben **descargarse o copiarse a mano** (o vía export de datos de Instagram si hay acceso a la cuenta) y colocarse en `assets/` según el inventario de `content/media-map.md`.

Los textos del memorial ya incorporan **hechos públicos** (Behance, LinkedIn, menciones a Spooktober, serie *Atravesar el cuerpo…*, etc.) y dejan huecos marcados para lo que solo el archivo personal puede completar.

---

## Flujo de trabajo recomendado

1. **Revisa** los Markdown en `content/` y completa biografía / mensajes familiares.
2. **Descarga** media desde Instagram / Behance / disco local.
3. **Renombra** según `media-map.md` y suelta los archivos en `assets/`.
4. **Sustituye** las rutas placeholder en cada `.md` (ya están escritas como ejemplos).
5. **Genera** el sitio con tu CLI preferida (abajo).
6. **Publica** en Netlify, Cloudflare Pages, GitHub Pages, o exporta a PDF/photo book.

---

## Cómo generar el sitio

### Opción A — Antigravity CLI

Si usas Antigravity con soporte Markdown + frontmatter:

```bash
cd memorial-jocedu
# Ajusta al comando real de tu instalación:
antigravity build
# o
antigravity dev
```

La config de ejemplo está en `antigravity.yaml`. Si tu CLI usa otro nombre de archivo (`site.yaml`, `ag.config.ts`, etc.), copia los mismos campos.

### Opción B — Eleventy (11ty)

```bash
cd memorial-jocedu
npm install
npm run dev      # servidor local
npm run build    # salida en _site/
```

### Opción C — Hugo

```bash
# Desde un sitio Hugo nuevo, o montando content/
hugo new site ../memorial-hugo --format yaml
# Copia content/ y assets/ al proyecto Hugo y adapta archetypes/layouts
```

Frontmatter compatible con Hugo: `title`, `weight`, `layout`, `draft`, `image`.

### Opción D — Solo Markdown (lectura / PDF)

Abre los archivos en Obsidian, Typora o VS Code, o conviértelos con Pandoc:

```bash
pandoc content/*.md -o memorial-jocedu.pdf --toc
```

---

## Convención de rutas en Markdown

```markdown
![Descripción](/assets/images/nombre.jpg)
<video controls src="/assets/videos/nombre.mp4"></video>
![QR AR](/assets/qr/nombre.png)
```

Algunos SSG prefieren rutas relativas al archivo de contenido; si tu generador no sirve `/assets` desde la raíz, mueve `assets/` a `static/assets/` (Hugo) o configura `passthroughCopy` (Eleventy — ya incluido en `.eleventy.js`).

---

## Secciones editoriales

| Archivo | Función |
| --- | --- |
| `_index.md` | Portada del homenaje |
| `01-biografia.md` | Quién fue y perfiles públicos |
| `02-identidad-visual.md` | Estilo, collage, series |
| `03-proyectos.md` | Spooktober, MACC, Behance, Bloque de colores |
| `04-realidad-aumentada.md` | AR, QR, activación de la obra |
| `05-mensajes.md` | Legado, citas, testimonios |
| `media-map.md` | Inventario de producción (no publicar) |

---

## Fuentes públicas usadas en los textos

- Instagram [@jocedu](https://www.instagram.com/jocedu/) y reel [La rosa de terror / Spooktober](https://www.instagram.com/reel/DB8sRpqucKv/)
- [Behance — Eduardo Olivar](https://www.behance.net/jocedu)
- LinkedIn — Director Creativo, Bloque de colores; Centro Art
- Menciones a la serie *Atravesar el cuerpo con Palabras como Hilos* (Galería Virtual Alexi Rojas / MACC)

Cualquier dato personal sensible debe validarse con la familia antes de publicar el memorial en abierto.

---

## Licencia del scaffold

Estructura y textos de homenaje: uso personal / familiar.  
Obra visual de José Eduardo Olivar: derechos de autor del artista y/o herederos — no redistribuir comercialmente sin autorización.
