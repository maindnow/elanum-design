/* Erzeugt mit tools/sandbild-bauen.mjs aus wallpaper/kern/. Nie von Hand ändern. */
/* ELANUM Hintergrund: zeichnet Sand und Zeichen mit WebGL in ein Canvas.
   Dieselben Shader laufen in der Android-App. bauen.mjs setzt Shader und Logo ein. */
window.ElanumSandBauen = function (canvas, QUELLE) {
  'use strict';
  var gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: !!QUELLE.halten });
  if (!gl) return null;
  var w = { style: 1, aufart: 1, ton: 0, intensity: .5, fps: 30, paused: false, ruhig: false, dpr: 0, size: 1, x: .5, y: .42, tempo: 1, ohne: false, dauer: 0 };
  // dauer: Sekunden für «Aus dem Sand», mit mehr Schwung am Anfang. 0: gleichmässig, wie in DAUER.
  // tempo: 1 volle Bewegung, 0 steht still. ohne: nur Sand, das Zeichen liegt links oben ausserhalb des Bilds.
  // Wischen: Versatz des Zeichens in CSS-Pixeln, sein Tempo und sein Ziel. Dieselben Werte stehen in Wischen.kt.
  var zug = { x: 0, y: 0, vx: 0, vy: 0, zx: 0, zy: 0, fest: false };
  var DAUER = [4.2, 6.5, 4.2], auf = 0, t = QUELLE.t || 0, letzt = 0, bild = 0, da = false, prog, tex, fbo, fw = 0, fh = 0, px = 1;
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
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1024, 1536, 0, gl.RGB, gl.UNSIGNED_BYTE, null);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGB, gl.UNSIGNED_BYTE, form); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 512, gl.RGB, gl.UNSIGNED_BYTE, ablauf);
    } else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, form);
    fbo = gl.createFramebuffer(); fw = fh = 0; da = true;
  }
  // Die Kugel schiesst hoch, der Sand hat danach Zeit zum Abrieseln. web.frag rechnet mit denselben Zahlen zurück (uhr).
  function stand() { return w.ruhig ? 1 : w.dauer && w.aufart === 1 ? 1 - .92 * Math.pow(1 - auf, 1.8) : auf; }
  function gang(i, b, h) {
    var s = stand();
    var g = prog[i], r = (canvas.height >= canvas.width ? .27 * b : .2 * h) * w.size, teil = b / canvas.width, rand = 1.06 * r;
    // x und y gehen von Rand zu Rand, das Zeichen bleibt ganz im Bild.
    var cx = rand + (b - 2 * rand) * w.x + zug.x * px * teil, cy = h - rand - (h - 2 * rand) * w.y - zug.y * px * teil;
    if (w.aufart === 1 && s < .6) { var nah = 1 - s / .6; r *= 1 - (w.dauer ? .26 : .14) * nah * nah * (3 - 2 * nah); } // die Kugel kommt näher
    if (w.ohne) { cx = -1.3 * r; cy = h + .4 * r; }
    gl.useProgram(g.p); gl.viewport(0, 0, b, h);
    gl.uniform2f(g.u.u_res, b, h); gl.uniform2f(g.u.u_c, cx, cy); gl.uniform2f(g.u.u_zug, zug.x * px * teil / r, -zug.y * px * teil / r); gl.uniform1f(g.u.u_r, r);
    gl.uniform1f(g.u.u_px, px * teil); gl.uniform1f(g.u.u_t, t); gl.uniform1f(g.u.u_int, w.intensity);
    gl.uniform1f(g.u.u_style, w.style); gl.uniform1f(g.u.u_auf, s); gl.uniform1f(g.u.u_aufart, w.aufart); gl.uniform1f(g.u.u_ton, w.ton);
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
    var dt = (jetzt - letzt) / 1000; if (dt < 1 / (lebt() || (w.aufart === 1 && auf < 1) ? Math.max(w.fps, 60) : w.fps) - .004) return;
    letzt = jetzt; dt = Math.min(dt, .1); federn(dt); auf = Math.min(1, auf + dt / (w.aufart === 1 && w.dauer || DAUER[w.aufart])); t = (t + dt * w.tempo * (.35 + 1.3 * w.intensity)) % 600; malen();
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
window.ElanumSandShader = {"relief":"#define WEB\nprecision highp float;\nuniform sampler2D u_form;\nuniform vec2 u_res, u_c, u_zug;\nuniform float u_r, u_t, u_int, u_style, u_auf, u_aufart;\nconst float TAU = 6.2831853, W = TAU / 600., RING = .24059;\nconst vec2 LICHT = vec2(-.62, .78);\nvec2 h2(vec2 v){ vec3 q = fract(v.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy) * 2. - 1.; }\nfloat gn(vec2 v){\nvec2 i = floor(v), g = fract(v), s = g * g * g * (g * (g * 6. - 15.) + 10.), e = vec2(1, 0);\nreturn 1.5 * mix(mix(dot(h2(i), g), dot(h2(i + e), g - e), s.x), mix(dot(h2(i + e.yx), g - e.yx), dot(h2(i + 1.), g - 1.), s.x), s.y);\n}\nfloat st(float a, float b, float x){ float y = clamp((x - a) / (b - a), 0., 1.); return y * y * (3. - 2. * y); }\nvec2 wind(float weit, float ab){ return weit * vec2(cos(W * u_t + ab), sin(W * u_t + ab)) + 31.; }\nfloat kamm(float p){ float c = .5 + .5 * cos(TAU * p); return c * (.55 + .45 * c); }\nvoid kreis(vec2 q, vec3 o, float i, inout vec3 k){\nvec2 m = q - o.xy; float d = length(m) - o.z, x = d / .024;\nfloat weg = st(.02 + i * .06, .25 + i * .06, u_auf) * 1.06, wo = fract(atan(m.y, m.x) / TAU + .29 * i);\nfloat da = st(weg, weg - .05, wo) * mix(st(.0, .05, wo), 1., st(.92, 1.05, weg)), rille = exp(-x * x) * da;\nk.x += (-rille + .55 * exp(-(abs(x) - 1.9) * (abs(x) - 1.9)) * da) * .024;\nk.y = max(k.y, rille); k.z = max(k.z, da * (1. - min(1., abs(d) / .42)));\n}\nvec3 kreise(vec2 q){\nvec3 k = vec3(0.);\nkreis(q, vec3(-0.2030, -0.0428, 0.2662), 0., k);\nkreis(q, vec3(-0.0828, -0.1838, 0.4308), 1., k);\nkreis(q, vec3(-0.1514, -0.0023, 0.4859), 2., k);\nkreis(q, vec3(0.6965, 0.3233, 0.3387), 3., k);\nkreis(q, vec3(0.0000, 0.0000, 1.0000), 4., k);\nreturn k;\n}\nvec3 form(vec2 q){ return length(q) < 1.04 ? texture2D(u_form, vec2(.5, 1. / 3.) * clamp(vec2(.50068 + q.x * .47973, .50132 - q.y * .47973), .002, .998)).rgb : vec3(0.); }\nvec3 ablaufbild(vec2 q, float k){ vec2 c = clamp(vec2(q.x, -q.y) / 3.2 + .5, .006, .994); return texture2D(u_form, vec2((mod(k, 8.) + c.x) / 8., (4. + floor(k / 8.) + c.y) / 12.)).rgb; }\nvec3 ablauf(vec2 q){ float k = clamp(64. * u_auf - 1., 0., 62.999); return mix(ablaufbild(q, floor(k)), ablaufbild(q, floor(k) + 1.), fract(k)); }\nfloat rund(float a, float k, vec2 o){ return mix(gn(vec2(a * k, 0.) + o), gn(vec2((a - TAU) * k, 0.) + o), st(2.6, 3.1416, a)); }\nvec2 gefaelle(vec2 q){\nfloat unter = 0., rr = dot(q, q);\nif (rr > .998) {\nfloat x = clamp(q.x, -.96, .96), y = sqrt(1. - x * x);\nif (q.y < 0. && abs(q.x) < .96) { unter = -q.y - y; q = vec2(x, -y); } else { float r = sqrt(rr); unter = r - 1.; q /= r; }\n}\nvec3 p = vec3(q, sqrt(max(0., 1. - dot(q, q))));\nreturn vec2(atan(p.x, .6 * p.z - .8 * p.y), acos(clamp(.6 * p.y + .8 * p.z, -1., 1.)) + unter);\n}\nvec3 sand(vec2 q){\nfloat r = max(length(q), .2), nah = st(.98, 1.3, r);\nvec2 n = q / r;\nfloat duene = .16 * gn(q * .55 + wind(7., 0.)) + .05 * gn(q * 1.5 + wind(11., 2.));\nfloat h = 0., f = 0., a = atan(q.y, q.x);\n#ifdef WEB\nfloat ring = u_aufart > .5 && u_aufart < 1.5 ? st(-.15, .6, u_auf) : st(.3, 1.08, u_auf), lauf = .9 + 9. * pow(ring, 1.6), da = st(lauf, lauf - 1.1, r);\n#else\nfloat ring = u_aufart > .5 && u_aufart < 1.5 ? st(.6, 1.12, u_auf) : st(.3, 1.08, u_auf), lauf = .9 + 9. * pow(ring, 1.6), da = st(lauf, lauf - 1.1, r);\n#endif\nif (u_style < .5) {\nfloat rr = r * (1. + .085 * st(1., 2.4, r) * gn(q * .8 + wind(9., 1.)) + .05 * gn(n * 1.5 + wind(5., 4.)));\nfloat k = kamm(log(rr) / RING - u_t * 78. / 600.);\nh = .05 * pow(r, .8) * k * (.62 + .6 * gn(q * .42 + wind(8., 3.))) * mix(1., .5, st(1.6, 5., r));\nf = .62 * st(.3, .02, k) * st(.08, .42, rund(a, 1.3, vec2(0., log(r) * 2.2) + wind(6., 2.))) * st(5., 2., r);\n} else {\nfloat rr = r * (1. + .06 * gn(q * .75 + wind(9., 2.)) * st(1., 2., r));\nfloat k = kamm(log(rr) / RING * .62 - 2. * a / TAU - u_t * 60. / 600.);\nh = .078 * pow(r, .8) * k * mix(1., .45, st(1.8, 5., r)) * (.75 + .45 * gn(q * .5 + wind(8., 3.)));\nf = .68 * st(.42, .03, k) * st(3.3, .9, r) * (.6 + .9 * gn(q * .7 + wind(12., 1.)));\n}\nh *= nah * da; f *= da * st(.96, 1.04, r);\nfloat huegel = 0., rand = 0.;\nif (u_auf < 1. && u_aufart < .5) {\nvec3 k = kreise(q); float zu = st(.74, .52, u_auf);\nhuegel = k.x * zu; f = max(f, .95 * k.y * zu); rand = k.z;\n} else if (u_auf < 1. && u_aufart < 1.5) {\nvec2 g = gefaelle(q); float weg = 2. * sqrt(g.y + .05), rutscht = ablauf(q).b * st(.1, .45, g.y);\nhuegel = .004 * rutscht * (rund(g.x, 9., vec2(0., weg * 2.2 - u_auf * 11.)) + .6 * rund(g.x, 24., vec2(5., 5. + weg * 3. - u_auf * 18.)));\n} else if (u_auf < 1.) {\nvec3 m = form(q); float lauf2 = st(0., .62, u_auf) * 1.1;\nfloat durch = max(st(m.z, m.z + .2, lauf2) * st(.5, .95, m.y), st(.3, .6, u_auf)), x = (1. - m.y) / .07;\nhuegel = (.17 * m.x * st(1.02, .95, length(q)) * durch - .014 * exp(-x * x) * st(m.z, m.z + .02, lauf2)) * st(.98, .7, u_auf);\n}\n{ float x = (length(q) - 1.07) / .075; huegel += .022 * exp(-x * x) * st(u_aufart > .5 && u_aufart < 1.5 ? .84 : .6, .99, u_auf) * (1. + .5 * gn(n * 3. + 8.)); }\nreturn vec3((h + duene * .55) * mix(.35, 1.25, u_int) + huegel, f, rand);\n}\nvoid main(){\nvec2 q = (gl_FragCoord.xy - u_c) / u_r;\nq += u_zug * st(1.15, 5., length(q));\nconst float E = .016;\nvec3 a = sand(q), b = sand(q + LICHT * E);\nfloat L = (a.x - b.x) / E;\nif (u_auf < 1. && u_aufart > .5 && u_aufart < 1.5) { float l = (ablauf(q).r - .5) * st(1.7, 1.15, length(q)); L += st(.0, .04, u_auf) * (l > 0. ? .95 : 1.3) * l; }\ngl_FragColor = vec4(clamp(.5 + .9 * L, 0., 1.), clamp(a.y * mix(.5, 1.25, u_int), 0., 1.), a.z, 1.);\n}","bild":"precision highp float;\nuniform sampler2D u_relief, u_logo, u_form;\nuniform vec2 u_res, u_c, u_zug;\nuniform float u_r, u_px, u_t, u_int, u_style, u_ton, u_auf, u_aufart;\nconst float TAU = 6.2831853, DAUER = 6.5;\nfloat h1(vec2 v){ vec3 q = fract(vec3(v.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\nvec2 h2(vec2 v){ vec3 q = fract(v.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy) * 2. - 1.; }\nfloat gn(vec2 v){\nvec2 i = floor(v), g = fract(v), s = g * g * (3. - 2. * g), e = vec2(1, 0);\nreturn 1.5 * mix(mix(dot(h2(i), g), dot(h2(i + e), g - e), s.x), mix(dot(h2(i + e.yx), g - e.yx), dot(h2(i + 1.), g - 1.), s.x), s.y);\n}\nfloat st(float a, float b, float x){ float y = clamp((x - a) / (b - a), 0., 1.); return y * y * (3. - 2. * y); }\nvec3 wahl(vec3 hell, vec3 tinte){ return u_ton < .5 ? hell : tinte; }\nvec2 ort(vec2 q){ return vec2(.50068 + q.x * .47973, .50132 - q.y * .47973); }\nvec2 blatt(vec2 q){ return vec2(.5, 1. / 3.) * clamp(ort(q), .002, .998); }\nfloat hoehe(vec2 q){ return texture2D(u_form, blatt(q)).r; }\nvec3 stein(vec2 q){ return texture2D(u_form, blatt(q) + vec2(.5, 0.)).rgb; }\nvec3 ablaufbild(vec2 q, float k){ vec2 c = clamp(vec2(q.x, -q.y) / 3.2 + .5, .006, .994); return texture2D(u_form, vec2((mod(k, 8.) + c.x) / 8., (4. + floor(k / 8.) + c.y) / 12.)).rgb; }\nvec3 ablauf(vec2 q){ float k = clamp(64. * u_auf - 1., 0., 62.999); return mix(ablaufbild(q, floor(k)), ablaufbild(q, floor(k) + 1.), fract(k)); }\nvec2 gefaelle(vec2 q){\nfloat unter = 0., rr = dot(q, q);\nif (rr > .998) {\nfloat x = clamp(q.x, -.96, .96), y = sqrt(1. - x * x);\nif (q.y < 0. && abs(q.x) < .96) { unter = -q.y - y; q = vec2(x, -y); } else { float r = sqrt(rr); unter = r - 1.; q /= r; }\n}\nvec3 p = vec3(q, sqrt(max(0., 1. - dot(q, q))));\nreturn vec2(atan(p.x, .6 * p.z - .8 * p.y), acos(clamp(.6 * p.y + .8 * p.z, -1., 1.)) + unter);\n}\nfloat rinnen(float a, float k, float y){ return mix(gn(vec2(a * k, y)), gn(vec2((a - TAU) * k, y)), st(2.6, 3.1416, a)); }\nvec2 bahn(vec2 m, float g){\nfloat k = floor(length(m) / g), zahl = floor(TAU * (k + .5));\nfloat tempo = floor(1.5 + 2.4 / (1. + .5 * k * g / u_r) + .5 * h1(vec2(k, 4.7)));\nfloat w = fract(atan(m.y, m.x) / TAU + tempo * u_t / 600. + h1(vec2(k, 9.3))) * zahl, z = floor(w);\nreturn vec2(h1(vec2(z, k)), st(.66, .16, length(vec2(fract(w) - .5, fract(length(m) / g) - .5))));\n}\nvec2 reiter(vec2 q, float r, float a, float viele, float raus, float rum, float menge){\nfloat je = viele / TAU; vec2 v = vec2(a / TAU * viele + rum * u_t / 600., log(r) * je - raus * u_t / 600.);\nvec2 z = floor(v), d = fract(v) - .5; vec2 id = vec2(mod(z.x, viele), mod(z.y, raus));\nfloat w = h1(id + 5.3), s = h1(id + 41.9), dreh = TAU * (s + floor(20. + 30. * h1(id + 17.)) * u_t / 600.);\nd -= .28 * vec2(sin(TAU * w + floor(8. + 8. * s) * TAU * u_t / 600.), cos(TAU * s + floor(7. + 8. * w) * TAU * u_t / 600.));\nfloat mass = TAU / viele * r * u_r, gross = max(1.3, u_px * (.72 + .75 * s * s));\nfloat da = step(1. - menge, w), licht = .45 + .55 * pow(.5 + .5 * cos(dreh), 4.);\nvec2 n = q / r, sch = vec2(dot(vec2(.62, -.78), vec2(-n.y, n.x)), dot(vec2(.62, -.78), n)) * gross * 1.1;\nreturn vec2(st(gross * 1.15, gross * .3, length(d * mass)) * licht, st(gross * 1.3, gross * .3, length(d * mass - sch))) * da;\n}\nfloat flug(vec2 v, float lauf, float menge){\nv.x -= u_t * lauf / 600.;\nvec2 z = floor(v), d = fract(v) - .5; z.x = mod(z.x, lauf);\nfloat w = h1(z + 3.7); d.y += (h1(z + 9.1) - .5) * .6;\nreturn step(1. - menge, w) * exp(-d.x * d.x * 9. - d.y * d.y * 42.);\n}\nconst vec2 HER = vec2(-.62, .78);\nconst vec3 SONNE = vec3(-.48, .6, .64);\nfloat uhr(){ return 3.6 * (1. - pow(max(0., (1. - u_auf) / .92), 1. / 1.8)); }\nfloat verdeckt(vec2 q, float n){\nfloat zu = 0.;\nfor (int i = 1; i < 13; i++) { float w = .042 * (float(i) + .8 * (n - .5)); zu = max(zu, st(-.1, .3, .42 * hoehe(q + HER * w) + .3 - 1.25 * w) * st(.03, .15 + .9 * w, hoehe(q + HER * w))); }\nreturn zu;\n}\nvec2 koerner(vec2 g, float breit, float takt, float menge){\nfloat zahl = floor(TAU * u_r / (breit * max(1., u_px))), b = (g.x / TAU + .5) * zahl, bahn = mod(floor(b), zahl);\nfloat w = h1(vec2(bahn, 3.1)), v = takt * (1.15 * sqrt(g.y + .03) - .95 * uhr() * (.85 + .3 * w)) + w * 57.;\nfloat zeile = floor(v) + 300., id = h1(vec2(bahn, zeile)), gross = h1(vec2(zeile, bahn + 7.)), d = fract(v) - .5 - .3 * (h1(vec2(zeile, bahn + 3.)) - .5);\nfloat lang = breit * (1.3 + .9 * gross) * max(1., u_px) * takt * .575 / (u_r * sqrt(g.y + .03));\nreturn vec2(st(id, id + .2, menge * 1.2) * st(.5, .1, abs(fract(b) - .5)) * st(lang, lang * .3, abs(d)), gross);\n}\nvoid main(){\nvec2 P = gl_FragCoord.xy, q = (P - u_c) / u_r;\nq += u_zug * st(1.15, 5., length(q));\nfloat r = length(q);\nvec2 korn = floor(P / max(1., u_px * .5));\nfloat n = h1(korn), n2 = h1(korn + 71.3);\nbool sandig = u_aufart > .5 && u_aufart < 1.5;\nvec3 grund = wahl(vec3(.961, .906, .804), vec3(.086, .212, .231));\nvec3 licht = wahl(vec3(1., .988, .949), vec3(.37, .514, .537));\nvec3 schatten = wahl(vec3(.722, .541, .337), vec3(.02, .09, .11));\nvec3 tief = wahl(vec3(.839, .698, .478), vec3(.043, .141, .169));\nvec3 o = grund * (1. + (n - .5) * .045 + (n2 - .5) * .02);\nvec4 rel = texture2D(u_relief, P / u_res);\nfloat L = (rel.r - .5) / .9;\nvec3 f = ablauf(q); vec2 g = gefaelle(q);\nbool baut = sandig && u_auf < 1.;\nfloat gross = sandig ? mix(.35, 1., st(.05, .36, u_auf)) : 1.;\nvec4 z = texture2D(u_logo, ort(q)); z *= st(1.02, 1.008, r);\nfloat frei = 1., dick = 0., glut = 0., kante = 0.;\nif (baut && r < 1.4) {\nfloat feld = u_r / max(1., 1.1 * u_px), fest = .6 * h1(floor(q * feld) + 513.) + .4 * h1(floor(q * feld * .45) + 229.);\nfloat zunge = st(.08, .6, g.y) * (rinnen(g.x, 5., g.y * .7 + 3.) + .7 * rinnen(g.x, 15., g.y * 1.3 + 40.)) * st(.72, .55, u_auf);\ndick = f.g * st(.93, .78, u_auf); float x = .55 * fest + .5 * zunge + .3 - 2.25 * dick;\nfrei = st(.0, .16, x) * st(.17, .22, u_auf);\nglut = st(.4, .05, x) * frei;\n}\nfloat loch = step(r, 1.) * (1. - z.a) * (baut ? frei : sandig ? 1. : st(.55, .95, u_auf));\nfloat sinkt = baut ? step(r, 1.) * (1. - z.a) * st(.26, .32, u_auf) : 0.;\nfloat saum = baut ? (.045 * gn(q / gross * 5. + 3.) + .02 * gn(q / gross * 17.) + .05 * (n - .5)) * st(.9, .6, u_auf) : 0.;\nif (baut) rel.g *= st(.12, .45, u_auf);\nvec4 b = texture2D(u_logo, ort(q / max(r, .01) * .8), 6.);\nvec3 bunt = b.rgb / max(b.a, .05);\nif (rel.g > .01) { vec2 w = bahn(q * u_r, max(1.9, u_px * 1.15)); o = mix(o, mix(bunt, o, .2), st(w.x * .8, w.x * .8 + .3, rel.g) * w.y * .9); }\nif (baut) {\nfloat da = st(.05, .25, u_auf) * (1. - frei) * (1. - .9 * sinkt), rr = r / gross + saum;\nvec3 N = vec3(q / gross, sqrt(max(0., 1. - rr * rr)));\nfloat hell = dot(N, SONNE), kugel = hell > .6 ? (hell - .6) * .7 : (hell - .6) * (.5 + .34 * st(.3, -.5, hell));\nkugel += .12 * st(.7, 1., rr) * st(.2, -.5, hell);\nL = L * mix(.8, .55, da) * (1. + .5 * sinkt) * (1. - loch * st(1., .85, r)) + da * st(1.05, .93, rr) * kugel;\nfloat aus = st(.9, 1.02, rr) * exp(-max(rr - 1., 0.) * 5.) * st(.05, .3, u_auf) * st(1., .8, u_auf);\nL += .3 * aus * max(0., dot(q / max(r, .01), HER));\n}\nfloat hi = max(L, 0.), sh = max(-L, 0.);\no = mix(o, licht, .92 * (1. - exp(-3.4 * hi)));\no = mix(o, schatten, .62 * (1. - exp(-2.3 * sh * sh / (sh + .06))));\n{\nfloat hoch = sandig ? st(.04, .3, u_auf) * mix(1., .8, st(.55, 1., u_auf)) : .8 * st(.55, .95, u_auf);\nvec2 s = q / gross; float weg = -dot(s, HER), quer = dot(s, vec2(.78, .62)), v = .52 * hoch;\nfloat fern = length(vec2((weg - v) / (1. + .3 * hoch), quer)), dunkel = st(1.16 + .1 * hoch, .74, fern) * hoch;\ndunkel *= st(baut ? mix(.985, .93, st(.9, .6, u_auf)) : .985, baut ? mix(1.01, 1.07, st(.9, .6, u_auf)) : 1.01, length(s) + saum) * (.55 + .45 * st(1.7, 1., length(s)));\ndunkel *= .62;\nfloat echt = max(loch, st(.96, .985, r) * (baut ? st(.42, .62, u_auf) : sandig ? 1. : st(.55, .95, u_auf))) * st(1.75, 1.5, r);\nif (echt > .01 && z.a * frei < .99) dunkel = mix(dunkel, .5 * verdeckt(q, n) + .16 * loch * st(1., .7, r), echt);\no = mix(o, schatten * wahl(vec3(.82, .76, .72), vec3(.5)), dunkel);\n}\nif (r > .97) {\nfloat viel = mix(.04, .17, u_int) * (.4 + 2. * rel.g) * st(4.5, 1.5, r), winkel = atan(q.y, q.x);\nvec2 k = reiter(q, r, winkel, 84., 190., 336., viel) + reiter(q, r, winkel, 132., 260., 660., viel * .8);\no = mix(o, bunt, min(1., k.x) * st(1., 1.05, r) * (sandig ? st(.25, .55, u_auf) : st(.6, .95, u_auf)));\n}\nif (r < 1.03) {\nif (baut) {\nkante = clamp(2.6 * (ablauf(q + HER * .055).g * st(.93, .78, u_auf) - dick) + .1, 0., 1.) * st(1., .85, u_auf);\n} else if (u_auf < 1. && u_aufart < .5) {\nfrei = st(0., .14, rel.b - 1.03 + 1.3 * st(.44, .88, u_auf) + (n - .5) * .1);\n} else if (u_auf < 1.) {\nvec3 m = texture2D(u_form, blatt(q)).rgb; m.b += (n - .5) * .014;\nfloat hinter = st(0., .62, u_auf) * 1.1 - m.b, dick = max(.009, 1.2 * u_px / u_r), weit = (1. - m.g) * .25;\nfloat nach = st(0., .015, hinter), linie = st(dick * 1.6, dick * .5, weit) * nach * st(.92, .7, u_auf);\nfloat schein = exp(-weit * weit * 260.) * exp(-max(hinter, 0.) * 9.) * nach * st(.9, .6, u_auf);\nvec4 x = texture2D(u_logo, ort(q * min(1., .95 / max(r, .01))), 3.); vec3 farbe = x.rgb / max(x.a, .05);\no = mix(o, farbe, clamp(.6 * schein + .9 * linie, 0., 1.));\nfrei = st(.0, .5, m.g - 1.05 + 1.6 * st(m.b * .1 + .32, m.b * .1 + .74, u_auf) + (n - .5) * .1);\n}\nif (z.a > .003) {\nvec3 c = z.rgb / z.a;\nc *= 1. + (n - .5) * .07;\nvec3 k = stein(q); vec3 N = vec3(k.rg * 2. - 1., 0.); N.z = sqrt(max(.02, 1. - dot(N.xy, N.xy)));\nfloat hell = dot(N, SONNE), rund = mix(.45, 1.1, st(-.5, .75, hell)) * mix(.75, 1., k.b);\nvec3 satt = c * mix(vec3(dot(c, vec3(.3, .5, .2))), c, 1.2) * vec3(.86, .8, .88);\nc = mix(max(satt, 0.), c, clamp(rund, 0., 1.)) + c * max(0., rund - 1.);\nc *= 1. - .38 * kante;\nfloat spitz = max(0., dot(N, normalize(SONNE + vec3(0., 0., 1.))));\nc = 1. - (1. - c) * (1. - (.3 * pow(spitz, 14.) + .28 * pow(spitz, 90.)) * licht);\nfloat w = -TAU * u_t / 24. + 2.2; vec2 m = .62 * vec2(cos(w), sin(w));\nfloat glanz = .24 * exp(-3.2 * dot(q - m, q - m)) + (baut ? .3 * st(.56, .76, u_auf) * st(1., .8, u_auf) * exp(-9. * pow(dot(q, vec2(-.62, .78)) - mix(1.3, -1.5, st(.58, 1., u_auf)), 2.)) : 0.);\nc = 1. - (1. - c) * (1. - glanz * licht);\nc = mix(c, tief, .18 * glut);\no = mix(o, c, z.a * frei);\n}\n}\nif (baut && r < 2.4) {\nfloat raus = max(r - 1., 0.);\nfloat strom = max(f.b, .75 * ablauf(q + vec2(0., .22)).b) * st(.08, .5, g.y) * st(.06, .2, u_auf) * st(.98, .86, u_auf);\nstrom *= r > 1. ? st(.95, .0, raus) * st(.25, -.45, q.y) * st(1., .6, abs(q.x)) : 1.;\nstrom *= 1. - loch;\nstrom *= .5 + 1.2 * st(-.2, .45, rinnen(g.x, 11., g.y * .5 - u_auf * 3.));\nfloat ruhe = mix(1., st(.2, 1., g.y), step(r, 1.));\nvec2 fein = koerner(g, 1.5, 21., strom * 1.15 * ruhe), grob = koerner(g, 2.3, 15., strom * .72 * ruhe);\nvec4 hier = texture2D(u_logo, ort(q * min(1., .93 / max(r, .01))), 4.); vec3 farbe = mix(tief, max(hier.rgb / max(hier.a, .05), vec3(.2, .16, .3)), st(.3, .8, hier.a) * st(.24, .34, length(q - vec2(-.203, -.0428))));\nfloat mit = st(.18, .3, u_auf);\nvec3 kf = fein.y < .4 ? mix(tief, schatten, .45) : licht, kg = grob.y < .38 ? farbe : grob.y < .62 ? tief : licht;\nif (grob.y < .38) kg = mix(tief, kg, mit);\nfloat auf = st(.9, 1.05, r) + frei * st(1.03, .99, r);\no = mix(o, kf, fein.x * mix(.3, .6, min(auf, 1.))); o = mix(o, kg, grob.x * mix(grob.y < .38 ? .75 * mit + .2 : .42, .85, min(auf, 1.)));\n}\ngl_FragColor = vec4(o, 1.);\n}"};
