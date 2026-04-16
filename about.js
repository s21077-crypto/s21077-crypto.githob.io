(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    root.innerHTML = `
      <div class="stackLg">
        <div class="stack">
          <div class="eyebrow reveal" data-reveal>About</div>
          <h2 class="h2 reveal" data-reveal>關於我</h2>
          <div class="lead reveal" data-reveal>
            我是一位熱衷於解決問題的開發者與科技愛好者。我喜歡探索軟硬體之間的邊界，致力於透過簡潔的代碼與直覺的設計，將創意轉化為實用的數位體驗。
          </div>
        </div>

        <div class="grid2">
          <div class="card reveal" data-reveal>
            <div class="cardInner stack">
              <div class="h3">資料卡</div>
              <div class="kickerLine"></div>
              <div class="pillRow">
                <span class="pill"><span class="pillDot"></span>顯示名稱：Leo.dev (The Tinkerer)</span>
                <span class="pill"><span class="pillDot" style="background: var(--accent2)"></span>年級：中五 (Form 5)</span>
                <span class="pill"><span class="pillDot"></span>夢想：機器人系統架構師 / 全端工程師</span>
              </div>
              <div class="muted">
                個人標語：<span style="color: var(--text)">“Decoding complexity. Designing solutions. Engineering the future.”</span>
              </div>
            </div>
          </div>

          <div class="card reveal" data-reveal>
            <div class="cardInner stack">
              <div class="h3">語言</div>
              <div class="kickerLine"></div>
              <div class="pillRow">
                <span class="pill"><span class="pillDot"></span>繁體中文</span>
                <span class="pill"><span class="pillDot" style="background: var(--accent2)"></span>English</span>
              </div>
              <div class="muted">溝通偏好：清晰、結構化、可驗證。</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  SITE.about = { mount };
})();
