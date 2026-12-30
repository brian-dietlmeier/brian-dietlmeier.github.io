// ===== EDIT YOUR CONTENT HERE =====
const photos = [
    "images/banner_piano_keys.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg"
];

const performances = [
  { title: "Solo Recital", date: "20 March 2026", place: "The Studio, National Concert Hall, Dublin", link: "" },
  { title: "Music in Calary - Joint Recital", date: "1 July 2026", place: "St. Iberius' Church, Wicklow Town", link: "" },
  { title: "Music for Wexford", date: "10 June 2026", place: "Calary Church, Co. Wicklow", link: "" }
];

// id is the part after "v=" in a YouTube link
const videos = [
  { title: "String Quartet (2024) - Scherzo", id: "DdijLkbTRKg" }
  { title: "Scherzo for Piano 4 Hands", id: "VQFxY2_dYYo" },
  { title: "3 Movements for Oboe & Clarinet", id: "oVycdChpSNI" },
];

// link: Google Drive, IMSLP, or a shop page
const scores = [
  { title: "Piece title", note: "Solo piano, free", link: "#", action: "Download score" },
  { title: "Another piece", note: "Solo piano", link: "#", action: "Buy score" }
];
// ==================================

const $ = id => document.getElementById(id);
const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${d}"/></svg>`;
const noteIcon = icon("M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm11-2a3 3 0 11-6 0 3 3 0 016 0z");
const pageIcon = icon("M6 2h8l5 5v15H6zM14 2v5h5");

$("perfList").innerHTML = performances.map(p => `
  <li>${noteIcon}<div><strong>${p.title}</strong><br>${p.date}, ${p.place}
  ${p.link ? `<br><a href="${p.link}">More info</a>` : ""}</div></li>`).join("");

$("videoList").innerHTML = videos.map(v => `
  <figure>${v.id
    ? `<iframe class="frame" src="https://www.youtube-nocookie.com/embed/${v.id}" title="${v.title}" loading="lazy" allowfullscreen></iframe>`
    : `<div class="frame">Video coming soon</div>`}
  <figcaption>${v.title}</figcaption></figure>`).join("");

$("scoreList").innerHTML = scores.map(s => `
  <li>${pageIcon}<div><strong>${s.title}</strong><br>${s.note}<br><a href="${s.link}">${s.action}</a></div></li>`).join("");

$("moreBtn").addEventListener("click", e => {
  const more = $("more");
  more.hidden = !more.hidden;
  e.target.textContent = more.hidden ? "Read more" : "Show less";
  e.target.setAttribute("aria-expanded", String(!more.hidden));
});

const slides = photos.map((src, i) => {
  const d = document.createElement("div");
  d.style.backgroundImage = `url("${src}")`;
  if (i === 0) d.className = "on";
  $("slides").appendChild(d);
  return d;
});
let current = 0;
if (slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    slides[current].classList.remove("on");
    current = (current + 1) % slides.length;
    slides[current].classList.add("on");
  }, 6000);
}

$("year").textContent = new Date().getFullYear();
