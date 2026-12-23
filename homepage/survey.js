function setupFilm() {
  const video = document.getElementById("survey-film");
  const chapters = [...document.querySelectorAll(".film-index button")];
  const languages = document.querySelectorAll("[data-language]");
  const back = document.getElementById("film-return");
  const error = document.querySelector(".film-error");
  const cover = document.querySelector(".play-cover");
  const captions = document.querySelector(".film-subtitles");

  video.controls = false;
  cover.hidden = false;
  video.addEventListener("play", () => {
    video.controls = true;
    cover.hidden = true;
  }, { once: true });

  function renderCaption() {
    const track = [...video.textTracks].find(t => t.mode === "hidden");
    captions.hidden = !track;
    captions.lang = track?.language || "en";
    captions.textContent = track?.activeCues?.[0]?.text || "";
  }

  // Blob URLs also allow native captions on a local file:// preview.
  for (const [lang, cues] of Object.entries(filmSubtitles)) {
    const track = document.createElement("track");
    track.kind = "subtitles";
    track.label = lang === "zh" ? "中文" : "English";
    track.srclang = lang;
    track.src = URL.createObjectURL(new Blob([cues], { type: "text/vtt" }));
    video.append(track);
    track.track.addEventListener("cuechange", renderCaption);
  }

  function syncLanguage() {
    const tracks = [...video.textTracks];
    const active = tracks.find(t => t.mode === "showing") || tracks.find(t => t.mode === "hidden");
    for (const track of tracks) {
      if (track !== active && track.mode !== "disabled") track.mode = "disabled";
    }
    languages.forEach(button => button.setAttribute("aria-pressed",
      button.dataset.language === (active?.language || "")));
    renderCaption();
  }
  languages.forEach(button => button.addEventListener("click", () => {
    for (const track of video.textTracks) {
      track.mode = track.language === button.dataset.language ? "hidden" : "disabled";
    }
  }));
  // Keep the inline transcript clear of the figures, but use native cues in full screen.
  function moveCaptions(fullscreen) {
    for (const track of video.textTracks) {
      if (track.mode !== "disabled") track.mode = fullscreen ? "showing" : "hidden";
    }
  }
  document.addEventListener("fullscreenchange", () => moveCaptions(document.fullscreenElement === video));
  video.addEventListener("webkitbeginfullscreen", () => moveCaptions(true));
  video.addEventListener("webkitendfullscreen", () => moveCaptions(false));
  video.textTracks.addEventListener("change", syncLanguage);
  syncLanguage();

  function markChapter() {
    const active = chapters.filter(c => Number(c.dataset.time) <= video.currentTime).pop();
    chapters.forEach(c => {
      if (c === active) c.setAttribute("aria-current", "true");
      else c.removeAttribute("aria-current");
    });
  }
  video.addEventListener("timeupdate", markChapter);
  video.addEventListener("error", () => { error.hidden = false; });
  video.addEventListener("playing", () => { error.hidden = true; });
  back.addEventListener("click", () => video.pause());

  document.querySelectorAll("[data-time]").forEach(control => {
    const start = control.dataset.time;
    if (control.closest(".task-chips")) {
      const stamp = new Date(Number(start) * 1000).toISOString().slice(14, 19);
      control.title = "Watch " + control.textContent + " at " + stamp;
      control.setAttribute("aria-label", control.title);
    }
    control.addEventListener("click", event => {
      event.preventDefault();
      if (start !== "resume") video.currentTime = Number(start);
      video.play().catch(reason => {
        cover.hidden = true;
        video.controls = true;
        if (reason.name === "NotSupportedError") error.hidden = false;
      });
      if (control !== cover && control.tagName === "BUTTON") {
        if (video.getBoundingClientRect().top < 55) video.scrollIntoView({ block: "start", behavior: "instant" });
        return;
      }
      const from = control.closest(".study, .level-card");
      back.hidden = !from;
      if (from) {
        back.href = "#" + from.id;
        back.querySelector("span").textContent = "Back to " +
          (from.querySelector("h4")?.textContent || "Survey Overview");
      }
      video.focus({ preventScroll: true });
      if (control !== cover) video.scrollIntoView({ block: "start", behavior: "instant" });
    });
  });
}

function svgElement(parent, tag, attrs, label) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [attr, value] of Object.entries(attrs)) el.setAttribute(attr, value);
  if (label !== undefined) el.textContent = label;
  parent.append(el);
  return el;
}

