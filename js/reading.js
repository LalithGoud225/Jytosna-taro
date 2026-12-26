/* A free reading: set up, choose the cards, turn them over */
const TOPICS = { all: "Anything", love: "Love", work: "Work and money" };
const NUMS = { 1: "beginnings", 2: "balance and choice", 3: "growth and working together", 4: "stability and rest", 5: "conflict and change", 6: "harmony and moving on", 7: "testing and reflection", 8: "movement and effort", 9: "nearly reaching the end", 10: "completion" };
const params = new URLSearchParams(location.search);
let spread = SPREADS[params.get("spread")] ? params.get("spread") : "three", topic = "all", deck = [], picks = [], open = new Set(), q = "", saved = false;
const places = () => SPREADS[spread].places, play = $("#play");

function drawSetup() {
  $("#layouts").innerHTML = Object.entries(SPREADS).map(([k, s]) => `<button type="button" class="layout" data-spread="${k}" aria-pressed="${k === spread}">${plan(k)}<h3>${s.name}</h3><p class="fine">${s.use}</p><b>${s.places.length === 1 ? "1 card" : s.places.length + " cards"}</b></button>`).join("");
  $("#topics").innerHTML = Object.entries(TOPICS).map(([k, t]) => `<button type="button" class="chip" data-topic="${k}" aria-pressed="${k === topic}">${t}</button>`).join("");
}
/* The table: every card at its place in the layout */
function table() {
  const p = places(), W = Math.max(...p.map(x => x[2])) + 1, H = Math.max(...p.map(x => x[3])) + 1, turned = picks.length === p.length;
  return `<div class="table" style="max-width:min(${Math.min(W * 172, 760)}px, max(420px, ${(80 * W / (H * 1.76)).toFixed(1)}vh));aspect-ratio:${W} / ${H * 1.76}">${p.map(([name, ask, x, y, t], i) => {
    const box = `left:${(x + 0.07) / W * 100}%;top:${(y + 0.04) / H * 100}%;width:${0.86 / W * 100}%;height:${0.843 / H * 100}%`, c = picks[i], cls = t ? " cross" : "";
    if (!c) return `<div class="slot empty${cls}${i === picks.length ? " next" : ""}" style="${box}"><span>${i + 1}</span></div>`;
    const on = open.has(i), card = byId[c[0]];
    return `<button type="button" class="slot${cls}${on ? " open" : ""}" style="${box}" data-turn="${i}"${turned ? "" : " disabled"} aria-label="${i + 1}. ${name}: ${on ? card.name + (c[1] ? ", reversed" : "") : "turn this card over"}"><i>${i + 1}</i><span class="flip"><span>${BACK}</span><span>${turned ? pic(card, { sizes: "160px", rev: c[1], alt: "", lazy: false }) : ""}</span></span></button>`; }).join("")}</div>`;
}
function drawPick() {
  const p = places(), n = picks.length, [name, ask] = p[n];
  $("#pickHead").innerHTML = `<div><h2 tabindex="-1">Card ${n + 1} of ${p.length}: ${name}</h2><p class="fine">${ask}</p></div><div class="btns"><button type="button" class="btn quiet" id="auto">Choose for me</button></div>`;
  $("#tableBox").innerHTML = table();
}
function startPick() {
  q = $("#question").value.trim(); picks = []; open = new Set(); saved = false;
  const revs = $("#revs").checked; deck = shuffled(CARDS).map(c => [c.id, revs && rand(2) === 1]);
  $("#setup").hidden = true; $("#result").hidden = true; $("#savedBand").hidden = true; play.hidden = false;
  play.innerHTML = `<div class="stage-head" id="pickHead"></div><div class="deck" role="group" aria-label="The deck, face down. Use the arrow keys to move.">${deck.map((_, i) => `<button type="button" data-card="${i}" tabindex="${i === 38 ? 0 : -1}" aria-label="Card ${i + 1} of 78">${BACK}</button>`).join("")}</div><div id="tableBox" style="margin-top:1.5rem"></div>`;
  drawPick(); play.scrollIntoView({ block: "start" }); const d = $(".deck"); d.scrollLeft = (d.scrollWidth - d.clientWidth) / 2; $("#pickHead h2").focus({ preventScroll: true });
}
function take(i) {
  const b = $(`[data-card="${i}"]`); if (!b || b.classList.contains("gone") || picks.length >= places().length) return;
  const had = document.activeElement === b; b.classList.add("gone"); b.tabIndex = -1; picks.push(deck[i]);
  if (picks.length === places().length) return startTurn();
  drawPick(); const all = [...document.querySelectorAll(".deck button:not(.gone)")], nx = all.find(x => +x.dataset.card > i) || all.at(-1); nx.tabIndex = 0; if (had) nx.focus();
}
function headTurn() {
  const left = picks.length - open.size;
  $("#turnHead").innerHTML = `<div><h2 tabindex="-1">${left === picks.length ? (left === 1 ? "Turn your card over" : "Turn the cards over") : left ? `${left} still face down` : esc(q || SPREADS[spread].name)}</h2><p class="fine">${left ? (q ? esc(q) : "Tap a card, one at a time.") : "Your reading is below."}</p></div><div class="btns">${left > 1 ? '<button type="button" class="btn quiet" id="all">Turn all</button>' : left ? "" : '<button type="button" class="btn quiet" id="again">New reading</button>'}</div>`;
}
function startTurn() {
  $("#setup").hidden = true; $("#savedBand").hidden = true; play.hidden = false;
  play.innerHTML = `<div class="stage-head" id="turnHead"></div><div id="tableBox">${table()}</div>`; $("#entries").innerHTML = places().map((_, i) => `<div id="e${i}"></div>`).join(""); $("#whole").innerHTML = "";
  headTurn(); play.scrollIntoView({ block: "start" }); $("#turnHead h2").focus({ preventScroll: true });
}
function entry(i) {
  const [id, rev] = picks[i], c = byId[id], [name, ask] = places()[i], t = topic === "all" ? "" : c[topic + (rev ? "Rev" : "Up")];
  return `<article class="entry">${pic(c, { sizes: "130px", rev, alt: "" })}<div><p class="place"><b>${i + 1}. ${name}.</b> ${ask}</p><h3>${c.name}${rev ? ", reversed" : ""}</h3><p class="words" style="margin:0">${esc(rev ? c.kwR : c.kw)}</p></div><div class="rest"><p>${esc(rev ? c.rev : c.up)}</p>${t ? `<p><b>${TOPICS[topic]}:</b> ${esc(t)}</p>` : ""}<a class="link" href="cards.html#${id}">More about this card</a></div></article>`;
}
function turn(i) {
  if (open.has(i)) { $("#e" + i).scrollIntoView({ block: "center" }); return; }
  open.add(i); const b = $(`[data-turn="${i}"]`), c = byId[picks[i][0]]; b.classList.add("open"); b.setAttribute("aria-label", `${i + 1}. ${places()[i][0]}: ${c.name}${picks[i][1] ? ", reversed" : ""}`);
  $("#result").hidden = false; $("#e" + i).innerHTML = entry(i); headTurn();
  if (open.size === picks.length) finish();
}
/* What the cards say together. Only things that can be counted. */
function together() {
  const cs = picks.map(([id, r]) => ({ ...byId[id], r })), n = cs.length, out = []; if (n < 3) return out;
  const maj = cs.filter(c => c.suit === "major").length, rev = cs.filter(c => c.r).length, courts = cs.filter(c => c.suit !== "major" && c.n > 10).length;
  if (maj / n >= 0.4) out.push(`${maj} of ${n} cards are Major Arcana. This is about a larger theme in your life, not only today’s worries.`);
  if (!maj) out.push("There are no Major Arcana cards. This is about daily life, and much of it is in your hands.");
  const by = Object.keys(SUITS).slice(1).map(s => [s, cs.filter(c => c.suit === s).length]).sort((a, b) => b[1] - a[1]);
  if (by[0][1] > 1 && by[0][1] > by[1][1]) out.push(`${SUITS[by[0][0]].name} appear most often (${by[0][1]}). The focus is on ${SUITS[by[0][0]].about.toLowerCase().replace(/\.$/, "")}.`);
  if (rev / n >= 0.6) out.push(`${rev} of ${n} cards are reversed. Something may be delayed, held back or still happening on the inside.`);
  if (!rev && $("#revs").checked) out.push("Every card is upright. The energy can move freely.");
  if (courts > 1) out.push(`${courts} court cards appear. Other people, or different sides of you, play an important part.`);
  const nums = {}; cs.forEach(c => { if (c.suit !== "major" && c.n < 11) nums[c.n] = (nums[c.n] || 0) + 1; });
  Object.entries(nums).filter(x => x[1] > 1).forEach(([k, v]) => out.push(`The number ${k} appears ${v === 2 ? "twice" : v + " times"}. It stands for ${NUMS[k]}.`));
  return out;
}
const asText = () => `My tarot reading (${SPREADS[spread].name})\n${q ? "Question: " + q + "\n" : ""}\n` + picks.map(([id, r], i) => `${places()[i][0]}: ${byId[id].name}${r ? " (reversed)" : ""}\n${r ? byId[id].rev : byId[id].up}`).join("\n\n");
function finish() {
  store.set("last", { spread, q, cards: picks }); const t = together(), last = byId[picks.at(-1)[0]];
  $("#whole").innerHTML = `<div class="whole"><h3>${t.length ? "The cards together" : "A question to take with you"}</h3>${t.length ? `<ul>${t.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<p class="key">${esc(last.ask)}</p></div>
    <div class="btns"><a class="btn" href="index.html?reading=1#book">Ask Jyothsna about this reading</a><button type="button" class="btn quiet" id="save"${saved ? " disabled" : ""}>${saved ? "Saved" : "Save this reading"}</button><a class="btn quiet" id="share" target="_blank" rel="noopener" href="${esc(waLink(asText(), ""))}">Share on WhatsApp</a></div>`;
}
function drawSaved() {
  const list = store.get("saved", []).filter(r => SPREADS[r.spread] && r.cards.every(c => byId[c[0]])); $("#savedBand").hidden = !list.length || !play.hidden;
  $("#saved").innerHTML = list.map(r => `<div><div><button type="button" class="link" data-open="${r.at}">${day(new Date(r.at))}: ${SPREADS[r.spread].name}</button><p>${esc(r.q || r.cards.slice(0, 3).map(c => byId[c[0]].name).join(", "))}</p></div><button type="button" class="chip" data-del="${r.at}" aria-label="Delete the reading from ${day(new Date(r.at))}">Delete</button></div>`).join("");
}
function reset() { play.hidden = true; $("#result").hidden = true; $("#setup").hidden = false; drawSetup(); drawSaved(); scrollTo({ top: 0, behavior: "instant" }); $("#shuffle").focus({ preventScroll: true }); }

document.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.spread) { spread = d.spread; document.querySelectorAll("[data-spread]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); }
  else if (d.topic) { topic = d.topic; document.querySelectorAll("[data-topic]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); }
  else if (b.id === "shuffle") startPick();
  else if (d.card) take(+d.card);
  else if (b.id === "auto") { const left = [...document.querySelectorAll(".deck button:not(.gone)")]; take(+left[rand(left.length)].dataset.card); }
  else if (d.turn) turn(+d.turn);
  else if (b.id === "all") { picks.forEach((_, i) => { if (!open.has(i)) turn(i); }); $("#turnHead h2").focus({ preventScroll: true }); }
  else if (b.id === "again") reset();
  else if (b.id === "save") { saved = store.set("saved", [{ at: Date.now(), spread, q, topic, cards: picks }, ...store.get("saved", [])].slice(0, 50)); b.textContent = saved ? "Saved" : "This browser can’t save"; b.disabled = true; }
  else if (d.open) { const r = store.get("saved", []).find(x => x.at === +d.open); if (r) { spread = r.spread; q = r.q; topic = r.topic; picks = r.cards; open = new Set(); saved = true; startTurn(); picks.forEach((_, i) => turn(i)); } }
  else if (d.del) { if (confirm("Delete this saved reading?")) { store.set("saved", store.get("saved", []).filter(x => x.at !== +d.del)); drawSaved(); } }
});
document.addEventListener("keydown", e => { const b = e.target.closest?.(".deck button"), step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!b || !step) return; e.preventDefault();
  const all = [...document.querySelectorAll(".deck button:not(.gone)")], nx = all[all.indexOf(b) + step]; if (nx) { b.tabIndex = -1; nx.tabIndex = 0; nx.focus(); } });
drawSetup(); drawSaved();
