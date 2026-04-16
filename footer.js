(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    const year = new Date().getFullYear();

    root.innerHTML = `
      <div class="footerRow">
        <div>© ${year} Leo.dev (The Tinkerer)</div>
        <div>Built with static HTML/CSS/JS · Ocean Theme</div>
      </div>
    `;
  }

  SITE.footer = { mount };
})();
