/* ELANUM Hintergrund: zeichnet Sand und Zeichen mit WebGL in ein Canvas.
   Dieselben Shader laufen in der Android-App. bauen.mjs setzt Shader und Logo ein. */
window.ElanumSandBauen = function (canvas, QUELLE) {
  'use strict';
  var gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: !!QUELLE.halten });
  if (!gl) return null;
  var w = { style: 1, aufart: 0, ton: 0, intensity: .5, fps: 30, paused: false, ruhig: false, dpr: 0 };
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
    ['u_relief', 'u_logo', 'u_form', 'u_res', 'u_c', 'u_r', 'u_px', 'u_t', 'u_int', 'u_style', 'u_ton', 'u_auf', 'u_aufart'].forEach(function (n) { u[n] = gl.getUniformLocation(p, n); });
    return { p: p, u: u };
  }
  function textur(filter) {
    var x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return x;
  }
  var logo = new Image(), form = new Image();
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
    tex.push(textur(gl.LINEAR)); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, form);
    fbo = gl.createFramebuffer(); fw = fh = 0; da = true;
  }
  function gang(i, b, h) {
    var g = prog[i], hoch = h > b, r = hoch ? .27 * b : .2 * h, teil = b / canvas.width;
    gl.useProgram(g.p); gl.viewport(0, 0, b, h);
    gl.uniform2f(g.u.u_res, b, h); gl.uniform2f(g.u.u_c, b / 2, h * (1 - (hoch ? .44 : .46))); gl.uniform1f(g.u.u_r, r);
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
  function lauf(jetzt) {
    bild = 0; if (w.paused) return;
    bild = requestAnimationFrame(lauf);
    var dt = (jetzt - letzt) / 1000; if (dt < 1 / w.fps - .004) return;
    letzt = jetzt; dt = Math.min(dt, .1); auf = Math.min(1, auf + dt / DAUER[w.aufart]); t = (t + dt * (.35 + 1.3 * w.intensity)) % 600; malen();
  }
  function weiter() { if (!w.paused && !bild && da) { letzt = performance.now(); bild = requestAnimationFrame(lauf); } }
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); da = false; });
  canvas.addEventListener('webglcontextrestored', function () { start(); malen(); weiter(); });
  window.addEventListener('resize', function () { if (w.paused) malen(); });
  var api = {
    set: function (neu) { for (var k in neu) if (k in w) w[k] = neu[k]; if (w.ruhig) auf = 1; if (w.paused && bild) { cancelAnimationFrame(bild); bild = 0; } malen(); weiter(); },
    /* Spielt den Aufbau des Zeichens ab. Danach läuft die stetige Bewegung weiter. */
    aufbau: function () { auf = 0; malen(); weiter(); },
    zeit: function (s, a) { t = s; auf = a === undefined ? 1 : a; malen(); },
    bereit: new Promise(function (ok, nein) { var n = 2; logo.onload = form.onload = function () { if (--n) return; try { start(); malen(); weiter(); ok(api); } catch (e) { nein(e); } }; logo.onerror = form.onerror = nein; })
  };
  logo.src = QUELLE.logo; form.src = QUELLE.form;
  return api;
};
