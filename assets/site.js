for (const image of document.querySelectorAll(".cover img")) {
  const hideMissing = () => { image.hidden = true; };
  image.addEventListener("error", hideMissing);
  if (image.complete && !image.naturalWidth) hideMissing();
}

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
    ribbon(compact);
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
