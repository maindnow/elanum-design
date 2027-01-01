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
