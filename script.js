/**
 * THE QUIET ATLAS — Editorial Platform Engine
 * Lightweight interactions: navigation, video facades, collection filters,
 * interactive Leaflet atlas, promo reel, latest uploads, and community form.
 */

const YOUTUBE_CHANNEL = "https://www.youtube.com/@theQuiet_Atlas";
const SUBSCRIBE_URL = `${YOUTUBE_CHANNEL}?sub_confirmation=1`;

const JOURNEYS = [
  {
    id: "_m3B7nm6fZk",
    slug: "/films/gorlitz-zgorzelec-border-walk/",
    title: "Can You Just Walk Across The German–Polish Border?",
    place: "Görlitz – Zgorzelec",
    region: "Germany / Poland Border",
    collection: "borderlands",
    lat: 51.153,
    lon: 14.988,
    description: "Crossing the Old Town Footbridge over the Lusatian Neisse river connecting twin cities divided in 1945."
  },
  {
    id: "AAV2V21bz-g",
    slug: "/films/swinoujscie-baltic-border-beach-walk/",
    title: "I Walked Across The German Border Along The Beach",
    place: "Świnoujście",
    region: "Baltic Coast · Poland / Germany",
    collection: "borderlands",
    lat: 53.910,
    lon: 14.247,
    description: "Following the sandy shores of Usedom Island across the open Schengen border between Poland and Germany."
  },
  {
    id: "P5XYaqQoxdw",
    slug: "/films/lodz-industrial-heritage-walk/",
    title: "I Investigated Poland’s “Ugliest” City, Łódź",
    place: "Łódź",
    region: "Central Poland",
    collection: "cities",
    lat: 51.759,
    lon: 19.456,
    description: "Exploring Poland's 19th-century textile capital: red-brick factories, Manufaktura, and ornate Piotrkowska Street."
  },
  {
    id: "cr4Oxhz67iQ",
    slug: "/films/opole-market-square-walk/",
    title: "Discover Opole, Poland: Market Square & First Impressions",
    place: "Opole",
    region: "Silesia · Southern Poland",
    collection: "cities",
    lat: 50.675,
    lon: 17.921,
    description: "Strolling the pastel Renaissance market square, the tranquil Młynówka Canal, and Silesian heritage."
  },
  {
    id: "Gzc_Trn2ODE",
    slug: "/films/warsaw-royal-route-walk/",
    title: "Walking Along Warsaw’s Royal Route",
    place: "Warsaw",
    region: "Capital Region · Central Poland",
    collection: "routes",
    lat: 52.229,
    lon: 21.012,
    description: "A contemplative stroll from Royal Castle Square along Krakowskie Przedmieście and Nowy Świat."
  },
  {
    id: "Bq4qx--alHY",
    slug: "/films/szczecin-stettin-maritime-walk/",
    title: "From Stettin to Szczecin: Poland’s Hidden Maritime City",
    place: "Szczecin",
    region: "West Pomerania · North-west Poland",
    collection: "routes",
    lat: 53.428,
    lon: 14.552,
    description: "Parisian-style roundabouts, Pomeranian Dukes' Castle, and the historic port along the lower Oder river."
  }
];

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const videoUrl = id => `https://www.youtube.com/watch?v=${id}`;
const pad2 = n => String(n).padStart(2, "0");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function createEmbedIframe(videoId, title) {
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
  iframe.title = title || "The Quiet Atlas Film";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  return iframe;
}

// ---------------------------------------------------------------------------
// 1. Header & Mobile Navigation
// ---------------------------------------------------------------------------
function setupNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");

  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", isOpen);
  });

  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 820) close(); });
}

// ---------------------------------------------------------------------------
// 2. Lightweight Click-to-Play Video Facades (Homepage + Film Pages)
// ---------------------------------------------------------------------------
function setupVideoFacades() {
  document.querySelectorAll(".video-facade[data-video-id]").forEach(facade => {
    facade.addEventListener("click", () => {
      const videoId = facade.dataset.videoId;
      if (!videoId) return;
      if (window.location.protocol === "file:") {
        window.open(videoUrl(videoId), "_blank", "noopener,noreferrer");
        return;
      }
      document.getElementById("promo-video")?.pause();
      const iframe = createEmbedIframe(videoId, facade.dataset.videoTitle || "The Quiet Atlas");
      facade.replaceChildren(iframe);
    });
  });
}

