/**
 * Memorial jocedu — cursor, lightbox, filtros, AR, collage, video player
 */
(function () {
  "use strict";

  /* ---------- Custom cursor ---------- */
  (function initCursor() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const cursor = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    const dot = document.getElementById("cursor-dot");
    if (!cursor || !ring || !dot || coarse) {
      document.body.classList.remove("has-custom-cursor");
      if (cursor) cursor.style.display = "none";
      return;
    }
    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let rx = mx;
    let ry = my;
    const ease = reduceMotion ? 1 : 0.16;
    document.addEventListener(
      "mousemove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        cursor.classList.add("is-visible");
      },
      { passive: true }
    );
    document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
    const hoverSel =
      "a, button, .sticker, .memory-card, .g-item img, .hero.polaroid img, .lb-close, .lb-prev, .lb-next, .chip, .ix-btn, .layer, .vp-btn, .vp-item, video";
    document.addEventListener(
      "mouseover",
      (e) => {
        if (e.target.closest(hoverSel)) cursor.classList.add("is-hover");
      },
      true
    );
    document.addEventListener(
      "mouseout",
      (e) => {
        if (e.target.closest(hoverSel) && !e.relatedTarget?.closest?.(hoverSel)) {
          cursor.classList.remove("is-hover");
        }
      },
      true
    );
    document.addEventListener("mousedown", () => cursor.classList.add("is-down"));
    document.addEventListener("mouseup", () => cursor.classList.remove("is-down"));
    (function tick() {
      dot.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
      rx += (mx - rx) * ease;
      ry += (my - ry) * ease;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      requestAnimationFrame(tick);
    })();
  })();

  /* ---------- Works / toast ---------- */
  let works = [];
  const dataEl = document.getElementById("works-data");
  if (dataEl) {
    try {
      works = JSON.parse(dataEl.textContent);
    } catch (_) {}
  }
  fetch("/assets/catalog.json")
    .then((r) => r.json())
    .then((d) => {
      if (!works.length) works = d.all_works || [];
    })
    .catch(() => {});

  function toast(msg) {
    let el = document.querySelector(".ix-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "ix-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-on"), 2800);
  }

  /* ---------- Filters ---------- */
  document.querySelectorAll("[data-filter-root]").forEach((root) => {
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      root.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-on"));
      btn.classList.add("is-on");
      const f = btn.getAttribute("data-filter");
      let grid = root.nextElementSibling;
      while (grid && !grid.hasAttribute("data-filterable")) {
        grid = grid.nextElementSibling;
      }
      if (!grid) grid = document.querySelector("[data-filterable]");
      if (!grid) return;
      grid.querySelectorAll(".g-item").forEach((item) => {
        const tag = item.getAttribute("data-project") || "";
        item.classList.toggle("is-filtered-out", !(f === "all" || tag === f));
      });
    });
  });

  /* ---------- Interactive actions ---------- */
  const quotes = [
    "My world, my images.",
    "La AR enciende el collage.",
    "Caracas en capas.",
    "Gracias por transformar ideas en experiencia.",
    "Pixel + emoción.",
  ];

  function randomWork() {
    const list =
      works.length > 0
        ? works
        : Array.from(document.querySelectorAll("[data-filterable] .g-item img")).map((img) => ({
            file: (img.getAttribute("src") || "").split("/").pop(),
            project: img.alt,
            tag: img.closest(".g-item")?.getAttribute("data-project") || "",
          }));
    if (!list.length) return;
    const w = list[Math.floor(Math.random() * list.length)];
    const src = `/assets/images/${w.file}`;
    const img = document.getElementById("random-img");
    const title = document.getElementById("random-title");
    const meta = document.getElementById("random-meta");
    if (img) {
      img.src = src;
      img.alt = w.project || "";
    }
    if (title) title.textContent = w.project || "Obra";
    if (meta) meta.textContent = w.tag ? `#${w.tag}` : "";
    toast(`Descubriste: ${w.project || "una pieza"}`);
  }

  function toggleArMode() {
    document.body.classList.toggle("ar-mode");
    const on = document.body.classList.contains("ar-mode");
    document.querySelectorAll('[data-action="toggle-ar-mode"]').forEach((b) => b.classList.toggle("is-active", on));
    toast(on ? "Modo AR simulado activado" : "Modo AR desactivado");
  }

  function shuffleGallery() {
    document.querySelectorAll("[data-filterable]").forEach((grid) => {
      const items = Array.from(grid.children);
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        grid.appendChild(items[j]);
      }
    });
    toast("Muro reordenado");
  }

  /* AR real: obra original + Artivive (no simulación web) */
  const arBase = document.getElementById("ar-base");
  const arCaption = document.getElementById("ar-caption");
  const arCaptionFull = document.getElementById("ar-caption-full");
  let arThumbs = Array.from(document.querySelectorAll("#ar-thumbs [data-ar-src], .ar-thumb[data-ar-src]"));
  let arIndex = 0;
  let arMarkers = [];

  function refreshArThumbs() {
    arThumbs = Array.from(document.querySelectorAll("#ar-thumbs [data-ar-src], .ar-thumb[data-ar-src]"));
  }

  function setArMarker(src, title, thumbBtn, fullCaption) {
    if (!src) return;
    if (arBase) {
      arBase.src = src;
      arBase.alt = title || "Obra original para escanear con Artivive";
    }
    if (arCaption) arCaption.textContent = title || "Obra original · escanea con Artivive";
    if (arCaptionFull) {
      if (fullCaption) {
        arCaptionFull.innerHTML = fullCaption
          .split("\n")
          .filter((l) => l.trim())
          .map((l) => "<p>" + l.replace(/</g, "&lt;") + "</p>")
          .join("");
      } else {
        arCaptionFull.innerHTML = "";
      }
    }
    refreshArThumbs();
    arThumbs.forEach((b) => b.classList.toggle("is-on", b === thumbBtn || b.getAttribute("data-ar-src") === src));
    // scroll marker into view on mobile
    arBase?.scrollIntoView({ behavior: "smooth", block: "center" });
    toast("Marcador listo · abre Artivive y escanea");
  }

  function arNext() {
    refreshArThumbs();
    if (arThumbs.length) {
      arIndex = (arIndex + 1) % arThumbs.length;
      const b = arThumbs[arIndex];
      setArMarker(b.getAttribute("data-ar-src"), b.getAttribute("data-ar-title"), b);
      return;
    }
    if (arMarkers.length) {
      arIndex = (arIndex + 1) % arMarkers.length;
      const m = arMarkers[arIndex];
      setArMarker(m.src, m.title, null, m.caption);
    }
  }

  function arFullscreen() {
    if (!arBase) return;
    if (arBase.requestFullscreen) {
      arBase.requestFullscreen().catch(() => window.open(arBase.src, "_blank", "noopener"));
    } else {
      window.open(arBase.src, "_blank", "noopener");
    }
    toast("Brillo al máximo · escanea con Artivive");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ar-src]");
    if (!btn) return;
    // thumbs or "Usar para escanear AR"
    if (btn.closest("#ar-thumbs") || btn.getAttribute("data-action") === "ar-set-marker" || btn.classList.contains("ar-thumb")) {
      e.preventDefault();
      const src = btn.getAttribute("data-ar-src");
      const title = btn.getAttribute("data-ar-title") || "";
      refreshArThumbs();
      arIndex = Math.max(0, arThumbs.indexOf(btn));
      const full = arMarkers.find((m) => m.src === src)?.caption || "";
      setArMarker(src, title, btn.classList.contains("ar-thumb") ? btn : null, full);
      if (!document.getElementById("ar-lab") && src) {
        location.href = "/07-interactivo/#ar-lab";
      }
    }
  });

  // Cargar catálogo completo de marcadores (IG + portfolio)
  fetch("/assets/ar-markers.json")
    .then((r) => r.json())
    .then((data) => {
      arMarkers = Array.isArray(data) ? data : [];
    })
    .catch(() => {});

  function shuffleLayers() {
    document.querySelectorAll("#collage-board .layer").forEach((layer) => {
      layer.style.setProperty("--x", 5 + Math.random() * 55 + "%");
      layer.style.setProperty("--y", 5 + Math.random() * 50 + "%");
      layer.style.setProperty("--r", -8 + Math.random() * 16 + "deg");
      layer.style.setProperty("--z", String(1 + Math.floor(Math.random() * 5)));
    });
    toast("Capas revueltas");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const a = btn.getAttribute("data-action");
    if (a === "random-work") randomWork();
    if (a === "toggle-ar-mode") toggleArMode();
    if (a === "shuffle-gallery") shuffleGallery();
    if (a === "ar-next") arNext();
    if (a === "ar-fullscreen") arFullscreen();
    if (a === "random-quote") toast(`“${quotes[Math.floor(Math.random() * quotes.length)]}”`);
    if (a === "shuffle-layers") shuffleLayers();
  });

  /* Collage drag */
  (function collageDrag() {
    const board = document.getElementById("collage-board");
    if (!board) return;
    let active = null;
    let ox = 0;
    let oy = 0;
    function down(e) {
      const layer = e.target.closest("[data-layer]");
      if (!layer) return;
      active = layer;
      layer.classList.add("is-drag");
      const lr = layer.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      ox = cx - lr.left;
      oy = cy - lr.top;
      e.preventDefault();
    }
    function move(e) {
      if (!active) return;
      const rect = board.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      let x = ((cx - rect.left - ox) / rect.width) * 100;
      let y = ((cy - rect.top - oy) / rect.height) * 100;
      x = Math.max(-5, Math.min(75, x));
      y = Math.max(-5, Math.min(75, y));
      active.style.setProperty("--x", x + "%");
      active.style.setProperty("--y", y + "%");
    }
    function up() {
      if (active) active.classList.remove("is-drag");
      active = null;
    }
    board.addEventListener("mousedown", down);
    board.addEventListener("touchstart", down, { passive: false });
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("mouseup", up);
    window.addEventListener("touchend", up);
  })();

  /* ---------- Lightbox ---------- */
  (function lightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    const lbImg = lb.querySelector("img");
    const lbCap = lb.querySelector("figcaption");
    const items = [];
    let index = 0;

    function openAt(i) {
      if (!items.length) return;
      index = (i + items.length) % items.length;
      const it = items[index];
      lbImg.src = it.src;
      lbImg.alt = it.alt;
      lbCap.textContent = it.cap;
      lb.hidden = false;
      document.body.style.overflow = "hidden";
    }
    function close() {
      lb.hidden = true;
      lbImg.src = "";
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-lightbox-gallery] img").forEach((img) => {
      if (!img.src || img.closest(".polaroid-fallback")) return;
      const idx = items.length;
      items.push({
        src: img.currentSrc || img.src,
        alt: img.alt || "",
        cap: img.closest("figure")?.querySelector("figcaption")?.textContent || img.alt || "",
      });
      img.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openAt(idx);
      });
    });

    document.querySelectorAll(".hero.polaroid img").forEach((img) => {
      img.addEventListener("click", () => {
        items.unshift({ src: img.currentSrc || img.src, alt: img.alt, cap: img.alt });
        openAt(0);
      });
    });

    lb.querySelector(".lb-close")?.addEventListener("click", close);
    lb.querySelector(".lb-prev")?.addEventListener("click", () => openAt(index - 1));
    lb.querySelector(".lb-next")?.addEventListener("click", () => openAt(index + 1));
    lb.addEventListener("click", (e) => {
      if (e.target === lb) close();
    });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") openAt(index + 1);
      if (e.key === "ArrowLeft") openAt(index - 1);
    });
  })();

  /* ---------- VIDEO PLAYER (robusto) ---------- */
  (function initVideoPlayer() {
    const app = document.getElementById("video-player-app");
    const video = document.getElementById("vp-video");
    if (!app || !video) {
      // Still wire video cards that jump to /08-videos/
      wireVideoCards();
      return;
    }

    const embed = document.getElementById("vp-embed");
    const stage = document.getElementById("vp-stage");
    const playlist = document.getElementById("vp-playlist");
    const titleEl = document.getElementById("vp-title");
    const playBtn = document.getElementById("vp-play");
    const bigPlay = document.getElementById("vp-bigplay");
    const seek = document.getElementById("vp-seek");
    const vol = document.getElementById("vp-vol");
    const cur = document.getElementById("vp-cur");
    const dur = document.getElementById("vp-dur");
    const muteBtn = document.getElementById("vp-mute");
    const statusEl = document.getElementById("vp-status");

    let list = [];
    let index = 0;
    let mode = "video";
    let autoSeq = false;

    function fmt(t) {
      if (!isFinite(t) || t < 0) return "0:00";
      const m = Math.floor(t / 60);
      const s = Math.floor(t % 60);
      return m + ":" + String(s).padStart(2, "0");
    }

    function setStatus(msg) {
      if (statusEl) statusEl.textContent = msg || "";
    }

    function setPlayingUI(on) {
      stage?.classList.toggle("is-playing", !!on);
      if (playBtn) playBtn.textContent = on ? "❚❚" : "▶";
      if (bigPlay) bigPlay.setAttribute("aria-hidden", on ? "true" : "false");
    }

    function clearVideoSources() {
      // Quitar <source> hijos que pelean con video.src
      while (video.firstChild) video.removeChild(video.firstChild);
      video.removeAttribute("src");
      video.load();
    }

    function renderPlaylist() {
      if (!playlist) return;
      playlist.innerHTML = "";
      list.forEach((item, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "vp-item" + (i === index ? " is-active" : "");
        const poster = item.poster || "/assets/images/retrato-jocedu.jpg";
        btn.innerHTML =
          '<img src="' +
          poster +
          '" alt="" loading="lazy">' +
          '<div class="vp-item-meta"><span class="vp-item-title"></span><span class="vp-item-type"></span></div>';
        btn.querySelector(".vp-item-title").textContent = item.title || item.file || "Video";
        btn.querySelector(".vp-item-type").textContent =
          item.type === "embed" ? "Embed Behance" : "MP4 reproducible";
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          load(i, true);
        });
        playlist.appendChild(btn);
      });
    }

    function load(i, shouldPlay) {
      if (!list.length) {
        setStatus("No hay videos en la lista");
        return;
      }
      index = ((i % list.length) + list.length) % list.length;
      const item = list[index];
      if (titleEl) titleEl.textContent = item.title || "Video";
      renderPlaylist();
      setStatus(shouldPlay ? "Cargando…" : "Listo");

      if (item.type === "embed") {
        mode = "embed";
        try {
          video.pause();
        } catch (_) {}
        video.style.display = "none";
        if (embed) {
          embed.hidden = false;
          embed.style.display = "block";
          embed.src = item.src;
        }
        setPlayingUI(true);
        if (cur) cur.textContent = "—";
        if (dur) dur.textContent = "embed";
        setStatus("Video embebido (Behance/Adobe)");
        return;
      }

      mode = "video";
      if (embed) {
        embed.hidden = true;
        embed.style.display = "none";
        embed.removeAttribute("src");
      }
      video.style.display = "block";
      video.hidden = false;

      clearVideoSources();
      if (item.poster) video.poster = item.poster;
      video.src = item.src;
      video.preload = "auto";
      video.load();

      const onReady = () => {
        video.removeEventListener("canplay", onReady);
        video.removeEventListener("loadeddata", onReady);
        if (dur) dur.textContent = fmt(video.duration);
        setStatus("Listo para reproducir");
        if (shouldPlay) {
          doPlay();
        } else {
          setPlayingUI(false);
        }
      };
      video.addEventListener("canplay", onReady);
      video.addEventListener("loadeddata", onReady);

      // Fallback si canplay tarda
      setTimeout(() => {
        if (shouldPlay && video.paused && video.readyState >= 2) doPlay();
      }, 400);
    }

    function doPlay() {
      if (mode === "embed") return;
      const p = video.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          setPlayingUI(true);
          setStatus("Reproduciendo");
        }).catch((err) => {
          // Intento con mute (políticas del navegador)
          video.muted = true;
          if (muteBtn) muteBtn.textContent = "🔇";
          video
            .play()
            .then(() => {
              setPlayingUI(true);
              setStatus("Reproduciendo (sin sonido — pulsa 🔊)");
              toast("Video en mute: pulsa 🔊 para oír");
            })
            .catch((e2) => {
              setPlayingUI(false);
              setStatus("Error al reproducir: " + (e2?.message || err?.message || "desconocido"));
              toast("No se pudo reproducir este video");
              console.error("video.play failed", err, e2);
            });
        });
      }
    }

    function doPause() {
      video.pause();
      setPlayingUI(false);
      setStatus("Pausado");
    }

    function togglePlay(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (mode === "embed") return;
      if (video.paused || video.ended) doPlay();
      else doPause();
    }

    // Controles
    playBtn?.addEventListener("click", togglePlay);
    bigPlay?.addEventListener("click", togglePlay);
    // Un solo toggle en el stage (no en video + bigplay a la vez de forma conflictiva)
    stage?.addEventListener("click", (e) => {
      if (e.target.closest(".vp-controls")) return;
      if (mode === "embed") return;
      // si click en bigplay, togglePlay ya lo maneja el botón; evitar doble
      if (e.target === bigPlay || bigPlay?.contains(e.target)) return;
      togglePlay(e);
    });

    video.addEventListener("play", () => {
      setPlayingUI(true);
      setStatus("Reproduciendo");
    });
    video.addEventListener("pause", () => {
      if (!video.ended) {
        setPlayingUI(false);
        setStatus("Pausado");
      }
    });
    video.addEventListener("ended", () => {
      setPlayingUI(false);
      setStatus("Fin del clip");
      if (autoSeq) load(index + 1, true);
    });
    video.addEventListener("timeupdate", () => {
      if (!video.duration || !seek) return;
      seek.value = String(Math.floor((video.currentTime / video.duration) * 1000));
      if (cur) cur.textContent = fmt(video.currentTime);
    });
    video.addEventListener("loadedmetadata", () => {
      if (dur) dur.textContent = fmt(video.duration);
    });
    video.addEventListener("error", () => {
      const err = video.error;
      const map = {
        1: "abortado",
        2: "error de red",
        3: "error de decodificación",
        4: "formato no soportado o archivo no encontrado",
      };
      const msg = map[err?.code] || "error de video";
      setStatus("Error: " + msg + " — " + (video.currentSrc || video.src || ""));
      setPlayingUI(false);
      console.error("video error", err, video.currentSrc);
    });

    seek?.addEventListener("input", () => {
      if (!video.duration) return;
      video.currentTime = (Number(seek.value) / 1000) * video.duration;
    });
    vol?.addEventListener("input", () => {
      video.volume = Number(vol.value);
      video.muted = video.volume === 0;
      if (muteBtn) muteBtn.textContent = video.muted ? "🔇" : "🔊";
    });
    muteBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      video.muted = !video.muted;
      if (!video.muted && video.volume === 0) video.volume = 1;
      if (vol && !video.muted) vol.value = String(video.volume || 1);
      muteBtn.textContent = video.muted ? "🔇" : "🔊";
    });
    document.getElementById("vp-prev")?.addEventListener("click", (e) => {
      e.stopPropagation();
      load(index - 1, true);
    });
    document.getElementById("vp-next")?.addEventListener("click", (e) => {
      e.stopPropagation();
      load(index + 1, true);
    });
    document.getElementById("vp-fs")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const el = mode === "embed" && embed ? embed : video;
      if (el.requestFullscreen) el.requestFullscreen();
      else if (stage?.requestFullscreen) stage.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    });

    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-action]");
      if (!b) return;
      const a = b.getAttribute("data-action");
      if (a === "vp-autoplay-all") {
        autoSeq = true;
        load(0, true);
        toast("Reproduciendo en secuencia");
      }
      if (a === "vp-shuffle") {
        for (let i = list.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [list[i], list[j]] = [list[j], list[i]];
        }
        load(0, true);
        toast("Lista aleatoria");
      }
    });

    window.joceduPlayVideo = function (src, title, poster, type) {
      let i = list.findIndex((x) => x.src === src);
      if (i < 0) {
        list.push({ src, title, poster, type: type || "video", file: src });
        i = list.length - 1;
      }
      load(i, true);
      app.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    function boot(data) {
      list = Array.isArray(data) ? data : data.videos || [];
      // Solo items con src
      list = list.filter((x) => x && x.src);
      if (!list.length) {
        list = [
          {
            src: "/assets/videos/caracat-reel.mp4",
            poster: "/assets/images/behance-06-CARACAT.png",
            title: "CARACAT",
            file: "caracat-reel.mp4",
          },
        ];
      }
      renderPlaylist();

      // ?play=/assets/videos/xxx.mp4
      const params = new URLSearchParams(location.search);
      const playSrc = params.get("play");
      if (playSrc) {
        let i = list.findIndex((x) => x.src === playSrc || x.file === playSrc);
        if (i < 0) {
          list.unshift({
            src: playSrc.startsWith("/") ? playSrc : "/assets/videos/" + playSrc,
            title: playSrc.split("/").pop(),
            poster: "",
          });
          i = 0;
        }
        load(i, true);
      } else {
        load(0, false);
      }
    }

    fetch("/assets/videos.json")
      .then((r) => {
        if (!r.ok) throw new Error("videos.json " + r.status);
        return r.json();
      })
      .then(boot)
      .catch((err) => {
        console.error(err);
        boot([]);
        setStatus("No se pudo cargar videos.json — usando fallback");
      });

    wireVideoCards();
  })();

  function wireVideoCards() {
    document.querySelectorAll("[data-video-card]").forEach((card) => {
      card.addEventListener("click", (e) => {
        e.preventDefault();
        const src = card.getAttribute("data-src");
        const title = card.getAttribute("data-title") || "Video";
        const poster = card.getAttribute("data-poster") || "";
        const type = card.getAttribute("data-type") || "video";
        if (!src) return;
        if (window.joceduPlayVideo && document.getElementById("video-player-app")) {
          window.joceduPlayVideo(src, title, poster, type);
        } else if (type === "embed") {
          window.open(src, "_blank", "noopener");
        } else {
          location.href = "/08-videos/?play=" + encodeURIComponent(src);
        }
      });
    });
  }
})();
