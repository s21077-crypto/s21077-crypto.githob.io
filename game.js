(() => {
  const SITE = (window.LeoSite = window.LeoSite || {});

  const MSG_WIN = "Perfect Logic! System Optimised.";
  const MSG_LOSE = "Iteration Failed. Re-compiling...";

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function mount(target) {
    const root =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!root) return;

    root.innerHTML = `
      <div class="stackLg">
        <div class="stack">
          <div class="eyebrow reveal" data-reveal>Game</div>
          <h2 class="h2 reveal" data-reveal>深海跑酷（Ocean Runner）</h2>
          <div class="lead reveal" data-reveal>
            空格 / 上方向鍵跳躍；手機可用虛擬「跳躍」按鈕。躲開障礙物累積分數，達到目標分數即勝利。
          </div>
        </div>

        <div class="gameShell">
          <div class="gameHeader">
            <div class="gameHud" aria-label="遊戲資訊">
              <span>分數：<strong data-score>0</strong></span>
              <span>最高：<strong data-best>0</strong></span>
              <span>目標：<strong data-target>30</strong></span>
              <span data-status class="muted"></span>
            </div>
            <div class="btnRow">
              <button class="btn btnPrimary" type="button" data-start>開始 / 重新開始</button>
              <button class="btn" type="button" data-pause>暫停</button>
            </div>
          </div>

          <div class="gameCanvasWrap">
            <canvas id="snakeCanvas" width="640" height="360" aria-label="Ocean Runner Canvas"></canvas>
          </div>

          <div class="touchPad" aria-label="虛擬觸控按鈕">
            <div class="touchRow">
              <button class="touchBtn" type="button" data-action="jump" aria-label="跳躍">跳躍</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector("#snakeCanvas");
    if (!(canvas instanceof HTMLCanvasElement)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const scoreEl = root.querySelector("[data-score]");
    const bestEl = root.querySelector("[data-best]");
    const targetEl = root.querySelector("[data-target]");
    const statusEl = root.querySelector("[data-status]");
    const startBtn = root.querySelector("[data-start]");
    const pauseBtn = root.querySelector("[data-pause]");

    // Runner config
    const SCORE_TARGET = 30;
    if (targetEl) targetEl.textContent = String(SCORE_TARGET);

    let running = false;
    let paused = false;
    let dead = false;
    let score = 0;
    let best = 0;
    let last = 0; // timestamp
    let acc = 0;

    // World
    let speed = 260; // px/s
    let groundY = 0;
    let obstacles = [];
    let nextSpawnIn = 0;

    const player = {
      x: 0,
      y: 0,
      w: 28,
      h: 34,
      vy: 0,
      onGround: true,
    };

    const GRAVITY = 1500; // px/s^2
    const JUMP_V = -560; // px/s

    try {
      const b = Number(localStorage.getItem("leo_runner_best") || "0");
      if (Number.isFinite(b)) best = b;
    } catch {
      // ignore
    }

    function setStatus(text, tone) {
      if (!statusEl) return;
      statusEl.textContent = text || "";
      if (tone === "danger") statusEl.style.color = "var(--danger)";
      else if (tone === "accent") statusEl.style.color = "var(--accent)";
      else statusEl.style.color = "";
    }

    function reset() {
      score = 0;
      dead = false;
      paused = false;
      speed = 260;
      obstacles = [];
      nextSpawnIn = 0.6;
      acc = 0;

      groundY = Math.round(canvas.height * 0.78);
      player.x = Math.round(canvas.width * 0.18);
      player.y = groundY - player.h;
      player.vy = 0;
      player.onGround = true;

      updateHud();
      setStatus("準備就緒（跳躍：空格 / ↑）", null);
    }

    function updateHud() {
      if (scoreEl) scoreEl.textContent = String(score);
      if (bestEl) bestEl.textContent = String(best);
    }

    function jump() {
      if (dead) return;
      if (paused) return;
      if (!running) return;
      if (!player.onGround) return;
      player.vy = JUMP_V;
      player.onGround = false;
    }

    function handleKey(ev) {
      const k = ev.key;
      if (k === "ArrowUp" || k === " " || k === "Spacebar") {
        ev.preventDefault();
        if (running && !dead) jump();
        else start();
      } else if (k === "p" || k === "P") togglePause();
      else if (k === "Enter") start();
    }

    function togglePause() {
      if (!running) return;
      if (dead) return;
      paused = !paused;
      setStatus(paused ? "暫停中" : "", null);
      if (pauseBtn) pauseBtn.textContent = paused ? "繼續" : "暫停";
    }

    function start() {
      reset();
      running = true;
      paused = false;
      dead = false;
      setStatus("", null);
      if (pauseBtn) pauseBtn.textContent = "暫停";
      last = performance.now();
      requestAnimationFrame(loop);
    }

    function lose() {
      dead = true;
      running = false;
      setStatus(MSG_LOSE, "danger");
    }

    function win() {
      dead = true;
      running = false;
      setStatus(MSG_WIN, "accent");
    }

    function rand(a, b) {
      return a + Math.random() * (b - a);
    }

    function spawnObstacle() {
      const h = Math.round(rand(22, 56));
      const w = Math.round(rand(16, 28));
      const y = groundY - h;
      obstacles.push({
        x: canvas.width + w + Math.round(rand(10, 80)),
        y,
        w,
        h,
        passed: false,
      });

      // next spawn (faster as speed increases)
      const base = clamp(0.9 - (speed - 260) / 700, 0.38, 0.9);
      nextSpawnIn = rand(base * 0.75, base * 1.15);
    }

    function aabb(a, b) {
      return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
      );
    }

    function tick(dt) {
      // speed ramps gently
      speed = clamp(speed + dt * 6.5, 260, 520);

      // player physics
      player.vy += GRAVITY * dt;
      player.y += player.vy * dt;
      if (player.y >= groundY - player.h) {
        player.y = groundY - player.h;
        player.vy = 0;
        player.onGround = true;
      }

      // obstacles
      nextSpawnIn -= dt;
      if (nextSpawnIn <= 0) spawnObstacle();

      for (const o of obstacles) o.x -= speed * dt;
      obstacles = obstacles.filter((o) => o.x + o.w > -40);

      const pBox = { x: player.x, y: player.y, w: player.w, h: player.h };
      for (const o of obstacles) {
        if (aabb(pBox, o)) {
          lose();
          return;
        }
        if (!o.passed && o.x + o.w < player.x) {
          o.passed = true;
          score += 1;
          if (score > best) {
            best = score;
            try {
              localStorage.setItem("leo_runner_best", String(best));
            } catch {
              // ignore
            }
          }
          updateHud();
          if (score >= SCORE_TARGET) {
            win();
            return;
          }
        }
      }
    }

    function drawBackground() {
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, "rgb(10 25 47)");
      g.addColorStop(0.45, "rgb(5 14 26)");
      g.addColorStop(1, "rgb(0 6 16)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // subtle neon currents
      ctx.save();
      ctx.globalAlpha = 0.18;
      const c1 = ctx.createRadialGradient(
        canvas.width * 0.25,
        canvas.height * 0.2,
        20,
        canvas.width * 0.25,
        canvas.height * 0.2,
        canvas.width * 0.55
      );
      c1.addColorStop(0, "rgb(0 210 255)");
      c1.addColorStop(1, "rgba(0,210,255,0)");
      ctx.fillStyle = c1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const c2 = ctx.createRadialGradient(
        canvas.width * 0.78,
        canvas.height * 0.32,
        20,
        canvas.width * 0.78,
        canvas.height * 0.32,
        canvas.width * 0.6
      );
      c2.addColorStop(0, "rgb(100 255 218)");
      c2.addColorStop(1, "rgba(100,255,218,0)");
      ctx.fillStyle = c2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }

    function roundRect(ctx2, x, y, w, h, r) {
      ctx2.beginPath();
      ctx2.moveTo(x + r, y);
      ctx2.arcTo(x + w, y, x + w, y + h, r);
      ctx2.arcTo(x + w, y + h, x, y + h, r);
      ctx2.arcTo(x, y + h, x, y, r);
      ctx2.arcTo(x, y, x + w, y, r);
      ctx2.closePath();
    }

    function drawSeabed() {
      ctx.save();
      const y = groundY;
      const g = ctx.createLinearGradient(0, y, 0, canvas.height);
      g.addColorStop(0, "rgba(0,210,255,0.08)");
      g.addColorStop(1, "rgba(0,0,0,0.35)");
      ctx.fillStyle = g;
      ctx.fillRect(0, y, canvas.width, canvas.height - y);

      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = "rgba(234,246,255,0.18)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(canvas.width, y + 0.5);
      ctx.stroke();
      ctx.restore();
    }

    function drawPlayer() {
      const t = clamp(speed / 520, 0, 1);
      const colA = "rgba(100,255,218,0.95)";
      const colB = "rgba(0,210,255,0.9)";
      const col = `rgba(${Math.round(lerp(100, 0, t))},${Math.round(
        lerp(255, 210, t)
      )},${Math.round(lerp(218, 255, t))},0.92)`;

      ctx.save();
      ctx.shadowBlur = 18;
      ctx.shadowColor = "rgba(100,255,218,0.35)";
      const g = ctx.createLinearGradient(player.x, player.y, player.x + player.w, player.y + player.h);
      g.addColorStop(0, colA);
      g.addColorStop(1, colB);
      ctx.fillStyle = g;
      roundRect(ctx, player.x, player.y, player.w, player.h, 10);
      ctx.fill();

      // visor
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(244,246,255,0.86)";
      roundRect(ctx, player.x + 6, player.y + 8, player.w - 12, 10, 6);
      ctx.fill();
      ctx.restore();
    }

    function drawObstacle(o) {
      ctx.save();
      ctx.shadowBlur = 18;
      ctx.shadowColor = "rgba(0,210,255,0.22)";
      ctx.fillStyle = "rgba(0,210,255,0.65)";
      roundRect(ctx, o.x, o.y, o.w, o.h, 10);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(234,246,255,0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    function drawOverlay() {
      if (!paused && !dead) return;
      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(234,246,255,0.92)";
      ctx.font = "700 22px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(paused ? "Paused" : dead ? "Game Over" : "", canvas.width / 2, canvas.height / 2 - 8);
      ctx.font = "500 14px Inter, system-ui, sans-serif";
      ctx.fillStyle = "rgba(234,246,255,0.72)";
      ctx.fillText("Press Enter / Space to restart", canvas.width / 2, canvas.height / 2 + 18);
      ctx.restore();
    }

    function render() {
      drawBackground();
      drawSeabed();

      for (const o of obstacles) drawObstacle(o);
      drawPlayer();
      drawOverlay();
    }

    function loop(ts) {
      if (!running) {
        render();
        return;
      }

      const dt = Math.min(0.05, Math.max(0, (ts - last) / 1000));
      last = ts;

      if (!paused && !dead) {
        acc += dt;
        tick(dt);
      }

      render();
      requestAnimationFrame(loop);
    }

    function resizeCanvasToContainer() {
      const wrap = canvas.parentElement;
      if (!wrap) return;
      const w = Math.max(320, wrap.clientWidth);

      // Keep a stable aspect ratio-ish, but allow crisp rendering
      canvas.width = Math.round(w);
      canvas.height = Math.round(w * 0.56);
      groundY = Math.round(canvas.height * 0.78);
      player.x = Math.round(canvas.width * 0.18);
      player.y = Math.min(player.y, groundY - player.h);

      render();
    }

    function bindTouchButtons() {
      const btn = root.querySelector("[data-action='jump']");
      if (!(btn instanceof HTMLElement)) return;
      const handler = (ev) => {
        ev.preventDefault();
        if (!running) start();
        else jump();
      };
      btn.addEventListener("pointerdown", handler, { passive: false });
    }

    startBtn?.addEventListener("click", () => start());
    pauseBtn?.addEventListener("click", () => togglePause());
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", () => resizeCanvasToContainer());

    bindTouchButtons();
    reset();
    resizeCanvasToContainer();
    render();
  }

  SITE.game = { mount, MSG_WIN, MSG_LOSE };
})();
