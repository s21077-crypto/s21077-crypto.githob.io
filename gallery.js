(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  // 你只需把 url 換成自己的外部圖片連結即可（禁止建立資料夾時最方便）
  const GALLERY_ITEMS = [
    {
      title: "Ocean Study — Neon Depth",
      caption: "外鏈示例：替換成你的相片/作品 URL",
      url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Industrial Minimal — Lines",
      caption: "外鏈示例：替換成你的相片/作品 URL",
      url: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Prototype — Light & Grid",
      caption: "外鏈示例：替換成你的相片/作品 URL",
      url: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Robotics — Workshop",
      caption: "外鏈示例：替換成你的相片/作品 URL",
      url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Sketch — Interface Flow",
      caption: "外鏈示例：替換成你的相片/作品 URL",
      url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Deep Sea — Quiet Energy",
      caption: "外鏈示例：替換成你的相片/作品 URL",
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    },
  ];

  let lightboxEl = null;
  let activeIndex = 0;

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;

    const wrap = document.createElement("div");
    wrap.className = "lightbox";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = `
      <div class="lightboxPanel" role="document">
        <div class="lightboxTop">
          <div class="lightboxTitle" data-lb-title>Preview</div>
          <button class="btn" type="button" data-lb-close>關閉</button>
        </div>
        <div class="lightboxBody">
          <img alt="" data-lb-img />
        </div>
        <div class="lightboxNav">
          <button class="btn" type="button" data-lb-prev>上一張</button>
          <button class="btn btnPrimary" type="button" data-lb-next>下一張</button>
        </div>
      </div>
    `;

    document.body.append(wrap);
    lightboxEl = wrap;

    wrap.addEventListener("click", (ev) => {
      const t = ev.target;
      if (!(t instanceof HTMLElement)) return;
      if (t === wrap) close();
    });

    wrap.querySelector("[data-lb-close]")?.addEventListener("click", () => close());
    wrap.querySelector("[data-lb-prev]")?.addEventListener("click", () => step(-1));
    wrap.querySelector("[data-lb-next]")?.addEventListener("click", () => step(1));

    window.addEventListener("keydown", (ev) => {
      if (!lightboxEl || lightboxEl.getAttribute("aria-hidden") !== "false") return;
      if (ev.key === "Escape") close();
      if (ev.key === "ArrowLeft") step(-1);
      if (ev.key === "ArrowRight") step(1);
    });

    return wrap;
  }

  function renderLightbox(index) {
    const item = GALLERY_ITEMS[index];
    if (!item) return;
    activeIndex = index;
    const box = ensureLightbox();
    const title = box.querySelector("[data-lb-title]");
    const img = box.querySelector("[data-lb-img]");
    if (title) title.textContent = item.title;
    if (img instanceof HTMLImageElement) {
      img.src = item.url;
      img.alt = item.caption || item.title;
    }
  }

  function open(index) {
    renderLightbox(index);
    const box = ensureLightbox();
    box.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    box.querySelector("[data-lb-close]")?.focus?.();
  }

  function close() {
    if (!lightboxEl) return;
    lightboxEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function step(dir) {
    const n = GALLERY_ITEMS.length;
    if (n <= 0) return;
    const next = (activeIndex + dir + n) % n;
    renderLightbox(next);
  }

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    const cards = GALLERY_ITEMS.map(
      (g, i) => `
        <button class="galleryItemBtn reveal" data-reveal type="button" data-gallery-open="${i}">
          <div class="galleryThumb">
            <img src="${g.url}" alt="${g.caption || g.title}" loading="lazy" />
          </div>
          <div>
            <div class="h3" style="font-size: clamp(16px, 2.2vw, 18px);">${g.title}</div>
            <div class="galleryCaption">${g.caption || ""}</div>
          </div>
        </button>
      `
    ).join("");

    root.innerHTML = `
      <div class="stackLg">
        <div class="stack">
          <div class="eyebrow reveal" data-reveal>Gallery</div>
          <h2 class="h2 reveal" data-reveal>相片／藝術作品展示</h2>
          <div class="lead reveal" data-reveal>
            這裡放你的相片或作品集精選。由於所有檔案必須在根目錄，我採用外部連結方式；你只要替換圖片 URL。
          </div>
        </div>

        <div class="galleryGrid" aria-label="畫廊網格">
          ${cards}
        </div>
      </div>
    `;

    root.querySelectorAll("[data-gallery-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gallery-open"));
        if (!Number.isFinite(idx)) return;
        open(idx);
      });
    });
  }

  SITE.gallery = { mount, GALLERY_ITEMS, open, close };
})();
