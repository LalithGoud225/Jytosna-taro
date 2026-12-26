/* The card library: list and single card, by address (#the-moon) */
const view = $("#view"); let suit = new URLSearchParams(location.search).get("suit"), find = "", y = 0;
if (!SUITS[suit]) suit = "all";
const where = c => c.suit === "major" ? `Major Arcana, card ${c.mark}` : `${SUITS[c.suit].name}, the suit of ${SUITS[c.suit].element.toLowerCase()}`;

function results() {
  const words = find.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = c => { const t = `${c.name} ${c.kw} ${c.kwR} ${c.mark} ${SUITS[c.suit].name} ${c.see}`.toLowerCase(); return words.every(w => t.includes(w)); };
  const list = CARDS.filter(c => (suit === "all" || c.suit === suit) && hit(c));
  $("#count").textContent = list.length === 1 ? "1 card" : `${list.length} cards`;
  $("#list").innerHTML = list.length ? Object.keys(SUITS).filter(s => list.some(c => c.suit === s)).map(s => `<div class="group"><h2>${SUITS[s].name}</h2><p class="fine">${SUITS[s].about}</p></div><div class="grid">${list.filter(c => c.suit === s).map(c => `<a href="#${c.id}">${pic(c, { sizes: "(max-width:760px) 110px, 180px", alt: "" })}<b>${c.name}</b></a>`).join("")}</div>`).join("")
    : `<p class="lead" style="margin-bottom:3rem">No card matches “${esc(find)}”. Try a card name such as “moon”, or a feeling such as “hope”.</p>`;
}
function drawList() {
  document.title = "Tarot card meanings | Jyothsna Tarot";
  view.innerHTML = `<section class="band compact"><div class="inner"><p class="label">The 78 cards</p><h1>Tarot card meanings</h1>
    <div class="find"><label class="field"><span>Find a card</span><input id="q" type="search" placeholder="Name, feeling or picture: moon, hope, dog" value="${esc(find)}"></label><p class="fine" id="count" role="status" style="padding-bottom:.9rem"></p></div>
    <div class="chips" role="group" aria-label="Show" style="margin-bottom:2.5rem"><button class="chip" data-s="all">All</button>${Object.entries(SUITS).map(([k, s]) => `<button class="chip" data-s="${k}">${s.name}</button>`).join("")}</div>
    <div id="list"></div></div></section>`;
  marks(); results();
}
const marks = () => view.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.s === suit)));
function drawCard(c) {
  document.title = `${c.name} meaning | Jyothsna Tarot`;
  const i = CARDS.indexOf(c), prev = CARDS[(i + 77) % 78], next = CARDS[(i + 1) % 78];
  const row = (h, a, b, first) => `<div class="row${first ? " first" : ""}">${h}</div><p data-h="Upright">${esc(a)}</p><p data-h="Reversed">${esc(b)}</p>`;
  const cap = s => s[0].toUpperCase() + s.slice(1);
  view.innerHTML = `<section class="band compact" style="padding-top:1.5rem"><div class="inner"><a class="link" href="#" style="margin-bottom:1.5rem">All cards</a>
    <div class="card-top">${pic(c, { sizes: "300px", lazy: false })}<div><p class="fine">${where(c)}</p><h1 tabindex="-1">${c.name}</h1><p class="words">${esc(c.kw)}</p><p class="lead">${esc(c.see)}</p><p class="key">${esc(c.ask)}</p></div></div></div></section>
    <section class="band paper compact"><div class="inner"><p class="label">What it means</p><div class="two"><span class="head"></span><h3 class="head">Upright</h3><h3 class="head">Reversed</h3>${row("Key words", cap(c.kw), cap(c.kwR), true)}${row("Meaning", c.up, c.rev)}${row("Love", c.loveUp, c.loveRev)}${row("Work and money", c.workUp, c.workRev)}</div>
    <div class="pager"><a class="btn quiet" href="#${prev.id}" aria-label="Previous card: ${prev.name}">‹ ${prev.name}</a><a class="btn quiet" href="#${next.id}" aria-label="Next card: ${next.name}">${next.name} ›</a></div></div></section>`;
}
function route(first) {
  const c = byId[location.hash.slice(1)];
  if (c) { if ($("#list")) y = scrollY; drawCard(c); scrollTo({ top: 0, behavior: "instant" }); if (!first) $("h1", view).focus({ preventScroll: true }); }
  else { const back = !$("#list") && !first; drawList(); if (back) scrollTo({ top: y, behavior: "instant" }); }
}
view.addEventListener("input", e => { if (e.target.id === "q") { find = e.target.value; results(); } });
view.addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (b) { suit = b.dataset.s; marks(); results(); } });
addEventListener("hashchange", () => { if (location.hash !== "#main") route(); });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
route(true);
