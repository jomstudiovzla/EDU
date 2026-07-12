---
title: "Videos · Reproductor"
description: "Archivo en movimiento de la obra de jocedu con reproductor integrado"
page_type: "interactive"
weight: 8
image: "/assets/images/behance-06-CARACAT.png"
draft: false
---

# ✦ Videos · Toda la obra en movimiento

Pulsa **▶** para reproducir. También puedes usar los **controles nativos** del video (barra inferior del clip) si lo prefieres.

<div class="video-player-app" id="video-player-app">
  <div class="vp-main">
    <div class="vp-stage" id="vp-stage">
      <video
        id="vp-video"
        class="vp-video-el"
        controls
        playsinline
        webkit-playsinline
        preload="auto"
        poster="/assets/images/behance-06-CARACAT.png"
      ></video>
      <iframe id="vp-embed" class="vp-embed" hidden title="Video embebido" allowfullscreen allow="autoplay; fullscreen; encrypted-media"></iframe>
      <button type="button" class="vp-bigplay" id="vp-bigplay" aria-label="Reproducir">▶</button>
      <div class="vp-overlay-title" id="vp-title">Cargando lista…</div>
    </div>
    <div class="vp-controls" id="vp-controls">
      <button type="button" class="vp-btn" id="vp-play" aria-label="Play/Pausa">▶</button>
      <button type="button" class="vp-btn" id="vp-prev" aria-label="Anterior">⏮</button>
      <button type="button" class="vp-btn" id="vp-next" aria-label="Siguiente">⏭</button>
      <div class="vp-time"><span id="vp-cur">0:00</span> / <span id="vp-dur">0:00</span></div>
      <input type="range" id="vp-seek" class="vp-seek" min="0" max="1000" value="0" aria-label="Progreso">
      <input type="range" id="vp-vol" class="vp-vol" min="0" max="1" step="0.05" value="1" aria-label="Volumen">
      <button type="button" class="vp-btn" id="vp-mute" aria-label="Mute">🔊</button>
      <button type="button" class="vp-btn" id="vp-fs" aria-label="Pantalla completa">⛶</button>
    </div>
    <p class="vp-status" id="vp-status">Preparando reproductor…</p>
  </div>
  <div class="vp-playlist" id="vp-playlist" aria-label="Lista de videos"></div>
</div>

<div class="interact-bar">
  <button type="button" class="ix-btn" data-action="vp-autoplay-all">▶ Reproducir todos en secuencia</button>
  <button type="button" class="ix-btn ix-secondary" data-action="vp-shuffle">🔀 Aleatorio</button>
</div>

## Cómo usar

1. Elige un clip en la **lista de la derecha** (o abajo en móvil).  
2. Pulsa el botón grande **▶** o los controles del propio video.  
3. **Siguiente / anterior** para recorrer el archivo.  
4. **Reproducir todos** lanza la secuencia completa.

## Origen de los clips

| Tipo | Origen |
| --- | --- |
| MP4 locales | Animación a partir de collages **originales** de Behance de jocedu |
| Spooktober / Artivive | Stills públicos animados |
| Caminarte / Rockanino | Video **original** embebido desde Behance (Adobe) |

<p class="note-archive">Si un clip no arranca, mira el mensaje de estado bajo el reproductor. Puedes añadir reels de Instagram en <code>assets/videos/*.mp4</code> y actualizar <code>assets/videos.json</code>.</p>
