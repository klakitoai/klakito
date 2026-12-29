// Klakito canlı: imleci izler, sayfa açık kaldıkça erir, dokununca söylenir.
HARF['Â'] = [HARF.A[0], [...HARF.A[1], [[.20, -.12], [.34, -.27], [.48, -.12]]]];
const az = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = s => document.querySelector(s);
// Başlıklar kendi el yazısıyla
function yazilar() { document.querySelectorAll('[data-yazi]').forEach(e => { const c = e.querySelector('canvas'), L = e.dataset.yazi.split('|'), W = e.clientWidth, H = parseFloat(getComputedStyle(e).fontSize), d = Math.min(2, devicePixelRatio || 1); if (!W) return;
  const uz = t => [...t].reduce((a, k) => a + (k === ' ' ? .56 : HARF[k][0] + .235), 0), h = Math.min(H, ...L.map(t => W * .96 / uz(t))), sat = L.map(t => t.split(' ').map(t => ({ t, s: 0, e: .1 }))), yuk = h * (1.5 * L.length + .1); c.width = W * d; c.height = yuk * d; c.style.height = yuk + 'px'; const x = c.getContext('2d'); x.scale(d, d);
  L.forEach((t, i) => { const g = (uz(t) - .235) * h; yaziBas(x, yaziDiz([sat[i]], e.dataset.hiza === 'orta' ? W / 2 : g / 2 + h * .1, h * (.3 + 1.5 * i), h, W, .15).L, 9, 1, 0); }); }); }
const G = 760, Y = 940, sahne = $('#c'), SOZ = ['Ne var?', 'Elin sıcak.', 'Dokunma, eriyorum.', 'Bunu da mı tıkladın?', 'Tamam, izliyorum.', 'Buzluğu kapatır mısın?'];
let hed = [0, 0], bak = [0, 0], kirpT = 2.2, dokT = -9, soz = -1, t0 = performance.now(), sonKare = -1, gor = true, olcek = 1;
const imlec = e => { const r = sahne.getBoundingClientRect(), cx = r.left + r.width * .5, cy = r.top + r.height * .5; hed = [clamp((e.clientX - cx) / (innerWidth * .5), -1, 1), clamp((e.clientY - cy) / (innerHeight * .5), -1, 1)]; };
function ciz6(t, zorla) { const x = sahne.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, sahne.width, sahne.height); x.scale(olcek, olcek);
  bak = bak.map((b, i) => lerp(b, hed[i], .22)); const eri = 1 - Math.exp(-t / 150), kiz = clamp(1 - (t - dokT) / 1.6), n = az ? 0 : 1.8 * Math.sin(t * 1.5), sars = kiz > 0 ? Math.sin((t - dokT) * 22) * 4 * kiz ** 2 : 0;
  if (t > kirpT + .4) kirpT = t + 2.6 + 2.6 * Math.random();
  buzCiz(x, 380, 860, 1.12, { su: 1 + .85 * eri, erime: .1 + .85 * eri, kafa: { yaw: 25 + 13 * bak[0], pitch: 12 + 6 * bak[1], roll: 3 + .8 * Math.sin(t * .8) + sars, dy: n + 34 * eri },
    uzak: { el: [222, -256 + n], jest: 'gevsek', elAci: rad(92), yon: -1, ayna: 0 }, yakin: { el: [-222, -258 + n], jest: 'gevsek', elAci: rad(88), ayna: 1, yon: 1 },
    yuz: { ac: [.42 + .12 * kiz, .46 + .16 * kiz], bebek: [6 + 18 * bak[0], 3 + 13 * bak[1]], kas: [[-82 + 12 * kiz, .04 + .16 * kiz, 3], [-88 - 14 * kiz, .02, 3 + 5 * kiz]], agiz: kiz > .35 ? { ...D6, w: 20 + 8 * Math.abs(Math.sin(t * 13)), ac: 9 * Math.abs(Math.sin(t * 13)) } : D6, kirp: az ? 0 : kirpma(t, [kirpT]) } }, az ? 0 : Math.floor(t * 3.75)); }
const say = $('#sure'), yaz1 = t => { const s = Math.floor(t); say.textContent = s < 60 ? `${s} saniyedir eriyor` : `${Math.floor(s / 60)} dakika ${s % 60} saniyedir eriyor`; };
let hiz = 15, sure = 0, sonSn = -1; // çizim ağır gelirse kare hızı düşer
function dongu(z) { const t = (z - t0) / 1000, k = Math.floor(t * hiz); if (gor && k !== sonKare) { sonKare = k; const a = performance.now(); ciz6(t); sure = lerp(sure, performance.now() - a, .1); hiz = sure > 45 ? 6 : sure > 24 ? 10 : 15; sahne.dataset.ms = sure.toFixed(1); if (Math.floor(t) !== sonSn) { sonSn = Math.floor(t); yaz1(t); } } requestAnimationFrame(dongu); }
function boyut() { const w = sahne.clientWidth, d = Math.min(1.6, devicePixelRatio || 1); olcek = w * d / G; sahne.width = Math.round(w * d); sahne.height = Math.round(w * d * Y / G); yazilar(); ciz6((performance.now() - t0) / 1000); }
addEventListener('pointermove', imlec, { passive: true }); addEventListener('pointerdown', imlec, { passive: true }); let bz; addEventListener('resize', () => { clearTimeout(bz); bz = setTimeout(boyut, 120); });
$('#kup').addEventListener('click', () => { dokT = (performance.now() - t0) / 1000; soz = (soz + 1) % SOZ.length; const b = $('#soz'); b.textContent = SOZ[soz]; b.classList.add('ac'); clearTimeout(b.z); b.z = setTimeout(() => b.classList.remove('ac'), 2400); if (az) ciz6(dokT); });
new IntersectionObserver(e => { gor = e[0].isIntersecting; }).observe(sahne);
boyut(); document.documentElement.classList.add('hazir'); if (az) { yaz1(0); setInterval(() => yaz1((performance.now() - t0) / 1000), 1000); } else requestAnimationFrame(dongu);
