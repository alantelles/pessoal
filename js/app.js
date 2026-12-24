(() => {
  const state = {
    activeTag: "Todos"
  };

  function padIndex(num) {
    return String(num).padStart(2, "0");
  }

  function escapeHtml(text) {
    return String(text ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function resolveProjectImage(project, filename) {
    if (!filename) return "";
    const value = String(filename).trim();
    if (!value) return "";
    if (/^(https?:)?\/\//i.test(value) || value.startsWith("data:") || value.startsWith("/") || value.includes("/")) {
      return value;
    }
    return `images/${project.id}/${value}`;
  }

  function createMediaMarkup(project, index) {
    const resolvedImage = resolveProjectImage(project, project.image);
    if (resolvedImage) {
      return `<img src="${escapeHtml(resolvedImage)}" alt="Prévia do site ${escapeHtml(project.title)}" loading="lazy" />`;
    }
    return `
      <div class="card-placeholder" aria-hidden="true">
        <span class="card-placeholder-num">${padIndex(index + 1)}</span>
        <span class="card-placeholder-label">${escapeHtml(project.year || "PROJETO")}</span>
      </div>
    `;
  }

  function renderProfile() {
    document.title = `${SITE_PROFILE.name} — Portfólio Pessoal`;
    document.getElementById("site-brand").textContent = SITE_PROFILE.brand;
    document.getElementById("hero-eyebrow").textContent = SITE_PROFILE.eyebrow;
    document.getElementById("hero-title").textContent = SITE_PROFILE.headline;
    document.getElementById("hero-bio-text").textContent = SITE_PROFILE.bio;
    document.getElementById("footer-name").textContent = SITE_PROFILE.name;
    document.getElementById("footer-note").textContent = SITE_PROFILE.footerNote;

    const heroLinks = document.getElementById("hero-links");
    const footerLinks = document.getElementById("footer-links");

    const validLinks = (SITE_PROFILE.links || []).filter((l) => l.label && l.url);

    heroLinks.innerHTML = validLinks
      .map(
        (link) =>
          `<a class="inline-link" href="${escapeHtml(link.url)}" ${
            link.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'
          }>${escapeHtml(link.label)}</a>`
      )
      .join("");

    footerLinks.innerHTML = validLinks
      .map(
        (link) =>
          `<a href="${escapeHtml(link.url)}" ${
            link.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'
          }>${escapeHtml(link.label.replace(" ↗", ""))}</a>`
      )
      .join("");
  }

  function getAllTags() {
    const tagSet = new Set();
    PROJECTS.forEach((p) => {
      (p.tags || []).forEach((tag) => {
        if (tag) tagSet.add(tag);
      });
    });
    return ["Todos", ...Array.from(tagSet)];
  }

  function renderFilters() {
    const filterBar = document.getElementById("filter-bar");
    const tags = getAllTags();

    if (tags.length <= 2) {
      filterBar.innerHTML = "";
      return;
    }

    filterBar.innerHTML = tags
      .map(
        (tag) => `
          <button
            type="button"
            class="filter-btn ${state.activeTag === tag ? "is-active" : ""}"
            data-tag="${escapeHtml(tag)}"
          >${escapeHtml(tag)}</button>
        `
      )
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTag = btn.dataset.tag;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const countBadge = document.getElementById("projects-count");

    const filtered =
      state.activeTag === "Todos"
        ? PROJECTS
        : PROJECTS.filter((p) => (p.tags || []).includes(state.activeTag));

    countBadge.textContent = padIndex(filtered.length);

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">Nenhum site encontrado com a tag "${escapeHtml(state.activeTag)}".</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((project) => {
        const originalIndex = PROJECTS.indexOf(project);
        return `
          <button type="button" class="project-card" data-project-index="${originalIndex}">
            <div class="card-media">
              ${createMediaMarkup(project, originalIndex)}
            </div>
            <div class="card-body">
              <div>
                <div class="card-top">
                  <h3 class="card-title">${escapeHtml(project.title)}</h3>
                  <span class="card-year">${escapeHtml(project.year)}</span>
                </div>
                <p class="card-tagline">${escapeHtml(project.tagline)}</p>
              </div>

              <div class="card-footer">
                <div class="tag-list">
                  ${(project.tags || [])
                    .slice(0, 3)
                    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
                    .join("")}
                </div>
                <span class="card-arrow" aria-hidden="true">↗</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.projectIndex);
        openModal(PROJECTS[idx], idx);
      });
    });
  }

  /* Modal & Galeria */
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalMedia = document.getElementById("modal-media");
  const mediaExpandBtn = document.getElementById("media-expand-btn");
  const galleryBar = document.getElementById("modal-gallery-bar");
  const galleryCaption = document.getElementById("gallery-caption");
  const galleryControls = document.getElementById("gallery-controls");
  const galleryCounter = document.getElementById("gallery-counter");
  const galleryPrev = document.getElementById("gallery-prev");
  const galleryNext = document.getElementById("gallery-next");
  const galleryDots = document.getElementById("gallery-dots");

  function getYouTubeEmbedUrl(url) {
    if (!url) return "";
    const value = String(url).trim();
    const patterns = [
      /(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/i
    ];
    for (const pattern of patterns) {
      const match = value.match(pattern);
      if (match && match[1]) {
        return `https://www.youtube.com/embed/${match[1]}?rel=0`;
      }
    }
    return "";
  }

  function getMediaType(item) {
    if (!item || !item.src) return "image";
    if (item.type === "video" || item.type === "image") return item.type;
    if (getYouTubeEmbedUrl(item.src)) return "youtube";
    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(item.src)) return "video";
    return "image";
  }

  function buildSlideMediaMarkup(slide, contextLabel) {
    const type = getMediaType(slide);
    const altText = escapeHtml(slide.caption || contextLabel);

    if (type === "youtube") {
      const embedUrl = getYouTubeEmbedUrl(slide.src);
      return `<iframe src="${escapeHtml(embedUrl)}" title="${altText}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    }

    if (type === "video") {
      const posterAttr = slide.poster ? ` poster="${escapeHtml(slide.poster)}"` : "";
      return `<video src="${escapeHtml(slide.src)}"${posterAttr} controls playsinline preload="metadata"></video>`;
    }

    return `<img src="${escapeHtml(slide.src)}" alt="${altText}" />`;
  }

  function pauseModalMedia() {
    modalMedia.querySelectorAll("video").forEach((video) => {
      video.pause();
    });
  }

  function clearLightboxMedia() {
    lightboxMedia.querySelectorAll("video").forEach((video) => {
      video.pause();
    });
    lightboxMedia.innerHTML = "";
  }

  /* Lightbox */
  const lightbox = document.getElementById("image-lightbox");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxMedia = document.getElementById("lightbox-media");
  const lightboxCaptionBar = document.getElementById("lightbox-caption-bar");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let lastFocused = null;
  let activeGallery = [];
  let activeGalleryIndex = 0;

  function updateExpandableState(canExpand, clickToExpand = canExpand) {
    mediaExpandBtn.hidden = !canExpand;
    modalMedia.classList.toggle("is-expandable", clickToExpand);
  }

  function renderLightboxSlide() {
    if (!activeGallery.length) return;

    const slide = activeGallery[activeGalleryIndex];
    const hasCaption = Boolean(slide.caption && slide.caption.trim());
    const hasMultiple = activeGallery.length > 1;

    lightboxMedia.innerHTML = buildSlideMediaMarkup(slide, `Mídia ampliada ${activeGalleryIndex + 1}`);
    lightboxCaption.textContent = hasCaption ? slide.caption : "";
    lightboxCounter.textContent = hasMultiple
      ? `${activeGalleryIndex + 1} / ${activeGallery.length}`
      : "";
    lightboxCounter.hidden = !hasMultiple;
    lightboxCaptionBar.hidden = !hasCaption && !hasMultiple;
    lightboxPrev.hidden = !hasMultiple;
    lightboxNext.hidden = !hasMultiple;
  }

  function openLightbox() {
    if (!activeGallery.length) return;
    pauseModalMedia();
    renderLightboxSlide();
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function closeLightbox() {
    clearLightboxMedia();
    lightbox.hidden = true;
    mediaExpandBtn.focus();
  }

  function renderGallerySlide() {
    if (!activeGallery.length) return;

    const slide = activeGallery[activeGalleryIndex];
    const type = getMediaType(slide);

    modalMedia.innerHTML = buildSlideMediaMarkup(slide, `Mídia ${activeGalleryIndex + 1}`);
    // Para imagens, clicar direto na foto também amplia; para vídeos, o clique controla o player.
    updateExpandableState(true, type === "image");

    const hasCaption = Boolean(slide.caption && slide.caption.trim());
    const hasMultiple = activeGallery.length > 1;

    galleryCaption.textContent = hasCaption ? slide.caption : "";
    galleryCounter.textContent = `${activeGalleryIndex + 1} / ${activeGallery.length}`;
    galleryControls.hidden = !hasMultiple;
    galleryBar.hidden = !hasCaption && !hasMultiple;

    if (hasMultiple) {
      galleryDots.hidden = false;
      galleryDots.innerHTML = activeGallery
        .map(
          (_, idx) => `
            <button
              type="button"
              class="gallery-dot ${idx === activeGalleryIndex ? "is-active" : ""}"
              data-slide="${idx}"
              aria-label="Ir para imagem ${idx + 1}"
            ></button>
          `
        )
        .join("");

      galleryDots.querySelectorAll(".gallery-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          activeGalleryIndex = Number(dot.dataset.slide);
          renderGallerySlide();
          if (!lightbox.hidden) renderLightboxSlide();
        });
      });
    } else {
      galleryDots.hidden = true;
      galleryDots.innerHTML = "";
    }

    if (!lightbox.hidden) {
      renderLightboxSlide();
    }
  }

  function stepGallery(delta) {
    if (activeGallery.length <= 1) return;
    activeGalleryIndex = (activeGalleryIndex + delta + activeGallery.length) % activeGallery.length;
    renderGallerySlide();
  }

  function openModal(project, index) {
    lastFocused = document.activeElement;

    const rawGallery = Array.isArray(project.gallery)
      ? project.gallery
          .filter((item) => item && item.src)
          .map((item) => ({
            ...item,
            src: resolveProjectImage(project, item.src),
            poster: item.poster ? resolveProjectImage(project, item.poster) : ""
          }))
      : [];

    if (rawGallery.length > 0) {
      activeGallery = rawGallery;
      activeGalleryIndex = 0;
      renderGallerySlide();
    } else if (project.image) {
      activeGallery = [
        {
          src: resolveProjectImage(project, project.image),
          caption: project.tagline || project.title || ""
        }
      ];
      activeGalleryIndex = 0;
      renderGallerySlide();
    } else {
      activeGallery = [];
      activeGalleryIndex = 0;
      modalMedia.innerHTML = createMediaMarkup(project, index);
      updateExpandableState(false);
      galleryBar.hidden = true;
      galleryDots.hidden = true;
      galleryDots.innerHTML = "";
    }

    document.getElementById("modal-num").textContent = padIndex(index + 1);
    document.getElementById("modal-year").textContent = project.year || "";
    document.getElementById("modal-status").textContent = project.status || "";
    document.getElementById("modal-title").textContent = project.title || "";
    document.getElementById("modal-description").textContent =
      project.description || project.tagline || "";

    const details = [];
    if (project.role) {
      details.push({ label: "Papel", value: project.role });
    }
    if (project.status) {
      details.push({ label: "Status", value: project.status });
    }

    document.getElementById("modal-details").innerHTML = details
      .map(
        (d) => `
          <div>
            <div class="detail-item-label">${escapeHtml(d.label)}</div>
            <div class="detail-item-value">${escapeHtml(d.value)}</div>
          </div>
        `
      )
      .join("");

    document.getElementById("modal-tags").innerHTML = (project.tags || [])
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join("");

    const actions = [];
    if (project.url) {
      actions.push(
        `<a class="btn-primary" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">Visitar site ↗</a>`
      );
    }
    if (project.repo) {
      actions.push(
        `<a class="btn-secondary" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer">Ver código</a>`
      );
    }
    document.getElementById("modal-actions").innerHTML = actions.join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    pauseModalMedia();
    clearLightboxMedia();
    lightbox.hidden = true;
    modalMedia.innerHTML = "";
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  galleryPrev.addEventListener("click", () => stepGallery(-1));
  galleryNext.addEventListener("click", () => stepGallery(1));
  mediaExpandBtn.addEventListener("click", openLightbox);
  modalMedia.addEventListener("click", () => {
    if (!activeGallery.length) return;
    if (getMediaType(activeGallery[activeGalleryIndex]) === "image") {
      openLightbox();
    }
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => stepGallery(-1));
  lightboxNext.addEventListener("click", () => stepGallery(1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepGallery(-1);
      if (event.key === "ArrowRight") stepGallery(1);
      return;
    }
    if (modal.hidden) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") stepGallery(-1);
    if (event.key === "ArrowRight") stepGallery(1);
  });

  renderProfile();
  renderFilters();
  renderProjects();
})();
