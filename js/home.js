/* Tonight's moon */
{ const now = new Date(), m = moonAt(now), full = nextMoon(180, now), name = moonName(m);
  $("#moon").innerHTML = moonSVG(m);
  $("#tonight").textContent = `Tonight: ${name.toLowerCase()}, ${Math.round(m.lit * 100)}% lit.` + (name === "Full moon" ? "" : ` Next full moon: ${day(full)}.`); }

/* One card a day, kept until midnight */
function drawDaily(focus) {
  const t = store.get("today", null), c = t && t.date === today() && byId[t.id];
  $("#daily").innerHTML = c
    ? `<div class="drawn">${pic(c, { sizes: "230px", lazy: false })}<div><h2 tabindex="-1">${c.name}</h2><p class="words">${esc(c.kw)}</p></div><div class="long"><p>${esc(c.up)}</p><p class="key" style="margin:1.5rem 0">${esc(c.ask)}</p><div class="btns"><a class="btn quiet" href="cards.html#${c.id}">Read the full meaning</a></div><p class="fine" style="margin-top:1rem">A new card is waiting for you tomorrow.</p></div></div>`
    : `<div class="split"><div><h2>Turn one card</h2><p class="lead">Take a breath, think of the day ahead, and tap the card that draws you.</p></div><div class="pick">${[1, 2, 3].map(n => `<button type="button" aria-label="Turn card ${n}">${BACK}</button>`).join("")}</div></div>`;
  if (focus) $("#daily h2").focus({ preventScroll: true });
}
$("#daily").addEventListener("click", e => { if (!e.target.closest(".pick button")) return; store.set("today", { date: today(), id: CARDS[rand(78)].id }) ? drawDaily(true) : location.assign("reading.html?spread=one"); });
drawDaily();

/* Readings on offer */
const S = READER.services;
const COLS = [["time", "Time"], ["price", "Price"]].filter(([k]) => S.some(s => s[k]));   // shown only when filled in
$("#services").previousElementSibling.innerHTML = `<tr><th scope="col">Reading</th><th scope="col">What you get</th>${COLS.map(c => `<th scope="col">${c[1]}</th>`).join("")}<th scope="col"><span class="sr">Book</span></th></tr>`;
if (COLS.length < 2) $("#terms").hidden = false;
$("#services").innerHTML = S.map((s, i) => `<tr><td>${esc(s.name)}</td><td>${esc(s.what)}</td>${COLS.map(([k, h]) => `<td class="n" data-h="${h}">${esc(s[k] || "Ask")}</td>`).join("")}<td><a class="btn quiet" href="#book" data-service="${i}" aria-label="Book: ${esc(s.name)}">Book</a></td></tr>`).join("");
const form = $("#form");
form.service.innerHTML = S.map((s, i) => `<option value="${i}">${esc(s.name)}</option>`).join("") + '<option value="">I’m not sure yet</option>';
form.way.innerHTML = READER.ways.map(w => `<option>${esc(w)}</option>`).join("");
form.date.min = today();
$("#services").addEventListener("click", e => { const a = e.target.closest("[data-service]"); if (a) form.service.value = a.dataset.service; });
if (!digits(READER.whatsapp)) $("#bookNote").textContent = "In WhatsApp, choose Jyothsna from your contacts to send it.";

/* Coming from a free reading: put it in the question box */
if (new URLSearchParams(location.search).has("reading")) { const r = store.get("last", null), s = r && SPREADS[r.spread];
  if (s && r.cards.every(x => byId[x[0]])) { form.question.value = (r.q ? r.q + "\n\n" : "") + `My free reading (${s.name}):\n` + r.cards.map(([id, rev], i) => `${s.places[i][0]}: ${byId[id].name}${rev ? " (reversed)" : ""}`).join("\n");
    const i = S.findIndex(x => x.spread === r.spread); form.service.value = i < 0 ? "" : i; } }

form.addEventListener("submit", e => { e.preventDefault(); const f = form, s = S[f.service.value];
  const lines = ["Hello Jyothsna, I would like to book a tarot reading.", "", `Name: ${f.name.value.trim()}`, `Reading: ${s ? s.name : "Not sure yet"}`, `How: ${f.way.value}`];
  if (f.date.value) lines.push(`Day: ${day(new Date(f.date.value + "T12:00"))}`);
  if (f.question.value.trim()) lines.push("", "My question:", f.question.value.trim());
  window.open(waLink(lines.join("\n"), READER.whatsapp), "_blank", "noopener"); });

/* About appears once it is written in config.js */
if (READER.about) { $("#about").hidden = false; $("#aboutBox").innerHTML = (READER.photo ? `<img class="portrait" src="${esc(READER.photo)}" alt="Jyothsna">` : "") + `<div${READER.photo ? "" : ' style="grid-column:1/-1"'}><p class="label">About Jyothsna</p><h2>Jyothsna means moonlight</h2><p class="lead">${esc(READER.about).replace(/\n/g, "<br>")}</p></div>`; }

$("#layouts").innerHTML = Object.entries(SPREADS).map(([k, s]) => `<a class="layout" href="reading.html?spread=${k}">${plan(k)}<h3>${s.name}</h3><p class="fine">${s.use}</p><b>${s.places.length === 1 ? "1 card" : s.places.length + " cards"}</b></a>`).join("");
const FACE = { major: ["the-high-priestess", "the-sun"], wands: ["queen-of-wands", "ace-of-wands"], cups: ["two-of-cups", "ace-of-cups"], swords: ["queen-of-swords", "ace-of-swords"], pentacles: ["nine-of-pentacles", "ace-of-pentacles"] };
$("#suits").innerHTML = Object.entries(SUITS).map(([k, s]) => `<a href="cards.html?suit=${k}"><div class="stack">${FACE[k].map(id => pic(byId[id], { sizes: "160px", alt: "" })).join("")}</div><h3>${s.name}</h3><p class="fine">${s.about}</p></a>`).join("");