// ---------------------------------------------------------------------------
// 3. Video Lightbox Modal (Quick Preview from Cards & Map)
// ---------------------------------------------------------------------------
function openVideoModal(journey) {
  const modal = document.getElementById("video-modal");
  const stage = document.getElementById("video-modal-stage");
  const kicker = document.getElementById("modal-kicker");
  const title = document.getElementById("modal-title");
  const desc = document.getElementById("modal-desc");
  const storyLink = document.getElementById("modal-story-link");
  const ytLink = document.getElementById("modal-yt-link");

  if (!modal || !stage || !journey) return;

  if (window.location.protocol === "file:") {
    window.open(videoUrl(journey.id), "_blank", "noopener,noreferrer");
    return;
  }

  document.getElementById("promo-video")?.pause();
  if (kicker) kicker.textContent = `${journey.place} · ${journey.region}`;
  if (title) title.textContent = journey.title;
  if (desc) desc.textContent = journey.description;
  if (storyLink) storyLink.href = journey.slug;
  if (ytLink) ytLink.href = videoUrl(journey.id);

  stage.replaceChildren(createEmbedIframe(journey.id, journey.title));
  modal.hidden = false;
  document.body.classList.add("menu-open");
}

function closeVideoModal() {
  const modal = document.getElementById("video-modal");
  const stage = document.getElementById("video-modal-stage");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("menu-open");
  stage?.replaceChildren();
}

function setupVideoModal() {
  document.getElementById("video-modal-close")?.addEventListener("click", closeVideoModal);
  document.getElementById("video-modal-backdrop")?.addEventListener("click", closeVideoModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeVideoModal(); });

  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-modal-video]");
    if (!trigger) return;
    const journey = JOURNEYS.find(j => j.id === trigger.dataset.modalVideo);
    if (journey) openVideoModal(journey);
  });
}

// ---------------------------------------------------------------------------
// 4. Curated Collection Filters (Static HTML Cards)
// ---------------------------------------------------------------------------
function setupCollectionFilters() {
  const buttons = document.querySelectorAll(".filter-bar .filter-btn");
  const cards = document.querySelectorAll(".stories-grid .story-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      cards.forEach(card => {
        const match = filter === "all" || card.dataset.collection === filter;
        card.hidden = !match;
      });
    });
  });
}

// ---------------------------------------------------------------------------
// 5. Interactive Atlas Map (Key-free OpenStreetMap + Editorial Styling)
// ---------------------------------------------------------------------------
function setupMap() {
  const list = document.getElementById("destination-list");
  const mapElement = document.getElementById("journey-map");
  if (!mapElement) return;

  if (list) {
    list.innerHTML = JOURNEYS.map((j, idx) => `
      <button class="destination-item" type="button" data-id="${j.id}">
        <span class="destination-number">${pad2(idx + 1)}</span>
        <div class="destination-info">
          <span class="destination-name">${escapeHtml(j.place)}</span>
          <span class="destination-region">${escapeHtml(j.region)}</span>
        </div>
        <span aria-hidden="true">→</span>
      </button>
    `).join("");
  }

  if (typeof L === "undefined") {
    mapElement.innerHTML = '<div style="padding:32px;color:#52585e;">Interactive map requires an internet connection.</div>';
    return;
  }

  const map = L.map(mapElement, { scrollWheelZoom: false, zoomControl: true }).setView([52.05, 18.2], 6);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);

  const markers = new Map();

  JOURNEYS.forEach(journey => {
    const icon = L.divIcon({
      className: "",
      html: '<div class="custom-map-pin"><span class="pin-pulse"></span><span class="pin-core"></span></div>',
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -10]
    });

    const marker = L.marker([journey.lat, journey.lon], { icon, title: journey.place }).addTo(map);
    marker.bindPopup(`
      <div style="min-width:190px;">
        <h4 class="popup-title">${escapeHtml(journey.place)}</h4>
        <div class="popup-video-title">${escapeHtml(journey.title)}</div>
        <div class="popup-links">
          <a class="popup-link" href="${journey.slug}">Read Story →</a>
          <button class="popup-link" type="button" data-modal-video="${journey.id}">Watch Film</button>
        </div>
      </div>
    `);
    markers.set(journey.id, marker);
  });

  const listItems = list?.querySelectorAll(".destination-item");
  listItems?.forEach(btn => {
    btn.addEventListener("click", () => {
      const marker = markers.get(btn.dataset.id);
      if (!marker) return;
      listItems.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      map.flyTo(marker.getLatLng(), 10, { duration: prefersReducedMotion() ? 0 : 0.9 });
      marker.openPopup();
    });
  });

  setTimeout(() => map.invalidateSize(), 250);
}

