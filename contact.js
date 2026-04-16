(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  // 你只需把這個 URL 換成你的作品集 PDF 外部連結即可
  const PORTFOLIO_PDF_URL = "https://example.com/Leo.dev-Portfolio.pdf";

  const EMAIL = "hello@leodev.me";

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    root.innerHTML = `
      <div class="stackLg">
        <div class="stack">
          <div class="eyebrow reveal" data-reveal>Contact</div>
          <h2 class="h2 reveal" data-reveal>聯絡</h2>
          <div class="lead reveal" data-reveal>
            想聊聊專題、合作、或只是交流想法？直接寄信給我。
          </div>
        </div>

        <div class="grid2">
          <article class="card reveal" data-reveal>
            <div class="cardInner stack">
              <div class="h3">電郵（展示用途）</div>
              <div class="kickerLine"></div>
              <div style="display:flex; gap: 10px; flex-wrap: wrap; align-items: center;">
                <a class="btn btnPrimary" href="mailto:${EMAIL}">${EMAIL}</a>
                <button class="btn" type="button" data-copy-email>複製電郵</button>
                <span class="muted" data-copy-status aria-live="polite"></span>
              </div>
            </div>
          </article>

          <article class="card reveal" data-reveal>
            <div class="cardInner stack">
              <div class="h3">作品集</div>
              <div class="kickerLine"></div>
              <div class="muted">
                「下載作品集 PDF」按鈕使用外部連結（不在本地檔案系統建立資料夾也能運作）。替換 <code>PORTFOLIO_PDF_URL</code> 即可。
              </div>
              <div class="btnRow">
                <a class="btn btnPrimary" href="${PORTFOLIO_PDF_URL}" target="_blank" rel="noopener noreferrer">
                  下載作品集 PDF
                </a>
                <a class="btn" href="#projects">回到作品</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    `;

    const copyBtn = root.querySelector("[data-copy-email]");
    const status = root.querySelector("[data-copy-status]");
    copyBtn?.addEventListener("click", async () => {
      const ok = await copy(EMAIL);
      if (status) status.textContent = ok ? "已複製" : "無法複製（瀏覽器限制）";
      window.setTimeout(() => {
        if (status) status.textContent = "";
      }, 1400);
    });
  }

  SITE.contact = { mount, EMAIL, PORTFOLIO_PDF_URL };
})();
