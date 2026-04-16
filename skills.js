(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  const TECH = ["Python", "JavaScript", "HTML/CSS", "Arduino", "Git", "C++"];
  const TOOLS = ["Figma", "Blender", "Canva", "Excel/Sheets"];

  function chips(items, dotColor) {
    return items
      .map(
        (t) =>
          `<span class="pill"><span class="pillDot" style="background:${dotColor}"></span>${t}</span>`
      )
      .join("");
  }

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    root.innerHTML = `
      <div class="stackLg">
        <div class="stack">
          <div class="eyebrow reveal" data-reveal>Skills</div>
          <h2 class="h2 reveal" data-reveal>我的技能與工具</h2>
          <div class="lead reveal" data-reveal>
            以「可維護」為優先：清晰命名、可擴充結構、可測試的邏輯，並讓 UI 在不同裝置上保持一致體驗。
          </div>
        </div>

        <div class="grid2">
          <article class="card reveal" data-reveal>
            <div class="cardInner stack">
              <div class="h3">技術</div>
              <div class="kickerLine"></div>
              <div class="pillRow">${chips(TECH, "var(--accent)")}</div>
            </div>
          </article>

          <article class="card reveal" data-reveal>
            <div class="cardInner stack">
              <div class="h3">工具</div>
              <div class="kickerLine"></div>
              <div class="pillRow">${chips(TOOLS, "var(--accent2)")}</div>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  SITE.skills = { mount, TECH, TOOLS };
})();
