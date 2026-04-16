(() => {
  function $(sel, root = document) {
    return root.querySelector(sel);
  }

  function mountAll() {
    const SITE = window.LeoSite || {};
    SITE.nav?.mount?.("#navMount");
    SITE.hero?.mount?.("#heroMount");
    SITE.about?.mount?.("#aboutMount");
    SITE.achievements?.mount?.("#achievementsMount");
    SITE.projects?.mount?.("#projectsMount");
    SITE.activities?.mount?.("#activitiesMount");
    SITE.skills?.mount?.("#skillsMount");
    SITE.gallery?.mount?.("#galleryMount");
    SITE.game?.mount?.("#gameMount");
    SITE.contact?.mount?.("#contactMount");
    SITE.footer?.mount?.("#footerMount");
  }

  function setupThemeSync() {
    // nav.js already sets localStorage + dataset; this keeps label updated if theme changes elsewhere.
    const SITE = window.LeoSite || {};
    const obs = new MutationObserver(() => {
      SITE.nav?.updateThemeLabel?.();
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  }

  function setupScrollReveal() {
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) {
      document.querySelectorAll("[data-reveal]").forEach((n) => {
        n.classList.add("is-visible");
      });
      return;
    }

    document.querySelectorAll("[data-reveal]").forEach((n) => {
      n.classList.add("reveal");
    });

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach((n) => {
        n.classList.add("is-visible");
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    document.querySelectorAll("[data-reveal]").forEach((n) => io.observe(n));
  }

  function setupSectionA11y() {
    // Ensure sections have labels for screen readers
    const map = [
      ["hero", "首頁"],
      ["about", "關於我"],
      ["achievements", "我的成就"],
      ["projects", "我的作品"],
      ["activities", "課外活動"],
      ["skills", "技能與工具"],
      ["gallery", "畫廊"],
      ["game", "Snake 遊戲"],
      ["contact", "聯絡"],
    ];
    for (const [id, label] of map) {
      const sec = document.getElementById(id);
      if (!sec) continue;
      if (!sec.getAttribute("aria-label")) sec.setAttribute("aria-label", label);
    }
  }

  function setupHashNavigation() {
    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const onHash = () => {
      const id = location.hash.replace("#", "");
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };
    window.addEventListener("hashchange", onHash);
    // If user opened with hash already
    if (location.hash) setTimeout(onHash, 0);
  }

  function init() {
    mountAll();
    setupThemeSync();
    setupSectionA11y();
    setupScrollReveal();
    setupHashNavigation();

    // Close mobile nav when resizing up
    const mql = window.matchMedia?.("(min-width: 920px)");
    mql?.addEventListener?.("change", (e) => {
      if (e.matches) {
        document.documentElement.dataset.navOpen = "false";
        $("[data-nav-toggle]")?.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
