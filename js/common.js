/* Small helpers shared by all pages */
const store = {
  get(k, d) { try { const v = localStorage.getItem("jt." + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("jt." + k, JSON.stringify(v)); return true; } catch { return false; } }
};
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const digits = s => String(s || "").replace(/\D/g, "");
/* With no number saved, WhatsApp opens and lets the person choose the contact */
const waLink = (text, num) => "https://wa.me/" + digits(num) + "?text=" + encodeURIComponent(text);
const day = d => d.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-"); };
/* Fair random number from 0 to n-1 */
const rand = n => { const a = new Uint32Array(1), top = Math.floor(2 ** 32 / n) * n; do crypto.getRandomValues(a); while (a[0] >= top); return a[0] % n; };
const shuffled = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const pic = (c, { sizes = "200px", rev = false, lazy = true, alt } = {}) =>
  `<img class="pic${rev ? " rev" : ""}" src="img/cards/${c.id}.webp" srcset="img/cards/s/${c.id}.webp 200w, img/cards/${c.id}.webp 464w" sizes="${sizes}" width="464" height="800" alt="${esc(alt ?? c.name + (rev ? ", reversed" : ""))}"${lazy ? ' loading="lazy"' : ""}>`;
const BACK = '<img class="pic" src="img/back.svg" width="464" height="800" alt="">';

/* Small drawing of a layout */
const plan = s => { const p = SPREADS[s].places, W = Math.max(...p.map(x => x[2])) + 1, H = Math.max(...p.map(x => x[3])) + 1, h = 1.72;
  return `<svg class="plan" viewBox="-0.1 -0.1 ${W + 0.2} ${H * h + 0.2}" aria-hidden="true">${p.map(([, , x, y, t]) => `<rect x="${x + 0.1}" y="${y * h + 0.1}" width=".8" height="${h - 0.24}"${t ? ` transform="rotate(90 ${x + 0.5} ${y * h + h / 2 - 0.02})"` : ""}/>`).join("")}</svg>`; };

/* Contact links in the footer, only those that are filled in */
{ const el = $("#contact"); if (el) { const r = READER, a = [];
  if (r.whatsapp) a.push(`<a href="${waLink("Hello Jyothsna, I would like to book a tarot reading.", r.whatsapp)}">WhatsApp</a>`);
  if (r.phone) a.push(`<a href="tel:+${digits(r.phone)}">${esc(r.phone)}</a>`);
  if (r.email) a.push(`<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>`);
  if (r.instagram) a.push(`<a href="https://www.instagram.com/${encodeURIComponent(r.instagram)}/">Instagram</a>`);
  if (r.city) a.push(`<span>${esc(r.city)}</span>`); if (r.hours) a.push(`<span>${esc(r.hours)}</span>`);
  el.innerHTML = a.join(""); el.hidden = !a.length; } }
document.addEventListener("click", e => { const m = $(".menu[open]"); if (m && (!m.contains(e.target) || e.target.closest("a"))) m.open = false; });
document.addEventListener("keydown", e => { const m = $(".menu[open]"); if (m && e.key === "Escape") { m.open = false; $("summary", m).focus(); } });
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
