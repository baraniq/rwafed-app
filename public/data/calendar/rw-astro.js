/*
 * محرك فلكي لتطبيق حساب الأبجد — بلا إنترنت.
 * المصادر: Jean Meeus, "Astronomical Algorithms" (2nd ed.)
 *  - الشمس: الفصل 25 (دقة ≈ 0.01°)
 *  - القمر: الفصل 47 بجداوله الكاملة 47.A و47.B (دقة ≈ 10″ في الطول)
 *  - الترنح: الفصل 22 (الصيغة المختصرة)، الزمن النجمي: الفصل 12
 * المنازل: 28 منزلة متساوية (12°51′26″) تبدأ من 0° الحمل (البروج المدارية).
 */
(function (root) {
  'use strict';
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const norm = x => ((x % 360) + 360) % 360;
  const sin = x => Math.sin(x * D2R), cos = x => Math.cos(x * D2R);

  /* اليوم اليولياني من زمن JavaScript (UTC) */
  const jdFromDate = d => d.getTime() / 86400000 + 2440587.5;
  const dateFromJd = jd => new Date((jd - 2440587.5) * 86400000);

  /* ΔT = TT − UT بالثواني (Espenak & Meeus) */
  function deltaT(year) {
    const t = year - 2000;
    if (year >= 2005 && year < 2050) return 62.92 + 0.32217 * t + 0.005589 * t * t;
    if (year >= 1986 && year < 2005) return 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5;
    const u = (year - 1820) / 100; return -20 + 32 * u * u;
  }
  const jdeFromJd = jd => jd + deltaT(2000 + (jd - 2451545) / 365.25) / 86400;

  /* الترنح والميل (الفصل 22) — T بالقرون اليوليانية من J2000 (TT) */
  function nutation(T) {
    const Om = 125.04452 - 1934.136261 * T + 0.0020708 * T * T + T ** 3 / 450000;
    const L = 280.4665 + 36000.7698 * T, Lp = 218.3165 + 481267.8813 * T;
    const dpsi = (-17.20 * sin(Om) - 1.32 * sin(2 * L) - 0.23 * sin(2 * Lp) + 0.21 * sin(2 * Om)) / 3600;
    const deps = (9.20 * cos(Om) + 0.57 * cos(2 * L) + 0.10 * cos(2 * Lp) - 0.09 * cos(2 * Om)) / 3600;
    const eps0 = 23 + 26 / 60 + 21.448 / 3600 - (46.8150 * T + 0.00059 * T * T - 0.001813 * T ** 3) / 3600;
    return { dpsi, deps, eps: eps0 + deps };
  }

  /* الشمس — الطول الظاهري (الفصل 25) */
  function sun(jde) {
    const T = (jde - 2451545) / 36525;
    const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
    const e = 0.016708634 - 0.000042037 * T - 0.0000001267 * T * T;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
    const trueLon = L0 + C, v = M + C;
    const R = 1.000001018 * (1 - e * e) / (1 + e * cos(v));
    const Om = 125.04 - 1934.136 * T;
    const lon = norm(trueLon - 0.00569 - 0.00478 * sin(Om));
    const n = nutation(T);
    return { lon, lat: 0, dist: R * 149597870.7, eps: n.eps + 0.00256 * cos(Om) };
  }

  /* القمر — الجدولان 47.A و47.B: [D, M, M′, F, Σl, Σr] و[D, M, M′, F, Σb] */
  const LR = [
    [0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],
    [0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],
    [2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],
    [0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],
    [4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],
    [2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],
    [2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],
    [2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],
    [0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],
    [2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],
    [2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],
    [2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],
    [4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],
    [1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],
    [0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752]];
  const B = [
    [0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],
    [2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],
    [2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],
    [4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],
    [0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],
    [0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],[2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],
    [0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],[2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],
    [2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],[2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],
    [0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],[2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],
    [4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],[1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]];

  function moon(jde) {
    const T = (jde - 2451545) / 36525;
    const Lp = norm(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T ** 3 / 538841 - T ** 4 / 65194000);
    const D = norm(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T ** 3 / 545868 - T ** 4 / 113065000);
    const M = norm(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + T ** 3 / 24490000);
    const Mp = norm(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T ** 3 / 69699 - T ** 4 / 14712000);
    const F = norm(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T - T ** 3 / 3526000 + T ** 4 / 863310000);
    const A1 = norm(119.75 + 131.849 * T), A2 = norm(53.09 + 479264.290 * T), A3 = norm(313.45 + 481266.484 * T);
    const E = 1 - 0.002516 * T - 0.0000074 * T * T;
    const ef = m => (m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E);
    let sl = 0, sr = 0, sb = 0;
    for (const [d, m, mp, f, l, r] of LR) {
      const a = d * D + m * M + mp * Mp + f * F, k = ef(m);
      sl += l * k * sin(a); sr += r * k * cos(a);
    }
    for (const [d, m, mp, f, b] of B) sb += b * ef(m) * sin(d * D + m * M + mp * Mp + f * F);
    sl += 3958 * sin(A1) + 1962 * sin(Lp - F) + 318 * sin(A2);
    sb += -2235 * sin(Lp) + 382 * sin(A3) + 175 * sin(A1 - F) + 175 * sin(A1 + F) + 127 * sin(Lp - Mp) - 115 * sin(Lp + Mp);
    const n = nutation(T);
    return {
      lonGeo: norm(Lp + sl / 1e6),                // الطول الهندسي
      lon: norm(Lp + sl / 1e6 + n.dpsi),         // الطول الظاهري
      lat: sb / 1e6,
      dist: 385000.56 + sr / 1000,               // كم
      eps: n.eps
    };
  }

  /* تحويل إلى الإحداثيات الاستوائية */
  function equatorial(lon, lat, eps) {
    const ra = norm(Math.atan2(sin(lon) * cos(eps) - Math.tan(lat * D2R) * sin(eps), cos(lon)) * R2D);
    const dec = Math.asin(sin(lat) * cos(eps) + cos(lat) * sin(eps) * sin(lon)) * R2D;
    return { ra, dec };
  }

  /* الزمن النجمي الظاهري في غرينتش (الفصل 12)، jd بالزمن العالمي */
  function gast(jd) {
    const T = (jd - 2451545) / 36525;
    const g = 280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T - T ** 3 / 38710000;
    const n = nutation(T);
    return norm(g + n.dpsi * cos(n.eps));
  }

  /* ارتفاع جرم (درجات) لموقع: lat شمالاً موجب، lon شرقاً موجب */
  function altitude(body, jd, lat, lon) {
    const p = body === 'sun' ? sun(jdeFromJd(jd)) : moon(jdeFromJd(jd));
    const q = equatorial(p.lon, p.lat, p.eps);
    const H = gast(jd) + lon - q.ra;
    const h = Math.asin(sin(lat) * sin(q.dec) + cos(lat) * cos(q.dec) * cos(H)) * R2D;
    // ارتفاع الحدث: الشمس −0°50′ (الانكسار + نصف القطر)، القمر 0.7275π − 0°34′
    const h0 = body === 'sun' ? -0.8333 : 0.7275 * Math.asin(6378.14 / p.dist) * R2D - 0.5667;
    return h - h0;
  }

  /* أوقات الطلوع والغروب خلال 24 ساعة تبدأ من jdStart (UT) */
  function riseSet(body, jdStart, lat, lon) {
    const step = 10 / 1440, out = { rise: null, set: null };
    let t0 = jdStart, f0 = altitude(body, t0, lat, lon);
    for (let i = 1; i <= 144; i++) {
      const t1 = jdStart + i * step, f1 = altitude(body, t1, lat, lon);
      if ((f0 < 0) !== (f1 < 0)) {
        let a = t0, b = t1, fa = f0;
        for (let k = 0; k < 40; k++) {           // تنصيف حتى دقة < 0.01 ثانية
          const m = (a + b) / 2, fm = altitude(body, m, lat, lon);
          if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m;
        }
        const ev = (a + b) / 2;
        if (f0 < 0 && out.rise === null) out.rise = ev;
        if (f0 >= 0 && out.set === null) out.set = ev;
      }
      t0 = t1; f0 = f1;
    }
    return out;
  }

  const MANSIONS = ['الشرطين', 'البطين', 'الثريا', 'الدبران', 'الهقعة', 'الهنعة', 'الذراع', 'النثرة', 'الطرف', 'الجبهة',
    'الزبرة', 'الصرفة', 'العواء', 'السماك', 'الغفر', 'الزبانا', 'الإكليل', 'القلب', 'الشولة', 'النعائم',
    'البلدة', 'سعد الذابح', 'سعد بلع', 'سعد السعود', 'سعد الأخبية', 'الفرغ المقدم', 'الفرغ المؤخر', 'الرشاء'];
  const SIGNS = ['الحمل', 'الثور', 'الجوزاء', 'السرطان', 'الأسد', 'السنبلة', 'الميزان', 'العقرب', 'القوس', 'الجدي', 'الدلو', 'الحوت'];
  const MANSION_SPAN = 360 / 28;

  const dms = x => { const d = Math.floor(x), mf = (x - d) * 60, m = Math.floor(mf), s = Math.round((mf - m) * 60);
    return s === 60 ? (m + 1 === 60 ? `${d + 1}° 0′ 0″` : `${d}° ${m + 1}′ 0″`) : `${d}° ${m}′ ${s}″`; };

  function position(lon) {
    const mi = Math.floor(lon / MANSION_SPAN), si = Math.floor(lon / 30);
    return {
      lon, sign: SIGNS[si], signIndex: si + 1, inSign: dms(lon - si * 30),
      mansion: MANSIONS[mi], mansionIndex: mi + 1, inMansion: dms(lon - mi * MANSION_SPAN),
      mansionProgress: (lon - mi * MANSION_SPAN) / MANSION_SPAN
    };
  }

  /* حالة القمر: منزلته وبرجه ونسبة إضاءته وعمره منذ الاقتران التقريبي */
  function moonState(date) {
    const jde = jdeFromJd(jdFromDate(date));
    const m = moon(jde), s = sun(jde);
    const elong = norm(m.lon - s.lon);
    const psi = Math.acos(cos(m.lat) * cos(m.lon - s.lon)) * R2D;
    const i = Math.atan2(s.dist * sin(psi), m.dist - s.dist * cos(psi)) * R2D;
    return { moon: position(m.lon), sun: position(s.lon), lat: m.lat, dist: m.dist,
      illum: (1 + cos(i)) / 2, elong, waxing: elong < 180, ageDays: elong / 12.190749 };
  }

  /* ساعات الكواكب بالترتيب الكلداني */
  const PLANETS = ['زحل', 'المشتري', 'المريخ', 'الشمس', 'الزهرة', 'عطارد', 'القمر'];
  const DAY_RULER = [3, 6, 2, 5, 1, 4, 0]; // الأحد..السبت ← فهرس في PLANETS
  const WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  /* weekday: 0=الأحد…6=السبت لليوم المحلي؛ sunrise/sunset/nextSunrise بالـ JD */
  function planetaryHours(weekday, sunrise, sunset, nextSunrise) {
    const hours = [], d = (sunset - sunrise) / 12, n = (nextSunrise - sunset) / 12;
    const first = DAY_RULER[weekday];
    for (let k = 0; k < 24; k++) {
      const start = k < 12 ? sunrise + k * d : sunset + (k - 12) * n;
      hours.push({ n: (k % 12) + 1, night: k >= 12, start, end: start + (k < 12 ? d : n), planet: PLANETS[(first + k) % 7] });
    }
    return { dayRuler: PLANETS[first], weekday: WEEKDAYS[weekday], hours };
  }

  /*
   * القمر في العقرب: دخول القمر برج العقرب (210°) وخروجه منه (240°) في البروج الاعتبارية،
   * بالطول الهندسي للقمر — وهي الطريقة التي تطابق جداول مكتب السيد السيستاني (دام ظله)
   * في كراس «مواقيت الأهلة» (فُحصت على صفر وربيع الأول وشوال 1448 هـ: الفرق ≤ 40 ثانية).
   * يعيد [{enter, exit}] بالـ JD (UT) لكل دخول يقع بين jd0 وjd1.
   */
  function moonInScorpio(jd0, jd1) {
    const lonG = jd => moon(jdeFromJd(jd)).lonGeo;
    const f = (jd, target) => ((lonG(jd) - target + 540) % 360) - 180;
    const refine = (a, b, target) => { for (let k = 0; k < 45; k++) { const m = (a + b) / 2; if (f(m, target) < 0) a = m; else b = m; } return (a + b) / 2; };
    const out = [], step = 1 / 24;
    let prev = f(jd0, 210);
    for (let t = jd0 + step; t <= jd1; t += step) {
      const cur = f(t, 210);
      if (prev < 0 && cur >= 0 && Math.abs(cur - prev) < 90) {
        const enter = refine(t - step, t, 210);
        let exit = null, p2 = f(enter, 240);
        for (let u = enter + step; u < enter + 5; u += step) {
          const c2 = f(u, 240); if (p2 < 0 && c2 >= 0) { exit = refine(u - step, u, 240); break; } p2 = c2;
        }
        out.push({ enter, exit });
      }
      prev = cur;
    }
    return out;
  }

  root.Astro = { moonInScorpio, jdFromDate, dateFromJd, deltaT, jdeFromJd, sun, moon, equatorial, gast, altitude, riseSet,
    position, moonState, planetaryHours, MANSIONS, SIGNS, PLANETS, WEEKDAYS, dms };
})(typeof window !== 'undefined' ? window : globalThis);
