(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  const PROJECTS = [
    {
      title: "SmartAqua 監測系統",
      desc: "結合 Arduino 與 Web 介面的即時水質監測平台。",
      tags: ["Arduino", "Web UI", "Sensors"],
      span: "bentoSpan7",
      link: "#",
    },
    {
      title: "NeoWeather App",
      desc: "使用 OpenWeather API 製作的極簡風動態氣象查詢工具。",
      tags: ["JavaScript", "API", "UX"],
      span: "bentoSpan5",
      link: "#",
    },
    {
      title: "虛擬畫布工具",
      desc: "基於 HTML5 Canvas 的像素藝術創作器，支援層級操作。",
      tags: ["Canvas", "Pixels", "Layers"],
      span: "bentoSpan6",
      link: "#",
    },
    {
      title: "自動化排課演算法",
      desc: "以 Python 邏輯優化興趣小組的資源分配效率。",
      tags: ["Python", "Optimisation", "Scheduling"],
      span: "bentoSpan6",
      link: "#",
    },
  ];

  function card(p) {
    const tagHtml = p.tags
      .map((t) => `<span class="pill"><span class="pillDot"></span>${t}</span>`)
      .join("");
    return `
      <article class="card bentoItem ${p.span} reveal" data-reveal>
        <div class="cardInner stack">
          <div class="stack" style="gap: 8px;">
            <h3 class="h3">${p.title}</h3>
            <div class="muted">${p.desc}</div>
          </div>
          <div class="pillRow">${tagHtml}</div>
          <div class="btnRow">
            <a class="btn btnPrimary" href="${p.link}" target="_blank" rel="noopener noreferrer">查看細節</a>
            <a class="btn" href="#contact">合作 / 詢問</a>
          </div>
        </div>
      </article>
    `;
  }

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    root.innerHTML = `
      <div class="stackLg">
        <div class="stack">
          <div class="eyebrow reveal" data-reveal>Projects</div>
          <h2 class="h2 reveal" data-reveal>我的專題作品</h2>
          <div class="lead reveal" data-reveal>
            我偏好可驗證的工程成果：清晰的資料流、可維護的結構、以及在有限資源下仍然可靠的體驗。
          </div>
        </div>

        <div class="bento" aria-label="作品 Bento Grid">
          ${PROJECTS.map(card).join("")}
        </div>
      </div>
    `;
  }

  SITE.projects = { mount, PROJECTS };
})();
