---
title: "Mapa de medios"
description: "Inventario de archivos multimedia a volcar desde Instagram y archivo local"
page_type: "page"
weight: 90
draft: true
---

# Mapa de medios (checklist de producción)

Usa esta página como **lista de trabajo**, no como página pública del memorial (`draft: true`).

## Instagram de origen

- Perfil: [https://www.instagram.com/jocedu/](https://www.instagram.com/jocedu/)
- Método: descarga **manual** (guardar imagen / copiar enlace / exportar reel) o export de datos de Instagram si la familia tiene acceso a la cuenta.

> No es posible extraer de forma fiable biografía exacta en vivo, highlights, comentarios ni media embebida solo desde scrapers genéricos. Todo el material sensible y de alta calidad debe entrar por este inventario.

## Portada y biografía

| ID | Archivo destino | Origen sugerido | Estado |
| --- | --- | --- | --- |
| P01 | `assets/images/portada-principal.jpg` | Post icónico o collage de portada | ⬜ |
| P02 | `assets/images/retrato-jocedu.jpg` | Foto de perfil / retrato | ⬜ |

## Identidad visual / galería

| ID | Archivo destino | Serie o tema | Estado |
| --- | --- | --- | --- |
| G01 | `assets/images/collage-01.jpg` | | ⬜ |
| G02 | `assets/images/collage-02.jpg` | | ⬜ |
| G03 | `assets/images/serie-hilos-01.jpg` | Atravesar el cuerpo… | ⬜ |
| G04 | `assets/images/serie-hilos-02.jpg` | Atravesar el cuerpo… | ⬜ |
| G05 | `assets/images/identidad-moodboard.jpg` | Moodboard | ⬜ |

## Proyectos

| ID | Archivo destino | Proyecto | Estado |
| --- | --- | --- | --- |
| V01 | `assets/videos/spooktober-2024-rosa-de-terror.mp4` | La rosa de terror | ⬜ |
| I01 | `assets/images/rosa-de-terror-still.jpg` | Still Spooktober | ⬜ |
| I02 | `assets/images/behance-01.jpg` | Captura Behance | ⬜ |

## Realidad aumentada / QR

| ID | Archivo destino | Experiencia | URL AR | Estado |
| --- | --- | --- | --- | --- |
| Q01 | `assets/qr/rosa-de-terror.png` | Spooktober 2024 | | ⬜ |

## Mensajes

| ID | Contenido | Fuente | Estado |
| --- | --- | --- | --- |
| M01 | Comentarios de posts clave | Instagram | ⬜ |
| M02 | Mensajes de colaboradores | DM / email / carta | ⬜ |
| M03 | Entrevista audio mayo 2021 | Archivo de audio | ⬜ |

## Cómo nombrar archivos

```text
[tipo]-[proyecto-o-serie]-[nn].[ext]

Ejemplos:
  collage-hilos-03.jpg
  video-spooktober-2024.mp4
  qr-rosa-de-terror.png
  still-rosa-de-terror.jpg
```

Evita espacios y tildes en nombres de archivo para máxima compatibilidad con CLI y SSG.
