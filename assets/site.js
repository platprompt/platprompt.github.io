for (const image of document.querySelectorAll(".cover img[data-backup]")) {
  const primary = image.src;
  const backup = new URL(image.dataset.backup, location.href).href;
  function recover() {
    if (image.naturalWidth || !image.complete) return;
    if (image.src === primary) {
      image.loading = "eager";
      image.src = backup;
    } else {
      image.hidden = true;
    }
  }
  image.addEventListener("load", () => { image.hidden = false; });
  image.addEventListener("error", recover);
  window.addEventListener("online", () => {
    if (!image.naturalWidth && image.complete) {
      image.hidden = false;
      image.src = primary;
    }
  });
  recover();
}

window.addEventListener("load", async () => {
  if (navigator.connection?.saveData) return;
  const pending = [...document.querySelectorAll(".work-card img[loading=lazy]")];
  while (pending.length) {
    await Promise.allSettled(pending.splice(0, 5).map(image => {
      image.fetchPriority = "low";
      image.loading = "eager";
      return image.decode();
    }));
  }
}, { once: true });

const canvas = document.querySelector(".hero-wave");
if (canvas) drawHero(canvas);

function drawHero(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.querySelector(".motion-toggle");
  const icon = toggle.querySelector("path");
  let pausedByVisitor = false;
  let inView = true;
  let frame = 0;
  let time = 0;
  let lastTick = 0;
  let width = 0;
  let height = 0;

  // Seeded grain stays fixed while the ribbon moves underneath it.
  const grain = document.createElement("canvas");
  grain.width = grain.height = 160;
  const grainContext = grain.getContext("2d");
  const pixels = grainContext.createImageData(grain.width, grain.height);
  let seed = 1907;
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const level = seed >>> 24;
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = 182;
    pixels.data[i + 3] = level < 80 ? level >> 3 : 0;
  }
  grainContext.putImageData(pixels, 0, 0);
  const texture = context.createPattern(grain, "repeat");

  const options = ["Original", "Silk", "Orbit", "Tide", "Veil"];
  const requested = new URLSearchParams(location.search).get("wave")?.toUpperCase();
  let style = "ABCDE".indexOf(requested || "-");
  if (style >= 0 && requested.length === 1) {
    const bar = document.createElement("div");
    bar.className = "wave-picker";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Preview wave");
    const refresh = () => Array.from(bar.children).forEach((btn, i) => {
      btn.setAttribute("aria-pressed", String(i === style));
    });
    options.forEach((name, i) => {
      const button = document.createElement("button");
      button.textContent = "ABCDE"[i] + " " + name;
      button.onclick = () => {
        style = i;
        const url = new URL(location.href);
        url.searchParams.set("wave", "ABCDE"[i].toLowerCase());
        history.replaceState(null, "", url);
        refresh();
        render();
      };
      bar.append(button);
    });
    refresh();
    document.querySelector(".hero").after(bar);
  } else style = options.indexOf("Veil");

  function rounded(compact) {
    const ink = context.createLinearGradient(0, 0, 1440, 0);
    for (const [x, alpha] of [[0,0],[.07,.09],[.17,.78],[.24,.99],[.4,.23],[.5,.055],
                                [.61,.2],[.77,.95],[.85,.76],[.93,.1],[1,0]]) {
      ink.addColorStop(x, "rgba(101,249,180," + alpha + ")");
    }
    context.strokeStyle = ink;
    const count = compact ? 26 : 46;
    const breeze = Math.sin(time) * 14;
    for (let i = 0; i < count; i++) {
      const u = i / (count - 1);
      const v = 2 * u - 1;
      const arc = Math.sin(Math.PI * u);
      const sway = 17 * Math.sin(time + 3 * u);
      context.globalAlpha = .58 + arc * .32;
      context.beginPath();
      if (style === 1) {
        const y = 195 + 131 * v + sway;
        const z = 360 + 127 * v - sway;
        const x = 325 - 64 * arc + 52 * v + breeze;
        const r = 1115 + 78 * arc + 45 * v + breeze;
        context.moveTo(0, 302 + 105 * v);
        context.bezierCurveTo(140, 311 + 116 * v, x - 152, y, x, y);
        context.bezierCurveTo(x + 179, y, 490, 337 + 105 * v, 720, 280 + 48 * v);
        context.bezierCurveTo(950, 223 - 9 * v, r - 176, z, r, z);
        context.bezierCurveTo(r + 144, z, 1300, 249 + 113 * v, 1440, 252 + 100 * v);
      } else if (style === 2) {
        for (const side of [-1, 1]) {
          context.save();
          context.translate(720 + side * (352 + sway * .75), 280 + side * (35 + 54 * v));
          context.rotate(-.36 + .37 * v + .06 * Math.cos(time));
          context.moveTo(283 + 58 * v, 0);
          context.ellipse(0, 0, 283 + 58 * v, 139 + 19 * v, 0, 0, Math.PI * 2);
          context.restore();
        }
      } else if (style === 3) {
        const a = 340 + 104 * v + sway;
        const h = 150 + 80 * v + breeze;
        context.moveTo(0, 181 + 165 * v);
        context.bezierCurveTo(129, 165 + 145 * v, a - 210, 494 - 71 * u, a, 449 - 120 * u);
        context.bezierCurveTo(a + 170, 416 - 140 * u, 519, h, 720, 235 + 72 * v);
        context.bezierCurveTo(926, 324 + 60 * v, 967 + sway, 77 + 132 * u, 1170 - 65 * v, 93 + 160 * u);
        context.bezierCurveTo(1290, 104 + 163 * u, 1330, 370 + 72 * v, 1440, 345 + 142 * v);
      } else {
        for (const layer of [-1, 1]) {
          const phase = u * 2.35 + .32 * Math.sin(time + layer);
          for (let x = 0; x <= 1440; x += 6) {
            const y = 274 + 78 * v + 46 * layer + 86 * Math.sin(x / 153 + phase + 1.72 * layer)
              + 26 * Math.sin(x / 79 - phase + layer);
            if (x) context.lineTo(x, y);
            else context.moveTo(x, y);
          }
        }
        context.globalAlpha *= .66;
      }
      context.stroke();
    }
  }

  function ribbon(compact) {
    const lines = compact ? 32 : 56;
    const ink = context.createLinearGradient(0, 0, 1440, 0);
    for (const [offset, color] of [
      [0, "#54e29c00"], [.05, "#54e29c00"], [.225, "#84ffc2e8"],
      [.30, "#57edaae0"], [.42, "#4eae833f"], [.5, "#47936f19"],
      [.6, "#4eae833f"], [.73, "#55ecaac0"], [.775, "#84ffc2ec"],
      [.95, "#54e29c00"], [1, "#54e29c00"]
    ]) ink.addColorStop(offset, color);
    context.strokeStyle = ink;

    for (let row = 0; row < lines; row += 1) {
      const u = row / (lines - 1);
      const angle = u * Math.PI;
      const drift = Math.sin(time + angle);
      const fold = Math.sin(angle);
      const left = 381 + 104 * u - 98 * fold + 19 * drift;
      const top = 52 + 355 * u - 28 * fold + 13 * drift;
      const right = 995 + 60 * u + 119 * fold + 18 * Math.cos(time - angle);
      const bottom = 170 + 325 * u + 24 * fold + 16 * Math.sin(time - angle);
      const middle = 170 + 185 * u + 22 * Math.cos(time + angle);
      context.globalAlpha = .77 + .23 * fold;
      context.beginPath();
      context.moveTo(0, 265 + 178 * u - 98 * fold + 24 * drift);
      context.bezierCurveTo(224 + 138 * fold, 402 - 175 * u + 88 * fold, left - 126, top, left, top);
      context.bezierCurveTo(left + 139, top, 527 + 70 * u, middle - 40 + 85 * u, 720, middle);
      context.bezierCurveTo(913 - 70 * u, middle + 40 - 85 * u, right - 108, bottom, right, bottom);
      context.bezierCurveTo(right + 119, bottom, 1206 - 133 * fold, 274 - 178 * u - 92 * fold, 1440, 86 + 200 * u + 96 * fold);
      context.stroke();
    }

    const fade = context.createLinearGradient(0, 0, 1440, 0);
    fade.addColorStop(.05, "#0000");
    fade.addColorStop(.225, "#000");
    fade.addColorStop(.775, "#000");
    fade.addColorStop(.95, "#0000");
    context.globalAlpha = 1;
    context.globalCompositeOperation = "destination-in";
    context.fillStyle = fade;
    context.fillRect(0, 0, 1440, 560);
  }

  function render() {
    if (!width || !height) return;
    const compact = width <= 660;
    const scale = Math.min(width / 1440, height / 485);
    const verticalScale = Math.min(height / 560, scale * 2.25, (1440 + width * .28) / 1440);
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate((width - 1440 * scale) / 2, (height - 560 * verticalScale) / 2);
    context.scale(scale, verticalScale);
    context.lineWidth = (compact ? .58 : .81) / Math.sqrt(scale * verticalScale);
    context.lineCap = "round";
    context.lineJoin = "round";
    if (style === 0) ribbon(compact);
    else rounded(compact);
    context.restore();

    context.fillStyle = texture;
    context.globalAlpha = .23;
    context.fillRect(0, 0, width, height);
    context.globalAlpha = 1;
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  function animate(now) {
    if (lastTick) time += Math.min(now - lastTick, 50) * .00026;
    lastTick = now;
    render();
    frame = requestAnimationFrame(animate);
  }

  function updateMotion() {
    document.documentElement.toggleAttribute("data-motion-paused", pausedByVisitor);
    toggle.hidden = motion.matches;
    toggle.setAttribute("aria-label", pausedByVisitor ? "Resume animation" : "Pause animation");
    icon.setAttribute("d", pausedByVisitor ? "M8 5l12 7-12 7z" : "M9 5v14m6-14v14");
    cancelAnimationFrame(frame);
    lastTick = 0;
    if (!motion.matches && !pausedByVisitor && inView && !document.hidden) {
      frame = requestAnimationFrame(animate);
    }
  }

  toggle.addEventListener("click", () => {
    pausedByVisitor = !pausedByVisitor;
    updateMotion();
  });
  motion.addEventListener("change", updateMotion);
  document.addEventListener("visibilitychange", updateMotion);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updateMotion();
  }).observe(canvas);
  resize();
  updateMotion();
}

