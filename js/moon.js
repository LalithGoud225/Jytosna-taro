/* The real moon for any date (Meeus, "Astronomical Algorithms", chapter 48, short form) */
function moonAt(date) {
  const T = (date / 86400000 + 2440587.5 - 2451545) / 36525, r = Math.PI / 180, S = x => Math.sin(x * r);
  const D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, m = 134.9633964 + 477198.8675055 * T;
  const i = 180 - D - 6.289 * S(m) + 2.1 * S(M) - 1.274 * S(2 * D - m) - 0.658 * S(2 * D) - 0.214 * S(2 * m) - 0.11 * S(D);
  const age = (((180 - i) % 360) + 360) % 360;           // 0 new, 90 first quarter, 180 full, 270 last quarter
  return { age, lit: (1 - Math.cos(age * r)) / 2 };
}
const moonName = ({ age: a }) => a < 7 || a > 353 ? "New moon" : a < 83 ? "Waxing crescent" : a < 97 ? "First quarter" : a < 173 ? "Waxing gibbous" : a < 187 ? "Full moon" : a < 263 ? "Waning gibbous" : a < 277 ? "Last quarter" : "Waning crescent";
/* The next time the moon reaches the angle: 180 for full, 0 for new */
function nextMoon(angle, from) {
  const off = t => ((moonAt(new Date(t)).age - angle + 540) % 360) - 180, H = 3600000;
  for (let t = +from; t < +from + 31 * 24 * H; t += 6 * H) if (off(t) < 0 && off(t + 6 * H) >= 0 && off(t) > -90) { let a = t, b = t + 6 * H; while (b - a > 60000) { const c = (a + b) / 2; off(c) < 0 ? a = c : b = c; } return new Date(b); }
}
/* Lit side on the right while the moon grows, as seen from India */
function moonSVG({ age }) {
  const R = 50, k = Math.cos(age * Math.PI / 180), grow = age < 180, rx = Math.abs(k) * R;
  const d = `M50 0A50 50 0 0 ${grow ? 1 : 0} 50 100A${rx} 50 0 0 ${(k > 0) === grow ? 0 : 1} 50 0Z`;
  return `<svg class="moon" viewBox="-2 -2 104 104" aria-hidden="true"><defs><clipPath id="lit"><path d="${d}"/></clipPath></defs><circle class="dark" cx="50" cy="50" r="50"/><g clip-path="url(#lit)"><circle class="light" cx="50" cy="50" r="50"/><g class="sea"><ellipse cx="34" cy="30" rx="13" ry="11"/><ellipse cx="55" cy="26" rx="9" ry="8"/><ellipse cx="66" cy="38" rx="10" ry="8"/><ellipse cx="24" cy="50" rx="11" ry="17"/><ellipse cx="80" cy="34" rx="5" ry="7"/><ellipse cx="38" cy="66" rx="10" ry="7"/><ellipse cx="76" cy="52" rx="7" ry="9"/></g><circle class="spot" cx="46" cy="84" r="3"/><circle class="spot" cx="36" cy="46" r="2.200"/></g></svg>`;
}
