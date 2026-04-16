(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    root.innerHTML = `
      <div class="heroLayout">
        <div class="stackLg">
          <div class="eyebrow reveal" data-reveal>Form 5 · Developer / Tinkerer</div>
          <h1 class="h1 reveal" data-reveal>
            <span style="color: var(--accent);">Leo.dev</span>
            <span style="color: var(--muted); font-weight: 600;">(The Tinkerer)</span>
          </h1>
          <div class="lead reveal" data-reveal>
            “Decoding complexity. Designing solutions. Engineering the future.”
          </div>

          <div class="heroSub reveal" data-reveal>
            <span class="pill"><span class="pillDot"></span>Ocean Industrial Minimal</span>
            <span class="pill"><span class="pillDot" style="background: var(--accent2)"></span>HTML / CSS / JS</span>
            <span class="pill"><span class="pillDot"></span>IoT · Robotics · Design</span>
          </div>

          <div class="btnRow reveal" data-reveal>
            <a class="btn btnPrimary" href="#projects" data-cta="projects">看作品</a>
            <a class="btn" href="#game" data-cta="game">玩 Snake</a>
            <a class="btn" href="#contact" data-cta="contact">聯絡我</a>
          </div>
        </div>

        <div class="card reveal" data-reveal>
          <div class="cardInner stack">
            <div class="h3">快速概覽</div>
            <div class="kickerLine"></div>
            <div class="statRow">
              <div class="stat">
                <div class="statLabel">年級</div>
                <div class="statValue">中五 (Form 5)</div>
              </div>
              <div class="stat">
                <div class="statLabel">夢想職業</div>
                <div class="statValue">機器人系統架構師 / 全端工程師</div>
              </div>
              <div class="stat">
                <div class="statLabel">最喜愛科目</div>
                <div class="statValue">數學 · 物理 · 電腦科 · 設計與科技</div>
              </div>
            </div>
            <div class="kickerLine"></div>
            <div class="muted">
              我熱衷於解決問題與探索軟硬體邊界，喜歡用簡潔的代碼與直覺的設計，把創意變成可靠的數位體驗。
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-cta]").forEach((a) => {
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        const href = a.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        const id = href.slice(1);
        document.getElementById(id)?.scrollIntoView({
          behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
            ? "auto"
            : "smooth",
        });
      });
    });
  }

  SITE.hero = { mount };
})();
