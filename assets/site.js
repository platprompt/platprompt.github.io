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

  // Each wing is an open ribbon swept between two cubic silhouettes.
  const top = [
    [630, 320], [544, 199], [413, 176], [294, 169],
    [196, 168], [173, 56], [113, 47],
    [54, 34], [35, 103], [34, 167],
    [27, 246], [75, 302], [134, 319]
  ];
  const bottom = [
    [635, 352], [488, 450], [387, 407], [332, 348],
    [260, 274], [352, 496], [230, 504],
    [145, 518], [200, 463], [171, 412],
    [142, 367], [110, 347], [134, 319]
  ];

  function point(index, mix, phase) {
    const [x0, y0] = top[index];
    const [x1, y1] = bottom[index];
    const ripple = Math.sin(index * .55 + mix * 4 + phase);
    return [
      x0 + (x1 - x0) * mix + ripple * 9,
      y0 + (y1 - y0) * mix + ripple * 15
    ];
  }

  function wing(flip, phase, lines) {
    context.save();
    if (flip) {
      context.translate(1280, 590);
      context.rotate(Math.PI);
      context.scale(1.015, .87);
    }
    const color = context.createLinearGradient(38, 10, 626, 325);
    color.addColorStop(0, "rgba(81, 237, 163, .93)");
    color.addColorStop(.42, "rgba(65, 192, 139, .62)");
    color.addColorStop(1, "rgba(118, 173, 149, .07)");
    context.strokeStyle = color;
    for (let row = 0; row < lines; row += 1) {
      const mix = row / (lines - 1);
      context.beginPath();
      context.moveTo(...point(0, mix, phase));
      for (let i = 1; i < top.length; i += 3) {
        context.bezierCurveTo(...point(i, mix, phase), ...point(i + 1, mix, phase), ...point(i + 2, mix, phase));
      }
      context.stroke();
    }
    context.restore();
  }

  function render() {
    if (!width || !height) return;
    const mobile = width < 660;
    const scale = mobile ? Math.min(width / 1190, height / 810) : Math.min(width / 1350, height / 568);
    const verticalScale = mobile ? scale * 1.46 : scale;
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate((width - 1280 * scale) / 2, (height - 570 * verticalScale) / 2);
    context.scale(scale, verticalScale);
    context.lineWidth = (mobile ? .58 : .72) / scale;
    wing(false, time, mobile ? 41 : 62);
    wing(true, -time + .9, mobile ? 41 : 62);
    context.restore();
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
    if (lastTick) time += Math.min(now - lastTick, 50) * .00038;
    lastTick = now;
    render();
    frame = requestAnimationFrame(animate);
  }

  function updateMotion() {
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
