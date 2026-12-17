const view = document.getElementById("view"), nav = document.getElementById("nav"), menu = document.getElementById("menu");
const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
const soon = {daily:"Daily Current Affairs", monthly:"Monthly compilations", gs:"GS I–IV repository", prelims:"Prelims MCQs", mains:"Mains practice"};
const day = d => new Date(d + "T00:00").toLocaleDateString("en-IN", {day:"numeric", month:"long", year:"numeric"});
const meta = a => `<div class="meta"><b>${a.paper}</b>${day(a.date)}</div>`;
let paper = "All", query = "";

function list() {
  const q = query.trim().toLowerCase();
  const found = sorted.filter(a => (paper === "All" || a.paper === paper) && [a.title, a.summary, ...a.points].join(" ").toLowerCase().includes(q));
  document.getElementById("list").innerHTML = found.map(a => `<a class="item" href="#a-${a.id}">${meta(a)}<h2>${a.title}</h2><p>${a.summary}</p></a>`).join("") || "<p>No articles match. Try another word or choose All.</p>";
}
function home() {
  view.innerHTML = `<div class="intro"><h1>Latest current affairs</h1><input id="q" type="search" aria-label="Search articles" placeholder="Search articles"></div>
  <div class="grid"><section id="list"></section><aside><h3>GS papers</h3>${["All","GS1","GS2","GS3","GS4"].map(p => `<button data-p="${p}" aria-pressed="${p === paper}">${p}</button>`).join("")}</aside></div>`;
  const input = document.getElementById("q");
  input.value = query;
  input.oninput = () => { query = input.value; list(); };
  view.querySelectorAll("[data-p]").forEach(b => b.onclick = () => {
    paper = b.dataset.p;
    view.querySelectorAll("[data-p]").forEach(x => x.setAttribute("aria-pressed", x === b));
    list();
  });
  list();
}
function route() {
  const key = location.hash.slice(1) || "home";
  const a = sorted.find(x => "a-" + x.id === key);
  if (a) view.innerHTML = `<article>${meta(a)}<h1>${a.title}</h1><p>${a.summary}</p><ul>${a.points.map(p => `<li>${p}</li>`).join("")}</ul><a href="#home">Back to latest articles</a></article>`;
  else if (soon[key]) view.innerHTML = `<div class="soon"><h1>${soon[key]}</h1><p>This section is not built yet. It comes in a later step.</p></div>`;
  else home();
  nav.querySelectorAll("a").forEach(l => l.hash === "#" + (soon[key] ? key : "home") ? l.setAttribute("aria-current", "page") : l.removeAttribute("aria-current"));
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
  scrollTo(0, 0);
}
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
addEventListener("hashchange", route);
route();
