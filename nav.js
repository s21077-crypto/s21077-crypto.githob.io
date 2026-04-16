(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "html") node.innerHTML = v;
      else if (k.startsWith("on") && typeof v === "function")
        node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, String(v));
    }
    for (const child of children) node.append(child);
    return node;
  }

  const LINKS = [
    { id: "about", label: "關於" },
    { id: "achievements", label: "成就" },
    { id: "projects", label: "作品" },
    { id: "gallery", label: "畫廊" },
    { id: "game", label: "遊戲" },
    { id: "contact", label: "聯絡" },
  ];

  function getTheme() {
    const t = document.documentElement.dataset.theme;
    return t === "light" ? "light" : "dark";
  }

  function setTheme(next) {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("leo_theme", next);
    } catch {
      // ignore
    }
  }

  function toggleTheme() {
    setTheme(getTheme() === "dark" ? "light" : "dark");
    updateThemeLabel();
  }

  function updateThemeLabel() {
    const btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    const t = getTheme();
    btn.setAttribute("aria-pressed", t === "light" ? "true" : "false");
    btn.textContent = t === "dark" ? "切換到淺色" : "切換到深色";
  }

  function closeMobileNav() {
    document.documentElement.dataset.navOpen = "false";
  }

  function openMobileNav() {
    document.documentElement.dataset.navOpen = "true";
  }

  function toggleMobileNav() {
    const open = document.documentElement.dataset.navOpen === "true";
    document.documentElement.dataset.navOpen = open ? "false" : "true";
  }

  function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    const linkEls = LINKS.map((l) =>
      el(
        "a",
        {
          class: "navLink",
          href: `#${l.id}`,
          "data-nav-link": l.id,
          onclick: (ev) => {
            ev.preventDefault();
            scrollToId(l.id);
            closeMobileNav();
          },
        },
        [document.createTextNode(l.label)]
      )
    );

    const desktopLinks = el("nav", { class: "navLinks", "aria-label": "主要導覽" }, linkEls);

    const mobilePanel = el("div", { class: "navOpenPanel" }, [
      el("div", { class: "navOpenPanelInner" }, linkEls.map((a) => a.cloneNode(true))),
    ]);

    mobilePanel.addEventListener("click", (ev) => {
      const t = ev.target;
      if (!(t instanceof HTMLElement)) return;
      const a = t.closest("a[href^='#']");
      if (!a) return;
      ev.preventDefault();
      const id = (a.getAttribute("href") || "").slice(1);
      if (id) scrollToId(id);
      closeMobileNav();
    });

    const brand = el("a", { class: "brand", href: "#hero" }, [
      el("span", { class: "brandName", text: "Leo.dev" }),
      el("span", { class: "brandTag", text: "(The Tinkerer)" }),
    ]);
    brand.addEventListener("click", (ev) => {
      ev.preventDefault();
      scrollToId("hero");
      closeMobileNav();
    });

    const themeBtn = el("button", {
      class: "btn navToggle",
      type: "button",
      "data-theme-toggle": "true",
      "aria-pressed": "false",
      onclick: () => toggleTheme(),
      title: "切換深/淺色",
    });

    const menuBtn = el("button", {
      class: "btn navToggle",
      type: "button",
      "aria-expanded": "false",
      "data-nav-toggle": "true",
      title: "開啟選單",
      onclick: () => {
        toggleMobileNav();
        const open = document.documentElement.dataset.navOpen === "true";
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      },
    });
    menuBtn.textContent = "選單";

    const right = el("div", { class: "navActions" }, [desktopLinks, themeBtn, menuBtn]);
    const bar = el("div", { class: "navBar" }, [brand, right]);

    root.innerHTML = "";
    root.append(bar, mobilePanel);

    updateThemeLabel();

    if (!document.documentElement.dataset.navOpen) {
      document.documentElement.dataset.navOpen = "false";
    }

    window.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape") return;
      if (document.documentElement.dataset.navOpen === "true") {
        closeMobileNav();
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  SITE.nav = { mount, setTheme, getTheme, updateThemeLabel };
})();
