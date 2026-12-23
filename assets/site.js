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

  // Seeded grain stays fixed while the projected ribbons move underneath it.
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

  function bell(value, center, spread) {
    const distance = (value - center) / spread;
    return Math.exp(-distance * distance);
  }

  function wing(otherSide, phase, compact) {
    const lines = compact ? 34 : 56;
    const steps = compact ? 80 : 118;
    context.save();
    if (otherSide) {
      context.translate(1165, 464);
      context.rotate(Math.PI);
      context.scale(1.05, .91);
    } else {
      context.translate(0, -21);
    }

    // Build the center line and local elliptical frame once for each sample.
    const spine = [];
    for (let step = 0; step <= steps; step += 1) {
      const u = step / steps;
      const waft = Math.sin(phase + u * 4.2);
      const crossSection = Math.sin(Math.PI * u) ** .84;
      const envelope = crossSection * (1 - .54 * u);
      spine.push({
        x: 120 + 484 * u - 89 * bell(u, .155, .175) + 11 * waft,
        y: 201 - 114 * bell(u, .20, .183) + 77 * bell(u, .50, .245) + 16 * waft,
        radius: 5 + 188 * envelope + 37 * crossSection * bell(u, .26, .18),
        twist: -1.72 + 3.66 * u + .32 * Math.sin(u * Math.PI) + .14 * waft
      });
    }

    const ink = context.createLinearGradient(12, 83, 600, 284);
    ink.addColorStop(0, "rgba(84, 226, 156, .05)");
    ink.addColorStop(.12, "rgba(133, 248, 186, .74)");
    ink.addColorStop(.31, "rgba(84, 234, 156, .81)");
    ink.addColorStop(.53, "rgba(70, 179, 127, .48)");
    ink.addColorStop(.77, "rgba(64, 149, 111, .25)");
    ink.addColorStop(1, "rgba(35, 91, 65, 0)");
    context.strokeStyle = ink;

    for (let row = 0; row < lines; row += 1) {
      const across = row / (lines - 1);
      const profile = (across - .5) * 3.92;
      context.globalAlpha = .44 + .47 * Math.sin(across * Math.PI) + (row % 7 === 0 ? .09 : 0);
      context.beginPath();
      for (let step = 0; step <= steps; step += 1) {
        const sample = spine[step];
        const angle = sample.twist + profile;
        const depth = Math.sin(angle) * sample.radius;
        const perspective = 1 + depth * .00067;
        const x = sample.x - depth * .55 + Math.cos(angle) * sample.radius * .12;
        const y = sample.y + Math.cos(angle) * sample.radius * perspective + depth * .20;
        if (step === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    }
    context.restore();
  }

  function render() {
    if (!width || !height) return;
    const compact = width <= 660;
    const scale = compact ? Math.min(width / 1095, height / 670) : Math.min(width / 1390, height / 493);
    const verticalScale = scale * (compact ? 1.49 : 1);
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate((width - 1165 * scale) / 2, (height - 426 * verticalScale) / 2);
    context.scale(scale, verticalScale);
    context.lineWidth = (compact ? .57 : .68) / Math.sqrt(scale * verticalScale);
    context.lineCap = "round";
    context.lineJoin = "round";
    wing(false, time, compact);
    wing(true, -time + .94, compact);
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
