/* Erzeugt mit tools/sandbild-bauen.mjs aus wallpaper/kern/. Nie von Hand ändern. */
/* ELANUM Hintergrund: zeichnet Sand und Zeichen mit WebGL in ein Canvas.
   Dieselben Shader laufen in der Android-App. bauen.mjs setzt Shader und Logo ein. */
window.ElanumSandBauen = function (canvas, QUELLE) {
  'use strict';
  var gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: !!QUELLE.halten });
  if (!gl) return null;
  var w = { style: 1, aufart: 1, ton: 0, intensity: .5, fps: 30, paused: false, ruhig: false, dpr: 0, size: 1, x: .5, y: .42, tempo: 1, ohne: false };
  // tempo: 1 volle Bewegung, 0 steht still. ohne: nur Sand, das Zeichen liegt links oben ausserhalb des Bilds.
  // Wischen: Versatz des Zeichens in CSS-Pixeln, sein Tempo und sein Ziel. Dieselben Werte stehen in Wischen.kt.
  var zug = { x: 0, y: 0, vx: 0, vy: 0, zx: 0, zy: 0, fest: false };
  var DAUER = [4.2, 9, 4.2], auf = 0, t = QUELLE.t || 0, letzt = 0, bild = 0, da = false, prog, tex, fbo, fw = 0, fh = 0, px = 1;
  function shader(art, text) {
    var s = gl.createShader(art); gl.shaderSource(s, text); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function programm(frag) {
    var p = gl.createProgram(), u = {};
    gl.attachShader(p, shader(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, frag));
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    ['u_relief', 'u_logo', 'u_form', 'u_res', 'u_c', 'u_zug', 'u_r', 'u_px', 'u_t', 'u_int', 'u_style', 'u_ton', 'u_auf', 'u_aufart'].forEach(function (n) { u[n] = gl.getUniformLocation(p, n); });
    return { p: p, u: u };
  }
  function textur(filter) {
    var x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return x;
  }
  // form: oben Form und Körper, unten der Ablauf. Im Web kommt der untere Teil als eigenes, kleineres Bild (ablauf).
  var logo = new Image(), form = new Image(), ablauf = QUELLE.ablauf ? new Image() : null;
  function start() {
    prog = [programm(QUELLE.relief), programm(QUELLE.bild)];
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    tex = [textur(gl.LINEAR), textur(gl.LINEAR_MIPMAP_LINEAR)];
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, logo); gl.generateMipmap(gl.TEXTURE_2D);
    // Höhen und Linien des Zeichens: reine Werte, darum ohne Farbraum
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    tex.push(textur(gl.LINEAR));
    if (ablauf) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1024, 1024, 0, gl.RGB, gl.UNSIGNED_BYTE, null);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGB, gl.UNSIGNED_BYTE, form); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 512, gl.RGB, gl.UNSIGNED_BYTE, ablauf);
    } else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, form);
    fbo = gl.createFramebuffer(); fw = fh = 0; da = true;
  }
  function gang(i, b, h) {
    var g = prog[i], r = (canvas.height >= canvas.width ? .27 * b : .2 * h) * w.size, teil = b / canvas.width, rand = 1.06 * r;
    // x und y gehen von Rand zu Rand, das Zeichen bleibt ganz im Bild.
    var cx = rand + (b - 2 * rand) * w.x + zug.x * px * teil, cy = h - rand - (h - 2 * rand) * w.y - zug.y * px * teil;
    if (w.ohne) { cx = -1.3 * r; cy = h + .4 * r; }
    gl.useProgram(g.p); gl.viewport(0, 0, b, h);
    gl.uniform2f(g.u.u_res, b, h); gl.uniform2f(g.u.u_c, cx, cy); gl.uniform2f(g.u.u_zug, zug.x * px * teil / r, -zug.y * px * teil / r); gl.uniform1f(g.u.u_r, r);
    gl.uniform1f(g.u.u_px, px * teil); gl.uniform1f(g.u.u_t, t); gl.uniform1f(g.u.u_int, w.intensity);
    gl.uniform1f(g.u.u_style, w.style); gl.uniform1f(g.u.u_auf, w.ruhig ? 1 : auf); gl.uniform1f(g.u.u_aufart, w.aufart); gl.uniform1f(g.u.u_ton, w.ton);
    gl.uniform1i(g.u.u_relief, 0); gl.uniform1i(g.u.u_logo, 1); gl.uniform1i(g.u.u_form, 2);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function malen() {
    if (!da || gl.isContextLost()) return;
    px = w.dpr || Math.min(window.devicePixelRatio || 1, 2);
    var b = Math.max(2, Math.round(canvas.clientWidth * px)), h = Math.max(2, Math.round(canvas.clientHeight * px));
    if (canvas.width !== b || canvas.height !== h) { canvas.width = b; canvas.height = h; }
    var hb = Math.ceil(b / 2), hh = Math.ceil(h / 2);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tex[2]);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[0]);
    if (hb !== fw || hh !== fh) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, hb, hh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex[0], 0);
      fw = hb; fh = hh;
    }
    gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gang(0, hb, hh);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, tex[0]);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[1]); gang(1, b, h);
  }
  function lebt() { return zug.fest || Math.abs(zug.x) + Math.abs(zug.y) > .3 || Math.abs(zug.vx) + Math.abs(zug.vy) > 3; }
  // Feder: Unter dem Finger folgt das Zeichen rasch, danach gleitet es an seinen Platz zurück.
  function federn(dt) {
    var o = zug.fest ? 20 : 6.5, d = zug.fest ? 1 : .86, n = Math.ceil(dt * 120), s = dt / n;
    if (!lebt()) { zug.x = zug.y = zug.vx = zug.vy = 0; return; }
    while (n--) {
      zug.vx += (o * o * (zug.zx - zug.x) - 2 * d * o * zug.vx) * s; zug.x += zug.vx * s;
      zug.vy += (o * o * (zug.zy - zug.y) - 2 * d * o * zug.vy) * s; zug.y += zug.vy * s;
    }
  }
  function lauf(jetzt) {
    bild = 0; if (w.paused) return;
    bild = requestAnimationFrame(lauf);
    var dt = (jetzt - letzt) / 1000; if (dt < 1 / (lebt() ? Math.max(w.fps, 60) : w.fps) - .004) return;
    letzt = jetzt; dt = Math.min(dt, .1); federn(dt); auf = Math.min(1, auf + dt / DAUER[w.aufart]); t = (t + dt * w.tempo * (.35 + 1.3 * w.intensity)) % 600; malen();
  }
  function weiter() { if (!w.paused && !bild && da) { letzt = performance.now(); bild = requestAnimationFrame(lauf); } }
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); da = false; });
  canvas.addEventListener('webglcontextrestored', function () { start(); malen(); weiter(); });
  function groesse() { if (w.paused) malen(); }
  window.addEventListener('resize', groesse);
  var api = {
    set: function (neu) { for (var k in neu) if (k in w) w[k] = neu[k]; if (w.ruhig) { auf = 1; zug.x = zug.y = zug.vx = zug.vy = zug.zx = zug.zy = 0; zug.fest = false; } if (w.paused && bild) { cancelAnimationFrame(bild); bild = 0; } malen(); weiter(); },
    /* Spielt den Aufbau des Zeichens ab. Danach läuft die stetige Bewegung weiter. */
    aufbau: function () { auf = 0; malen(); weiter(); },
    /* Weg des Fingers seit dem Aufsetzen, in CSS-Pixeln. Ohne Werte: losgelassen. */
    wischen: function (dx, dy) {
      var weit = .3 * canvas.clientWidth, hoch = .1 * canvas.clientHeight;
      zug.fest = dx !== undefined && !w.ruhig; zug.zx = zug.fest ? weit * Math.tanh(.55 * dx / weit) : 0; zug.zy = zug.fest ? hoch * Math.tanh(.3 * dy / hoch) : 0;
    },
    zug: function (x, y) { zug.x = x; zug.y = y; malen(); },
    /* Tempo des Sands, 0 bis 1, ohne neu zu zeichnen */
    tempo: function (x) { w.tempo = x; },
    /* Überspringt den Aufbau */
    fertig: function () { auf = 1; malen(); weiter(); },
    /* Wie weit der Aufbau ist, 0 bis 1 */
    stand: function () { return auf; },
    /* Gibt Bildtakt und Grafikspeicher frei. Danach ist das Canvas verbraucht. */
    ende: function () {
      w.paused = true; da = false; cancelAnimationFrame(bild); bild = 0; window.removeEventListener('resize', groesse);
      var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    },
    zeit: function (s, a) { t = s; auf = a === undefined ? 1 : a; malen(); },
    bereit: new Promise(function (ok, nein) {
      var bilder = [logo, form].concat(ablauf || []), n = bilder.length;
      bilder.forEach(function (b) { b.crossOrigin = 'anonymous'; b.onerror = nein; b.onload = function () { if (--n) return; try { start(); malen(); weiter(); ok(api); } catch (e) { nein(e); } }; });
    })
  };
  if (ablauf) ablauf.src = QUELLE.ablauf;
  logo.src = QUELLE.logo; form.src = QUELLE.form;
  return api;
};
window.ElanumSandShader = {"relief":"precision highp float;\nuniform sampler2D u_form;\nuniform vec2 u_res, u_c, u_zug;\nuniform float u_r, u_t, u_int, u_style, u_auf, u_aufart;\nconst float TAU = 6.2831853, W = TAU / 600., RING = .24059;\nconst vec2 LICHT = vec2(-.62, .78);\nvec2 h2(vec2 v){ vec3 q = fract(v.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy) * 2. - 1.; }\nfloat gn(vec2 v){\nvec2 i = floor(v), g = fract(v), s = g * g * g * (g * (g * 6. - 15.) + 10.), e = vec2(1, 0);\nreturn 1.5 * mix(mix(dot(h2(i), g), dot(h2(i + e), g - e), s.x), mix(dot(h2(i + e.yx), g - e.yx), dot(h2(i + 1.), g - 1.), s.x), s.y);\n}\nfloat st(float a, float b, float x){ float y = clamp((x - a) / (b - a), 0., 1.); return y * y * (3. - 2. * y); }\nvec2 wind(float weit, float ab){ return weit * vec2(cos(W * u_t + ab), sin(W * u_t + ab)) + 31.; }\nfloat kamm(float p){ float c = .5 + .5 * cos(TAU * p); return c * (.55 + .45 * c); }\nvoid kreis(vec2 q, vec3 o, float i, inout vec3 k){\nvec2 m = q - o.xy; float d = length(m) - o.z, x = d / .024;\nfloat weg = st(.02 + i * .06, .25 + i * .06, u_auf) * 1.06, wo = fract(atan(m.y, m.x) / TAU + .29 * i);\nfloat da = st(weg, weg - .05, wo) * mix(st(.0, .05, wo), 1., st(.92, 1.05, weg)), rille = exp(-x * x) * da;\nk.x += (-rille + .55 * exp(-(abs(x) - 1.9) * (abs(x) - 1.9)) * da) * .024;\nk.y = max(k.y, rille); k.z = max(k.z, da * (1. - min(1., abs(d) / .42)));\n}\nvec3 kreise(vec2 q){\nvec3 k = vec3(0.);\nkreis(q, vec3(-0.2030, -0.0428, 0.2662), 0., k);\nkreis(q, vec3(-0.0828, -0.1838, 0.4308), 1., k);\nkreis(q, vec3(-0.1514, -0.0023, 0.4859), 2., k);\nkreis(q, vec3(0.6965, 0.3233, 0.3387), 3., k);\nkreis(q, vec3(0.0000, 0.0000, 1.0000), 4., k);\nreturn k;\n}\nvec3 form(vec2 q){ return length(q) < 1.04 ? texture2D(u_form, .5 * clamp(vec2(.50068 + q.x * .47973, .50132 - q.y * .47973), .002, .998)).rgb : vec3(0.); }\nvec3 ablaufbild(vec2 q, float k){ vec2 c = clamp(vec2(q.x, -q.y) / 3.2 + .5, .006, .994); return texture2D(u_form, vec2((mod(k, 8.) + c.x) / 8., .5 + (floor(k / 8.) + c.y) / 8.)).rgb; }\nvec3 ablauf(vec2 q){ float k = clamp(32. * (1. - pow(1. - min(1., u_auf / .97), 1.6)) - 1., 0., 30.999); return mix(ablaufbild(q, floor(k)), ablaufbild(q, floor(k) + 1.), fract(k)); }\nfloat rund(float a, float k, vec2 o){ return mix(gn(vec2(a * k, 0.) + o), gn(vec2((a - TAU) * k, 0.) + o), st(2.6, 3.1416, a)); }\nvec3 sand(vec2 q){\nfloat r = max(length(q), .2), nah = st(.98, 1.3, r);\nvec2 n = q / r;\nfloat duene = .16 * gn(q * .55 + wind(7., 0.)) + .05 * gn(q * 1.5 + wind(11., 2.));\nfloat h = 0., f = 0., a = atan(q.y, q.x);\nfloat ring = u_aufart > .5 && u_aufart < 1.5 ? st(.5, 1.12, u_auf) : st(.3, 1.08, u_auf), lauf = .9 + 9. * pow(ring, 1.6), da = st(lauf, lauf - 1.1, r);\nif (u_style < .5) {\nfloat rr = r * (1. + .085 * st(1., 2.4, r) * gn(q * .8 + wind(9., 1.)) + .05 * gn(n * 1.5 + wind(5., 4.)));\nfloat k = kamm(log(rr) / RING - u_t * 78. / 600.);\nh = .05 * pow(r, .8) * k * (.62 + .6 * gn(q * .42 + wind(8., 3.))) * mix(1., .5, st(1.6, 5., r));\nf = .62 * st(.3, .02, k) * st(.08, .42, rund(a, 1.3, vec2(0., log(r) * 2.2) + wind(6., 2.))) * st(5., 2., r);\n} else {\nfloat rr = r * (1. + .06 * gn(q * .75 + wind(9., 2.)) * st(1., 2., r));\nfloat k = kamm(log(rr) / RING * .62 - 2. * a / TAU - u_t * 60. / 600.);\nh = .078 * pow(r, .8) * k * mix(1., .45, st(1.8, 5., r)) * (.75 + .45 * gn(q * .5 + wind(8., 3.)));\nf = .68 * st(.42, .03, k) * st(3.3, .9, r) * (.6 + .9 * gn(q * .7 + wind(12., 1.)));\n}\nh *= nah * da; f *= da * st(.96, 1.04, r);\nfloat huegel = 0., rand = 0.;\nif (u_auf < 1. && u_aufart < .5) {\nvec3 k = kreise(q); float zu = st(.74, .52, u_auf);\nhuegel = k.x * zu; f = max(f, .95 * k.y * zu); rand = k.z;\n} else if (u_auf < 1. && u_aufart < 1.5) {\nfloat mr = length(q), rutscht = ablauf(q).b;\nhuegel = .005 * rutscht * (rund(a, 9., vec2(0., mr * 3.2 - u_auf * 26.)) + .6 * rund(a, 21., vec2(5., 5. + mr * 6. - u_auf * 50.)));\n} else if (u_auf < 1.) {\nvec3 m = form(q); float lauf2 = st(0., .62, u_auf) * 1.1;\nfloat durch = max(st(m.z, m.z + .2, lauf2) * st(.5, .95, m.y), st(.3, .6, u_auf)), x = (1. - m.y) / .07;\nhuegel = (.17 * m.x * st(1.02, .95, length(q)) * durch - .014 * exp(-x * x) * st(m.z, m.z + .02, lauf2)) * st(.98, .7, u_auf);\n}\n{ float x = (length(q) - 1.07) / .075; huegel += .022 * exp(-x * x) * st(u_aufart > .5 && u_aufart < 1.5 ? .84 : .6, .99, u_auf) * (1. + .5 * gn(n * 3. + 8.)); }\nreturn vec3((h + duene * .55) * mix(.35, 1.25, u_int) + huegel, f, rand);\n}\nvoid main(){\nvec2 q = (gl_FragCoord.xy - u_c) / u_r;\nq += u_zug * st(1.15, 5., length(q));\nconst float E = .016;\nvec3 a = sand(q), b = sand(q + LICHT * E);\nfloat L = (a.x - b.x) / E;\nif (u_auf < 1. && u_aufart > .5 && u_aufart < 1.5) { float l = ablauf(q).r - .5; L += st(.0, .04, u_auf) * (l > 0. ? .62 : .95) * l; }\ngl_FragColor = vec4(clamp(.5 + .9 * L, 0., 1.), clamp(a.y * mix(.5, 1.25, u_int), 0., 1.), a.z, 1.);\n}","bild":"precision highp float;\nuniform sampler2D u_relief, u_logo, u_form;\nuniform vec2 u_res, u_c, u_zug;\nuniform float u_r, u_px, u_t, u_int, u_style, u_ton, u_auf, u_aufart;\nconst float TAU = 6.2831853;\nfloat h1(vec2 v){ vec3 q = fract(vec3(v.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\nvec2 h2(vec2 v){ vec3 q = fract(v.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy) * 2. - 1.; }\nfloat gn(vec2 v){\nvec2 i = floor(v), g = fract(v), s = g * g * (3. - 2. * g), e = vec2(1, 0);\nreturn 1.5 * mix(mix(dot(h2(i), g), dot(h2(i + e), g - e), s.x), mix(dot(h2(i + e.yx), g - e.yx), dot(h2(i + 1.), g - 1.), s.x), s.y);\n}\nfloat st(float a, float b, float x){ float y = clamp((x - a) / (b - a), 0., 1.); return y * y * (3. - 2. * y); }\nvec3 wahl(vec3 hell, vec3 tinte){ return u_ton < .5 ? hell : tinte; }\nvec2 ort(vec2 q){ return vec2(.50068 + q.x * .47973, .50132 - q.y * .47973); }\nvec3 in_hsv(vec3 c){\nvec4 k = vec4(0., -1. / 3., 2. / 3., -1.), p = mix(vec4(c.bg, k.wz), vec4(c.gb, k.xy), step(c.b, c.g)), q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));\nfloat d = q.x - min(q.w, q.y); return vec3(abs(q.z + (q.w - q.y) / (6. * d + .001)), d / (q.x + .001), q.x);\n}\nvec3 aus_hsv(vec3 c){ vec3 p = abs(fract(c.xxx + vec3(1., 2. / 3., 1. / 3.)) * 6. - 3.); return c.z * mix(vec3(1.), clamp(p - 1., 0., 1.), c.y); }\nvec3 wandern(vec3 c, float weg){\nvec3 h = in_hsv(c); float a = h.x < .32 ? h.x + 1. : h.x, u = clamp((a - .555) / .52, 0., 1.);\nreturn aus_hsv(vec3(fract(a + .26 * (cos(3.14159 * u) - cos(3.14159 * (u + weg)))), h.y, h.z));\n}\nvec2 blatt(vec2 q){ return .5 * clamp(ort(q), .002, .998); }\nfloat hoehe(vec2 q){ return texture2D(u_form, blatt(q)).r; }\nvec3 stein(vec2 q){ return texture2D(u_form, blatt(q) + vec2(.5, 0.)).rgb; }\nvec3 ablaufbild(vec2 q, float k){ vec2 c = clamp(vec2(q.x, -q.y) / 3.2 + .5, .006, .994); return texture2D(u_form, vec2((mod(k, 8.) + c.x) / 8., .5 + (floor(k / 8.) + c.y) / 8.)).rgb; }\nvec3 ablauf(vec2 q){ float k = clamp(32. * (1. - pow(1. - min(1., u_auf / .97), 1.6)) - 1., 0., 30.999); return mix(ablaufbild(q, floor(k)), ablaufbild(q, floor(k) + 1.), fract(k)); }\n#define LAMPE (vec3(-1.7, 2.1, 2.3) - vec3(u_zug, 0.))\nfloat kegel(vec3 ort3){\nfloat w = -TAU * u_t * 30. / 600. + 2.2; vec2 z = .6 * vec2(cos(w), sin(w));\nvec3 ziel = normalize(vec3(z, sqrt(1. - dot(z, z))) - LAMPE), weg = ort3 - LAMPE;\nreturn st(.9868, .9962, dot(normalize(weg), ziel)) * 11.5 / dot(weg, weg);\n}\nfloat frei_zum_licht(vec2 q, float h, vec3 l){\nfloat zu = 0., lang = max(length(l.xy), .05); vec2 d = l.xy / lang;\nfor (int i = 1; i < 6; i++) { float w = .04 * float(i); zu = max(zu, hoehe(q + d * w) - h - w * (.5 + 1.1 * l.z / lang)); }\nreturn 1. - st(-.03, .26, zu);\n}\nvec2 bahn(vec2 m, float g){\nfloat k = floor(length(m) / g), zahl = floor(TAU * (k + .5));\nfloat tempo = floor(3. + 2.5 * h1(vec2(k, 4.7)) + 90. * g / u_r * 14. / (1. + k * g / u_r));\nfloat w = fract(atan(m.y, m.x) / TAU + tempo * u_t / 600. + h1(vec2(k, 9.3))) * zahl, z = floor(w);\nreturn vec2(h1(vec2(z, k)), st(.62, .3, length(vec2(fract(w) - .5, fract(length(m) / g) - .5))));\n}\nvec2 reiter(vec2 q, float r, float a, float viele, float raus, float rum, float menge){\nfloat je = viele / TAU; vec2 v = vec2(a / TAU * viele + rum * u_t / 600., log(r) * je - raus * u_t / 600.);\nvec2 z = floor(v), d = fract(v) - .5; vec2 id = vec2(mod(z.x, viele), mod(z.y, raus));\nfloat w = h1(id + 5.3), s = h1(id + 41.9), dreh = TAU * (s + floor(60. + 90. * h1(id + 17.)) * u_t / 600.);\nd -= .28 * vec2(sin(TAU * w + floor(20. + 20. * s) * TAU * u_t / 600.), cos(TAU * s + floor(16. + 20. * w) * TAU * u_t / 600.));\nfloat mass = TAU / viele * r * u_r, gross = max(1., u_px * (.62 + .75 * s * s));\nfloat da = step(1. - menge, w), licht = .45 + .55 * pow(.5 + .5 * cos(dreh), 4.);\nvec2 n = q / r, sch = vec2(dot(vec2(.62, -.78), vec2(-n.y, n.x)), dot(vec2(.62, -.78), n)) * gross * 1.1;\nreturn vec2(st(gross, gross * .45, length(d * mass)) * licht, st(gross * 1.3, gross * .3, length(d * mass - sch))) * da;\n}\nvec3 sandfarbe(vec2 q){\nfloat l = (texture2D(u_relief, clamp((q * u_r + u_c) / u_res, 0., 1.)).r - .5) / .9;\nvec3 m = wahl(vec3(.975, .92, .82), vec3(.11, .25, .27));\nreturn l > 0. ? mix(m, wahl(vec3(1., .988, .953), vec3(.45, .62, .64)), min(1., l * 2.2)) : mix(m, wahl(vec3(.62, .47, .29), vec3(.012, .07, .09)), min(1., -l * 1.5));\n}\nvec3 himmel(vec3 R){\nfloat w = TAU * u_t / 600.;\nvec2 f = normalize(R + vec3(0., 0., 1.001)).xy + .14 * u_zug;\nvec2 g = vec2(.73 * (atan(f.y, -f.x) - .87 - .07 * sin(8. * w)), length(f) - .73 - .03 * cos(6. * w));\nfloat fenster = st(.155, .125, abs(g.x)) * st(.1, .07, abs(g.y));\nvec2 k = R.xy / (.35 + max(R.z, 0.)) - vec2(.95 + .1 * cos(10. * w), -.85);\nfloat kante = st(.16, .0, abs(.72 * k.x - .69 * k.y)) * st(1.1, .3, abs(.69 * k.x + .72 * k.y));\nvec3 luft = wahl(vec3(.92, .88, .86), vec3(.20, .36, .42)) * (.35 + .5 * max(R.y, 0.));\nreturn luft + vec3(1., .985, .95) * (1.35 * fenster + .5 * kante);\n}\nfloat flug(vec2 v, float lauf, float menge){\nv.x -= u_t * lauf / 600.;\nvec2 z = floor(v), d = fract(v) - .5; z.x = mod(z.x, lauf);\nfloat w = h1(z + 3.7); d.y += (h1(z + 9.1) - .5) * .6;\nreturn step(1. - menge, w) * exp(-d.x * d.x * 9. - d.y * d.y * 42.);\n}\nvoid main(){\nvec2 P = gl_FragCoord.xy, q = (P - u_c) / u_r;\nq += u_zug * st(1.15, 5., length(q));\nfloat r = length(q);\nvec2 korn = floor(P / max(1., u_px * .5));\nfloat n = h1(korn), n2 = h1(korn + 71.3);\nfloat lage = clamp(dot(P / u_res - .5, vec2(.62, -.78)) + .5, 0., 1.);\nvec3 oben = wahl(vec3(1., .969, .902), vec3(.141, .282, .306));\nvec3 mitte = wahl(vec3(.961, .906, .804), vec3(.086, .212, .231));\nvec3 unten = wahl(vec3(.929, .867, .733), vec3(.043, .141, .169));\nvec3 licht = wahl(vec3(1., .988, .953), vec3(.45, .62, .64));\nvec3 tief = wahl(vec3(.62, .47, .29), vec3(.012, .07, .09));\nvec3 o = lage < .5 ? mix(oben, mitte, lage * 2.) : mix(mitte, unten, lage * 2. - 1.);\no *= 1. + (n - .5) * (u_ton < .5 ? .05 : .16);\nvec4 rel = texture2D(u_relief, P / u_res);\nfloat L = (rel.r - .5) / .9 + (n - .5) * .03;\nvec4 b = texture2D(u_logo, ort(q / max(r, .01) * .8), 6.);\nvec3 bunt = b.rgb / max(b.a, .05) * (.9 + .22 * n2) * (u_ton < .5 ? 1. : 1.25);\nfloat winkel = atan(q.y, q.x);\nif (rel.g > .01) {\nvec2 w = bahn(q * u_r, max(1.3, u_px * .85));\no = mix(o, mix(bunt, o, .15), st(w.x * .8, w.x * .8 + .3, rel.g) * w.y * .95);\n}\nfloat k = .82 + .36 * n2, hi = max(L, 0.), sh = max(-L, 0.);\nhi = (u_ton < .5 ? .86 : .42) * (1. - exp(-3.6 * k * hi * hi / (hi + .03)));\nsh = (u_ton < .5 ? .46 : .74) * (1. - exp(-3.4 * k * sh * sh / (sh + .05)));\no = mix(o, licht, hi); o = mix(o, tief, sh);\nif (r > .97) {\nfloat viel = mix(.04, .17, u_int) * (u_style < .5 ? 1.2 : .9) * (.5 + 2.2 * rel.g + .8 * st(.05, -.25, L)) * st(5.5, 1.6, r);\nvec2 g = reiter(q, r, winkel, 84., 190., 336., viel) + reiter(q, r, winkel, 132., 260., 660., viel * .8);\nfloat seit = st(1., 1.05, r) * st(.55, .95, u_auf);\no = mix(o, tief, min(1., g.y) * .28 * seit); o = mix(o, bunt, min(1., g.x) * seit);\n}\nfloat menge = mix(.01, .1, u_int) * .7;\nvec2 f = vec2(.913 * q.x - .407 * q.y, .913 * q.y + .407 * q.x);\nf.y *= 1. - .8 / max(r * r, 1.);\nfloat s = (flug(f * vec2(7., 42.) + vec2(0., .7 * sin(f.x * 1.3)), 1500., menge) + .8 * flug(f * vec2(10., 64.) + 17., 2700., menge)) * st(-.25, .5, gn(f * vec2(.5, .9) - vec2(0., 7.)));\no = mix(o, n2 < .45 ? tief : licht, s * (u_ton < .5 ? .5 : .4));\nbool sandig = u_aufart > .5 && u_aufart < 1.5;\nfloat rund = sandig ? 1. : st(.56, .96, u_auf), liegt = sandig ? st(.82, .99, u_auf) : rund;\nif (liegt > 0.) {\nfloat s0 = dot(q, vec2(.62, -.78)) / max(r, .01); vec2 lo = q - vec2(-.203, -.0428);\no = mix(o, tief, liegt * (.5 * exp(-max(r - 1., 0.) * 11.) * (.45 + .55 * s0) + .1 * exp(-max(r - 1., 0.) * 30.)) * st(.72, 1., r));\no = mix(o, tief, liegt * .5 * st(.3, .0, length(lo) - .05) * step(r, .6) * (.55 + .45 * dot(lo, vec2(-.62, .78)) / .27));\n}\nif (r < 1.2) {\nfloat da = 1., glut = 0., schatten = 0.;\nvec2 p = q;\nif (u_auf < 1.) {\nif (u_aufart < .5) {\nfloat fuell = rel.b - 1.03 + 1.3 * st(.44, .88, u_auf) + (n - .5) * .1;\nda = st(0., .14, fuell); glut = .7 * st(.3, .0, fuell) * st(.9, .7, u_auf);\n} else if (u_aufart < 1.5) {\nvec3 f = ablauf(q); vec2 runter = 2. * stein(q).xy - 1.; runter /= max(length(runter), .25);\nfloat takt = u_auf * 26., p1 = fract(takt), p2 = fract(takt + .5), feld = u_r / max(1., u_px);\nvec2 w1 = (q - runter * p1 * .16) * feld, w2 = (q - runter * p2 * .16) * feld;\nfloat k1 = .6 * h1(floor(w1) + 13.) + .4 * h1(floor(w1 / 2.) + 29.), k2 = .6 * h1(floor(w2) + 57.) + .4 * h1(floor(w2 / 2.) + 71.);\nfloat korn1 = mix(k2, k1, 1. - abs(2. * p1 - 1.)), dick = f.g + .1 * f.b;\nda = st(.03, .1, korn1 - 1.9 * dick + .1);\nschatten = .42 * st(.02, .3, dick) * da;\n} else {\nvec3 m = texture2D(u_form, blatt(q)).rgb; m.b += (n - .5) * .014;\nfloat weit = (1. - m.g) * .25, kopf = st(0., .62, u_auf) * 1.1, hinter = kopf - m.b;\nfloat dick = max(.009, 1.2 * u_px / u_r), nach = st(0., .015, hinter), anfang = st(.0, .05, m.b);\nfloat linie = st(dick * 1.6, dick * .5, weit) * nach * st(.92, .7, u_auf);\nfloat schein = exp(-weit * weit * 260.) * exp(-max(hinter, 0.) * 9.) * nach * anfang * st(1.04, .99, r) * st(.9, .6, u_auf);\nfloat ruecken = m.r * m.g * exp(-(hinter - .07) * (hinter - .07) * 204.) * nach * anfang * st(.9, .6, u_auf);\nvec4 x = texture2D(u_logo, ort(q * min(1., .95 / max(r, .01))), 3.);\nvec3 farbe = x.rgb / max(x.a, .05);\no = mix(o, farbe, clamp(.75 * schein + .6 * ruecken, 0., .9));\no = mix(o, mix(farbe, vec3(1., .985, .95), .8 * exp(-max(hinter, 0.) * 26.)), linie);\nda = st(.0, .5, m.g - 1.05 + 1.6 * st(m.b * .1 + .32, m.b * .1 + .74, u_auf) + (n - .5) * .1);\nglut = .9 * ruecken + .35 * schein;\n}\n}\nvec4 b = texture2D(u_logo, ort(p));\nb *= st(1.02, 1.008, length(p));\nif (b.a > .003 && da > 0.) {\nvec3 c = b.rgb / b.a, flach = c, k3 = stein(p);\nvec2 nk = 2. * k3.xy - 1.; float ab = length(nk - p);\nnk = mix(nk, p * mix(1., .97, st(.8, 1., r)), max(st(.06, .025, ab), st(.8, .95, r) * st(.3, .1, ab)));\nfloat h = hoehe(p), z = sqrt(max(.02, 1. - dot(nk, nk))), offen = k3.b;\nvec3 N = normalize(vec3(nk, z));\nfloat w = TAU * u_t / 600.;\nvec3 l0 = normalize(vec3(-.62, .78, .62)), l = normalize(vec3(-.62 + .75 * sin(13. * w), .78 - .55 * sin(9. * w), .62)), blick = normalize(vec3(-.5 * u_zug, 1.));\nfloat kraft = mix(.6, 1.15, u_int) * st(.7, 1., u_auf);\nc = wandern(clamp(c, 0., 1.), kraft * (.3 * (N.z - dot(N, blick)) + .3 * dot(N, l - l0)));\nc = clamp(mix(vec3(dot(c, vec3(.3, .5, .2))), c, 1.1 + .7 * (1. - offen)), 0., 1.);\nvec3 satt = c;\nfloat hellt = (.74 + .44 * max(dot(N, l0), 0.) * mix(.6, 1., frei_zum_licht(p, h, l0))) * mix(.5, 1., st(0., .9, offen));\nc = pow(c, vec3(mix(1.4, .94, st(.6, 1.15, hellt)))) * mix(.8, 1.03, st(.6, 1.15, hellt));\nvec3 R = vec3(2. * N.z * N.xy, 2. * N.z * N.z - 1.), oben2 = himmel(R);\nvec3 spiegel = mix(sandfarbe(p + R.xy * min(z / max(-R.z, .04), 4.)), oben2, st(-.12, .1, R.z));\nfloat sicht = st(.3, 1., offen), fres = .06 + .62 * (1. - N.z) * (1. - N.z) * (1. - N.z);\nc = mix(c, 1. - (1. - c) * (1. - .75 * spiegel * (.35 + .65 * c)), clamp(fres * 1.5 * sicht, 0., 1.));\nc += .24 * max(oben2 - .8, 0.) * sicht;\nvec3 ort3 = vec3(p, z), zl = normalize(LAMPE - ort3), H = normalize(zl + vec3(0., 0., 1.));\nfloat k2 = kegel(ort3) * mix(.55, 1.1, u_int), nl = max(dot(N, zl), 0.), frei2 = frei_zum_licht(p, h, zl) * mix(.3, 1., offen), nh = max(dot(N, H), 0.);\nvec3 warm = vec3(1., .96, .88);\nc += k2 * frei2 * warm * (satt * .45 * nl + .05 * nl + .6 * pow(nh, 220.) + .1 * pow(nh, 24.));\nc = mix(flach, 1. - exp(-c * 1.0) * (1. - clamp(c, 0., 1.)) / exp(-clamp(c, 0., 1.)), rund);\nc = 1. - (1. - clamp(c, 0., 1.)) * (1. - clamp(.6 * glut, 0., .85));\no = mix(o, mix(clamp(c, 0., 1.), tief, schatten), b.a * da);\n}\n}\ngl_FragColor = vec4(o, 1.);\n}"};