function setupVocabulary() {
  const cloud = document.getElementById("cloud");
  const query = document.getElementById("term-query");
  const count = document.getElementById("term-count");
  const matches = document.querySelector(".term-matches");
  const tip = document.querySelector(".term-tooltip");
  const bands = Array.from({ length: 18 }, (_, i) =>
    svgElement(cloud, "g", { style: "--delay:" + (i * 42) + "ms" }));

  // Preserve the authors' layout rather than repacking the words on every resize.
  const words = titleTerms.map(([term, x, y, size, width, color]) =>
    svgElement(bands[Math.floor(y / 1000)], "text", {
      x, y, "font-size": size, textLength: width, lengthAdjust: "spacingAndGlyphs", fill: termColors[color]
    }, term));

  function filter() {
    const term = query.value.trim().toLowerCase();
    const found = [];
    for (const word of words) {
      const match = word.textContent.includes(term);
      if (match) found.push(word.textContent);
      word.classList.toggle("dim", !match);
    }
    count.textContent = found.length.toLocaleString("en-US") + (found.length === 1 ? " term" : " terms");
    matches.replaceChildren();
    if (term && !found.length) {
      matches.textContent = "No matching title keywords.";
    } else {
      for (const label of (term ? found.slice(0, 5) : ["motion", "egocentric", "interaction"])) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = label;
        btn.setAttribute("aria-pressed", term === label);
        matches.append(btn);
      }
    }
  }
  function selectWord(word) {
    query.value = query.value === word ? "" : word;
    filter();
    if (matchMedia("(pointer: fine)").matches) query.focus({ preventScroll: true });
  }
  query.addEventListener("input", filter);
  matches.addEventListener("click", event => {
    if (event.target.matches("button")) selectWord(event.target.textContent);
  });
  cloud.addEventListener("click", event => {
    if (event.target.matches("text")) selectWord(event.target.textContent);
  });
  cloud.addEventListener("pointermove", event => {
    tip.hidden = !event.target.matches("text") || event.pointerType === "touch";
    if (tip.hidden) return;
    const box = cloud.getBoundingClientRect();
    tip.textContent = event.target.textContent;
    const margin = tip.offsetWidth / 2;
    tip.style.left = Math.max(margin, Math.min(box.width - margin, event.clientX - box.left)) + "px";
    tip.style.top = (event.clientY - box.top) + "px";
  });
  cloud.addEventListener("pointerleave", () => { tip.hidden = true; });
  filter();
}

// Figure 2a: percentages from the film's data supplement, not the growing repository.
function setupOverlap() {
  const series = [
    ["Modality", "#955784", [47, 48, 49.5, 47.6]],
    ["Task", "#3f72b4", [35, 38.8889, 35.8333, 38]],
    ["Human context", "#217967", [20.6667, 22.6667, 27.6667, 25.8667]]
  ];
  const chart = document.getElementById("overlap-chart");
  const values = document.querySelector(".overlap-values");
  const choices = document.querySelectorAll(".cutoff button");
  const x = i => 84 + 124 * i;
  const y = n => 237 - 3.6 * n;
  for (const n of [0, 20, 40, 60]) {
    svgElement(chart, "line", { x1: 54, x2: 485, y1: y(n), y2: y(n), class: "gridline" });
    svgElement(chart, "text", { x: 43, y: y(n) + 5, "text-anchor": "end" }, n + "%");
  }
  const marker = svgElement(chart, "rect", { width: 56, height: 251, y: 8, rx: 6, fill: "#267c7510" });
  const rows = series.map(([name, color, data], i) => {
    const path = data.map((value, j) => x(j) + "," + y(value)).join(" ");
    svgElement(chart, "polyline", { points: path, fill: "none", stroke: color,
      "stroke-width": 3.5, pathLength: 1, class: "curve" });
    const row = document.createElement("div");
    row.style.setProperty("--series", color);
    const nameLabel = document.createElement("dt");
    nameLabel.textContent = name;
    const valueLabel = document.createElement("dd");
    row.append(nameLabel, valueLabel);
    values.append(row);
    const points = data.map((v, j) => {
      const point = svgElement(chart, "g", { transform: "translate(" + x(j) + " " + y(v) + ")" });
      svgElement(point, "circle", { r: 6, stroke: color, "stroke-width": 3 });
      const number = svgElement(point, "text", { y: i === 2 ? 28 : -15, fill: color }, v.toFixed(1) + "%");
      return { point, number };
    });
    return { valueLabel, points, data };
  });
  function select(index) {
    marker.setAttribute("x", x(index) - 28);
    choices.forEach((button, j) => button.setAttribute("aria-pressed", j === index));
    for (const { valueLabel, data, points } of rows) {
      valueLabel.textContent = data[index].toFixed(1) + "%";
      points.forEach(({ point, number }, j) => {
        point.setAttribute("fill", j === index ? number.getAttribute("fill") : "white");
        number.setAttribute("opacity", j === index ? 1 : 0);
      });
    }
  }
  choices.forEach((button, i) => {
    svgElement(chart, "text", { x: x(i), y: 272 }, "K = " + button.textContent);
    const hit = svgElement(chart, "rect", { x: x(i) - 61, y: 0, width: 124, height: 280, fill: "transparent" });
    button.addEventListener("click", () => select(i));
    hit.addEventListener("click", () => select(i));
    hit.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") select(i); });
  });
  select(0);
}