// ---------------------------------------------------------------------------
// 6. 9:16 Promotional Reel
// ---------------------------------------------------------------------------
function setupPromoReel() {
  const video = document.getElementById("promo-video");
  const playBtn = document.getElementById("reel-play-toggle");
  const muteBtn = document.getElementById("reel-mute-toggle");
  const fill = document.getElementById("reel-progress-fill");
  const track = document.getElementById("reel-progress-track");
  const box = document.querySelector(".reel-video-box");
  const iconSound = document.getElementById("icon-sound");
  if (!video) return;

  const soundOn = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>';
  const soundOff = '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>';

  const syncMute = () => {
    if (iconSound) iconSound.innerHTML = video.muted ? soundOff : soundOn;
    muteBtn?.setAttribute("aria-label", video.muted ? "Unmute video" : "Mute video");
  };

  video.muted = true;
  syncMute();

  const toggle = () => (video.paused ? video.play().catch(() => {}) : video.pause());
  playBtn?.addEventListener("click", toggle);
  video.addEventListener("click", toggle);
  video.addEventListener("play", () => box?.classList.add("is-playing"));
  video.addEventListener("pause", () => box?.classList.remove("is-playing"));
  muteBtn?.addEventListener("click", () => { video.muted = !video.muted; syncMute(); });

  video.addEventListener("timeupdate", () => {
    if (video.duration && fill) fill.style.width = `${(video.currentTime / video.duration) * 100}%`;
  });

  track?.addEventListener("click", e => {
    const rect = track.getBoundingClientRect();
    if (video.duration) video.currentTime = ((e.clientX - rect.left) / rect.width) * video.duration;
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => { if (!e.isIntersecting && !video.paused) video.pause(); });
    }, { threshold: 0.15 }).observe(video);
  }
}

// ---------------------------------------------------------------------------
// 7. Latest YouTube Uploads (Live RSS + Graceful Fallback)
// ---------------------------------------------------------------------------
function setupLatestUploads() {
  const CHANNEL_ID = "UCw_YDvJ1Em89PRyywEhOykQ";
  const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
  const PROXY_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}&count=12`;

  const videosGrid = document.getElementById("latest-videos-grid");
  const shortsGrid = document.getElementById("latest-shorts-grid");
  const tabButtons = document.querySelectorAll(".latest-tab");
  const panels = document.querySelectorAll(".latest-panel");
  if (!videosGrid || !shortsGrid) return;

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const target = btn.dataset.tab;
      panels.forEach(p => { p.hidden = p.id !== `latest-${target}-panel`; });
    });
  });

  const isShort = item => /\/shorts\//i.test(item.link) || /#shorts?\b/i.test(item.title);

  const buildCard = (item, portrait) => {
    const vid = (item.link.match(/(?:v=|\/shorts\/|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/) || [])[1] || "";
    const thumb = vid ? `https://img.youtube.com/vi/${vid}/hqdefault.jpg` : (item.thumbnail || "");
    const title = escapeHtml(item.title || "Walking Film");
    const cls = portrait ? "latest-thumb latest-thumb--short" : "latest-thumb latest-thumb--video";
    return `
      <a class="latest-card" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">
        <div class="${cls}">
          <img src="${thumb}" alt="${title}" loading="lazy">
        </div>
        <div>
          <p class="latest-info-title">${title}</p>
          <div class="latest-info-meta"><span>Watch on YouTube ↗</span></div>
        </div>
      </a>`;
  };

  fetch(PROXY_URL)
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(data => {
      if (data.status !== "ok" || !Array.isArray(data.items) || !data.items.length) throw new Error();
      const videos = data.items.filter(i => !isShort(i)).slice(0, 6);
      const shorts = data.items.filter(i => isShort(i)).slice(0, 4);

      videosGrid.innerHTML = videos.length
        ? videos.map(i => buildCard(i, false)).join("")
        : `<div class="latest-error">Browse all walking films on <a class="editorial-link" href="${YOUTUBE_CHANNEL}/videos" target="_blank" rel="noopener noreferrer">YouTube</a>.</div>`;

      shortsGrid.innerHTML = shorts.length
        ? shorts.map(i => buildCard(i, true)).join("")
        : `<div class="latest-error">Browse all Shorts on <a class="editorial-link" href="${YOUTUBE_CHANNEL}/shorts" target="_blank" rel="noopener noreferrer">YouTube</a>.</div>`;
    })
    .catch(() => {
      const msg = `<div class="latest-error">Latest uploads are available directly on <a class="editorial-link" href="${YOUTUBE_CHANNEL}/videos" target="_blank" rel="noopener noreferrer">The Quiet Atlas YouTube Channel</a>.</div>`;
      videosGrid.innerHTML = msg;
      shortsGrid.innerHTML = msg;
    });
}

