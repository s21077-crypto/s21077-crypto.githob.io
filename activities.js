(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  const ACTIVITIES = [
    {
      title: "機器人學會 副主席",
      meta: "技術研發與賽事統籌",
    },
    {
      title: "學校管弦樂團 (小提琴手)",
      meta: "培養耐性與團隊協作的精準度",
    },
    {
      title: "開源社群貢獻者",
      meta: "在 GitHub 參與開源項目的文檔維護與 Bug Fix",
    },
    {
      title: "編程教學志工",
      meta: "為低年級同學提供基礎 Python 課後輔導",
    },
  ];

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    root.innerHTML = `
      <div class="stackLg">
        <div class="stack">
          <div class="eyebrow reveal" data-reveal>Activities</div>
          <h2 class="h2 reveal" data-reveal>興趣小組／課外活動</h2>
          <div class="lead reveal" data-reveal>
            我相信「穩定的輸出」來自長期訓練：在社團與團隊合作中，把工程、溝通與節奏感一起打磨。
          </div>
        </div>

        <div class="grid2">
          ${ACTIVITIES.map(
            (a) => `
              <article class="card reveal" data-reveal>
                <div class="cardInner stack">
                  <div class="h3">${a.title}</div>
                  <div class="muted">${a.meta}</div>
                </div>
              </article>
            `
          ).join("")}
        </div>
      </div>
    `;
  }

  SITE.activities = { mount, ACTIVITIES };
})();
