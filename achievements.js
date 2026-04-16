(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  const ITEMS = [
    {
      title: "全港中學生科學比賽 (創新組) 冠軍",
      meta: "研發基於 IoT 的校園節能監測系統",
    },
    {
      title: "亞太區青少年機器人挑戰賽 一等獎",
      meta: "負責自主導航演算法開發",
    },
    {
      title: "地區編程馬拉松 (Hackathon) 最具創意獎",
      meta: "24 小時內開發社區互助平台",
    },
    {
      title: "學校機器人學會 副主席",
      meta: "領導團隊策劃並舉辦基礎編程工作坊",
    },
    {
      title: "Google 基礎數位行銷認證",
      meta: "展示跨領域的技術邏輯理解",
    },
  ];

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    const list = ITEMS.map(
      (it) => `
        <li class="listItem reveal" data-reveal>
          <div class="listTitle">${it.title}</div>
          <div class="listMeta">${it.meta}</div>
        </li>
      `
    ).join("");

    root.innerHTML = `
      <div class="stackLg">
        <div class="stack">
          <div class="eyebrow reveal" data-reveal>Achievements</div>
          <h2 class="h2 reveal" data-reveal>我的成就</h2>
          <div class="lead reveal" data-reveal>
            我把競賽當作「系統驗證」：在限制時間內把想法落地，並讓它能被測試、可被理解、可被複製。
          </div>
        </div>
        <ul class="list" aria-label="成就列表">
          ${list}
        </ul>
      </div>
    `;
  }

  SITE.achievements = { mount };
})();