// ---------------------------------------------------------------------------
// 8. Share Your City Form & Footer Copy Link & Reveal
// ---------------------------------------------------------------------------
function setupSuggestForm() {
  const form = document.getElementById("suggest-form");
  const cityInput = document.getElementById("suggest-city");
  const storyInput = document.getElementById("suggest-story");
  const nameInput = document.getElementById("suggest-name");
  const guideCheckbox = document.getElementById("suggest-guide");
  const contactInput = document.getElementById("suggest-contact");
  const submitBtn = document.getElementById("suggest-submit-btn");
  const feedback = document.getElementById("suggest-feedback");
  if (!form || !cityInput || !storyInput || !feedback) return;

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const city = cityInput.value.trim();
    const story = storyInput.value.trim();
    const name = nameInput?.value.trim() || "Anonymous Traveler";
    const wantsToGuide = guideCheckbox?.checked ? "YES — Wants to guide in person" : "Suggestion only";
    const contact = contactInput?.value.trim() || "(None provided)";

    if (!city || !story) {
      feedback.className = "form-feedback error";
      feedback.textContent = "Please provide both a destination and what makes it special.";
      return;
    }

    if (submitBtn) submitBtn.disabled = true;

    try {
      const existing = JSON.parse(localStorage.getItem("tqa_suggestions") || "[]");
      existing.push({ city, story, name, wantsToGuide, contact, date: new Date().toISOString() });
      localStorage.setItem("tqa_suggestions", JSON.stringify(existing));
    } catch (_) {}

    let sent = false;
    try {
      const res = await fetch("https://formsubmit.co/ajax/thequiet.atlas26@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          Destination: city,
          Highlights_and_Story: story,
          Guide_in_Person: wantsToGuide,
          Suggested_By: name,
          Contact_Info: contact,
          _subject: `[The Quiet Atlas] Destination Suggestion: ${city} (from ${name})`
        })
      });
      if (res.ok) sent = true;
    } catch (_) {}

    feedback.className = "form-feedback success";
    if (sent) {
      feedback.textContent = `Dziękuję! Your suggestion for ${city} has been received.`;
    } else {
      const subject = encodeURIComponent(`[The Quiet Atlas] Walk Suggestion: ${city}`);
      const body = encodeURIComponent(`Destination: ${city}\n\nHighlights:\n${story}\n\nGuide in person: ${wantsToGuide}\nContact: ${contact}\n\nFrom: ${name}`);
      feedback.innerHTML = `Suggestion saved. <a class="editorial-link" href="mailto:thequiet.atlas26@gmail.com?subject=${subject}&body=${body}">Send via email ↗</a>`;
    }

    form.reset();
    if (submitBtn) submitBtn.disabled = false;
  });
}

function setupCopyLink() {
  const btn = document.getElementById("copy-channel-link");
  const txt = document.getElementById("copy-btn-text");
  if (!btn) return;
  btn.addEventListener("click", () => {
    if (!navigator.clipboard) {
      window.prompt("Copy channel URL:", SUBSCRIBE_URL);
      return;
    }
    navigator.clipboard.writeText(SUBSCRIBE_URL).then(() => {
      if (txt) txt.textContent = "Copied ✓";
      setTimeout(() => { if (txt) txt.textContent = "Copy Channel Link"; }, 2500);
    }).catch(() => window.prompt("Copy channel URL:", SUBSCRIBE_URL));
  });
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  if ("IntersectionObserver" in window && !prefersReducedMotion()) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(el => obs.observe(el));
  } else {
    items.forEach(el => el.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupVideoFacades();
  setupVideoModal();
  setupCollectionFilters();
  setupMap();
  setupPromoReel();
  setupLatestUploads();
  setupSuggestForm();
  setupCopyLink();
  setupReveal();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