// Figure 2b. Each paper has one primary level. Sum counts before rounding any shares.
function setupTrends() {
  const years = ["2024", "2025", "Jan–Aug 2026"];
  const counts = [[6, 3, 7, 1, 0, 2], [17, 13, 38, 16, 5, 23], [5, 16, 27, 22, 16, 19]];
  const totals = counts.map(row => row.reduce((a, b) => a + b));
  const colors = ["#38689f", "#237e73", "#b2760c", "#c45332", "#895984", "#477e39"];
  const chart = document.getElementById("trend-chart");
  const legend = document.querySelector(".context-legend");
  const readout = document.querySelector(".trend-values");
  const names = [...document.querySelectorAll(".level-card h4")].map(h => h.textContent);
  const centers = [100, 274, 448];
  const edge = (year, level) => 270 - 256 * counts[year].slice(0, level).reduce((a, b) => a + b, 0) / totals[year];
  for (const pct of [0, 50, 100]) {
    svgElement(chart, "text", { x: 44, y: 275 - pct * 2.56, "text-anchor": "end" }, pct + "%");
  }
  const bands = names.map((name, level) => {
    const group = svgElement(chart, "g", { fill: colors[level], class: "band" });
    svgElement(group, "title", {}, name);
    centers.forEach((x, y) => {
      const top = edge(y, level + 1);
      const bottom = edge(y, level);
      if (y < 2) {
        const l = x + 42, r = centers[y + 1] - 42, m = (l + r) / 2;
        const nextTop = edge(y + 1, level + 1), nextBottom = edge(y + 1, level);
        const d = `M${l},${top} C${m},${top} ${m},${nextTop} ${r},${nextTop} V${nextBottom} C${m},${nextBottom} ${m},${bottom} ${l},${bottom} Z`;
        svgElement(group, "path", { d, "fill-opacity": 0.38 });
      }
      svgElement(group, "rect", { x: x - 42, y: top, width: 84, height: bottom - top });
      if (bottom - top >= 23) {
        const pct = (counts[y][level] * 100 / totals[y]).toFixed(1);
        svgElement(group, "text", { x, y: (top + bottom) / 2 + 5, fill: "white" }, pct + "%");
      }
    });
    const button = document.createElement("button");
    button.type = "button";
    button.style.setProperty("--series", colors[level]);
    button.dataset.levels = level;
    const numeral = document.createElement("span");
    numeral.textContent = ["I", "II", "III", "IV", "V", "VI"][level];
    button.append(numeral, name);
    legend.append(button);
    group.addEventListener("click", () => button.click());
    return group;
  });
  svgElement(chart, "line", { x1: 52, x2: 499, y1: 142, y2: 142, "stroke-dasharray": "4 5",
    stroke: "#233338", "stroke-opacity": 0.4, "pointer-events": "none" });
  years.forEach((year, i) => svgElement(chart, "text", { x: centers[i], y: 298 }, year));
  const buttons = [...document.querySelectorAll("[data-levels]")];
  function highlight(levels) {
    const all = levels.length === names.length;
    buttons.forEach(btn => btn.setAttribute("aria-pressed", btn.dataset.levels === levels));
    bands.forEach((g, i) => g.classList.toggle("dim", !levels.includes(i)));
    readout.replaceChildren();
    readout.setAttribute("aria-label", names.filter((_, i) => levels.includes(i)).join(", "));
    counts.forEach((row, i) => {
      const n = row.reduce((s, v, j) => levels.includes(j) ? s + v : s, 0);
      const col = document.createElement("div");
      const label = document.createElement("strong");
      label.textContent = all ? n + " papers" : (100 * n / totals[i]).toFixed(1) + "%";
      col.append(label);
      if (!all) col.append(n + " of " + totals[i]);
      readout.append(col);
    });
  }
  buttons.forEach(button => button.addEventListener("click", () => {
    highlight(button.getAttribute("aria-pressed") === "true" ? "012345" : button.dataset.levels);
  }));
  highlight("012345");
}

function setupEvidence() {
  setupVocabulary();
  setupOverlap();
  setupTrends();
  const evidence = document.querySelector(".evidence");
  evidence.hidden = false;
  if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("in-view");
      observer.unobserve(target);
    }
  }, { threshold: 0.15 });
  evidence.querySelectorAll(".study").forEach(study => observer.observe(study));
}

setupFilm();
setupEvidence();