for (const details of document.querySelectorAll("[data-prompt]")) {
  const content = details.querySelector(".prompt-content");
  const copy = details.querySelector(".prompt-copy");
  const status = details.querySelector(".prompt-status");
  let state = "idle";

  function openLinkedPrompt() {
    if (location.hash === "#prompt") details.open = true;
  }
  window.addEventListener("hashchange", openLinkedPrompt);
  openLinkedPrompt();

  document.querySelector("[data-prompt-jump]")?.addEventListener("click", () => {
    details.open = true;
    details.querySelector("summary").focus({ preventScroll: true });
  });

  details.addEventListener("toggle", async () => {
    if (!details.open || state !== "idle") return;
    state = "loading";
    status.textContent = "Loading prompt…";
    try {
      const response = await fetch(details.dataset.prompt);
      if (!response.ok || response.headers.get("content-type")?.includes("text/html")) {
        throw new Error("Prompt is unavailable");
      }
      const text = await response.text();
      if (!text.trim()) throw new Error("Prompt is empty");
      content.textContent = text;
      content.hidden = false;
      copy.hidden = false;
      state = "ready";
      status.textContent = "";
    } catch {
      state = "idle";
      status.textContent = "Could not load the prompt. Try opening the text file below.";
    }
  });

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(content.textContent);
      status.textContent = "Prompt copied.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(content);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Prompt selected. Use your device copy command.";
    }
  });
}


const filters = document.querySelector(".work-filters");
if (filters) {
  const cards = [...document.querySelectorAll(".work-card")];
  const type = filters.elements.namedItem("type");
  const industry = filters.elements.namedItem("industry");
  const status = filters.querySelector(".filter-count");
  const clear = filters.querySelector(".filter-reset");

  function filterWork() {
    let visible = 0;
    for (const card of cards) {
      card.hidden = (type.value !== "" && card.dataset.type !== type.value)
        || (industry.value !== "" && card.dataset.industry !== industry.value);
      if (!card.hidden) visible += 1;
    }
    clear.disabled = !type.value && !industry.value;
    status.textContent = visible === 0
      ? "No matching projects"
      : visible === 1 ? "1 project" : visible + " projects";
  }

  filters.addEventListener("change", filterWork);
  filters.addEventListener("reset", (event) => {
    event.preventDefault();
    type.value = "";
    industry.value = "";
    filterWork();
  });
  filters.addEventListener("submit", (event) => event.preventDefault());
  filterWork();
  filters.hidden = false;
}
