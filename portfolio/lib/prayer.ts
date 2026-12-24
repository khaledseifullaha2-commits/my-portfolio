/** Dhaka prayer times. Karachi method, 18° Fajr and Isha, Hanafi Asr, as before. */
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const sin = (d: number) => Math.sin(rad(d));
const cos = (d: number) => Math.cos(rad(d));
const wrap = (a: number, b: number) => a - b * Math.floor(a / b);
const LAT = 23.8103, LNG = 90.4125, TZ = 6;

function sun(jd: number) {
  const D = jd - 2451545;
  const g = wrap(357.529 + 0.98560028 * D, 360), q = wrap(280.459 + 0.98564736 * D, 360);
  const L = wrap(q + 1.915 * sin(g) + 0.02 * sin(2 * g), 360), e = 23.439 - 0.00000036 * D;
  let eqt = q / 15 - wrap(deg(Math.atan2(cos(e) * sin(L), cos(L))) / 15, 24);
  if (eqt > 12) eqt -= 24;
  if (eqt < -12) eqt += 24;
  return { eqt, decl: deg(Math.asin(sin(e) * sin(L))) };
}

export function prayers(y: number, m: number, d: number) {
  const jd = Date.UTC(y, m - 1, d) / 864e5 + 2440587.5 - LNG / 360;
  const mid = (t: number) => 12 - sun(jd + t).eqt;
  const ang = (a: number, t: number, before = false) => {
    const dc = sun(jd + t).decl;
    const T = deg(Math.acos((-sin(a) - sin(dc) * sin(LAT)) / (cos(dc) * cos(LAT)))) / 15;
    return mid(t) + (before ? -T : T);
  };
  const dc = sun(jd + 13 / 24).decl;
  const asr = ang(-deg(Math.atan(1 / (2 + Math.tan(rad(Math.abs(LAT - dc)))))), 13 / 24);
  return ([["Fajr", ang(18, 5 / 24, true)], ["Dhuhr", mid(0.5) + 1 / 60], ["Asr", asr], ["Maghrib", ang(0.833, 0.75)], ["Isha", ang(18, 0.75)]] as [string, number][])
    .map(([name, h]) => ({ name, at: h + TZ - LNG / 15 }));
}

export function hm(h: number) {
  const t = Math.round(h * 60), H = Math.floor(t / 60) % 24;
  return `${((H + 11) % 12) + 1}:${String(t % 60).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`;
}
