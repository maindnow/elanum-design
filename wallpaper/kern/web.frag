// ELANUM Sandbild für Website und App, Durchgang 2. Gleicher Ablauf wie bild.frag, aber Material und Licht aus dem
// Design System: weicher Hang, Körnung, farbiger Sand, Lichtlauf. Kugel und Zeichen haben Wölbung und Schlagschatten.
// tools/sandbild-bauen.mjs setzt die gemeinsamen Funktionen aus bild.frag davor.

const vec2 HER = vec2(-.62, .78);            // von dort kommt das Licht, im Bild
const vec3 SONNE = vec3(-.48, .6, .64);      // und im Raum
// Sekunden seit dem Start, aus dem Stand zurückgerechnet (stand() in sand.js). So fallen die Körner gleichmässig.
float uhr(){ return 3.6 * (1. - pow(max(0., (1. - u_auf) / .92), 1. / 1.8)); }

// Schatten des Körpers auf dem Boden, in Öffnung und Kerbe genauso wie daneben: Ein Strahl geht vom Boden zur Sonne,
// der Körper steht ihm im Weg. Darum läuft der Schatten aus der Kerbe ohne Kante nach aussen weiter.
float verdeckt(vec2 q, float n){ // n verteilt die Schritte auf die Körner, so gibt es keine Stufen
  float zu = 0.;
  for (int i = 1; i < 13; i++) { float w = .042 * (float(i) + .8 * (n - .5)); zu = max(zu, st(-.1, .3, .42 * hoehe(q + HER * w) + .3 - 1.25 * w) * st(.03, .15 + .9 * w, hoehe(q + HER * w))); }
  return zu;
}

// Runde Körner statt Striche: kurz, weich, mit unterschiedlicher Grösse. Die Zelle wandert mit dem Korn.
vec2 koerner(vec2 g, float breit, float takt, float menge){
  float zahl = floor(TAU * u_r / (breit * max(1., u_px))), b = (g.x / TAU + .5) * zahl, bahn = mod(floor(b), zahl);
  float w = h1(vec2(bahn, 3.1)), v = takt * (1.15 * sqrt(g.y + .03) - .95 * uhr() * (.85 + .3 * w)) + w * 57.;
  float zeile = floor(v) + 300., id = h1(vec2(bahn, zeile)), gross = h1(vec2(zeile, bahn + 7.)), d = fract(v) - .5 - .3 * (h1(vec2(zeile, bahn + 3.)) - .5);
  float lang = breit * (1.3 + .9 * gross) * max(1., u_px) * takt * .575 / (u_r * sqrt(g.y + .03)); // Länge in Zellen, überall gleich viele Bildpunkte
  return vec2(st(id, id + .2, menge * 1.2) * st(.5, .1, abs(fract(b) - .5)) * st(lang, lang * .3, abs(d)), gross);
}
// Werte aus tokens.css: --canvas, --hang-licht, --hang-schatten, --sand-deep, auf Tinte --ink und ihre Hänge
void main(){
  vec2 P = gl_FragCoord.xy, q = (P - u_c) / u_r;
  q += u_zug * st(1.15, 5., length(q));
  float r = length(q);
  vec2 korn = floor(P / max(1., u_px * .5));
  float n = h1(korn), n2 = h1(korn + 71.3);
  bool sandig = u_aufart > .5 && u_aufart < 1.5;
  vec3 grund = wahl(vec3(.961, .906, .804), vec3(.086, .212, .231));
  vec3 licht = wahl(vec3(1., .988, .949), vec3(.37, .514, .537));
  vec3 schatten = wahl(vec3(.722, .541, .337), vec3(.02, .09, .11));
  vec3 tief = wahl(vec3(.839, .698, .478), vec3(.043, .141, .169));
  // Körnung wie koernung.png
  vec3 o = grund * (1. + (n - .5) * .045 + (n2 - .5) * .02);
  vec4 rel = texture2D(u_relief, P / u_res);
  float L = (rel.r - .5) / .9;
  vec3 f = ablauf(q); vec2 g = gefaelle(q);
  bool baut = sandig && u_auf < 1.;
  float gross = sandig ? mix(.35, 1., st(.05, .36, u_auf)) : 1.; // die Kugel wächst aus dem Boden

  vec4 z = texture2D(u_logo, ort(q)); z *= st(1.02, 1.008, r);
  // Wo liegt noch Sand? frei: 1 heisst abgerutscht, in Öffnung und Kerbe durchgerieselt
  float frei = 1., dick = 0., glut = 0., kante = 0.;
  if (baut && r < 1.4) {
    float feld = u_r / max(1., 1.1 * u_px), fest = .6 * h1(floor(q * feld) + 513.) + .4 * h1(floor(q * feld * .45) + 229.);
    float zunge = st(.08, .6, g.y) * (rinnen(g.x, 5., g.y * .7 + 3.) + .7 * rinnen(g.x, 15., g.y * 1.3 + 40.)) * st(.72, .55, u_auf);
    dick = f.g * st(.93, .78, u_auf); float x = .55 * fest + .5 * zunge + .3 - 2.25 * dick;
    frei = st(.0, .16, x) * st(.17, .22, u_auf);
    // An der Kante liegt noch etwas Sand auf der Farbe
    glut = st(.4, .05, x) * frei;
  }
  float loch = step(r, 1.) * (1. - z.a) * (baut ? frei : sandig ? 1. : st(.55, .95, u_auf)); // hier sieht man durch
  float sinkt = baut ? step(r, 1.) * (1. - z.a) * st(.26, .32, u_auf) : 0.; // dort sackt der Sand als Trichter ein, das Licht dafür kommt aus Blender
  // Ihr Rand ist Sand: leicht unregelmässig, körnig, und am Fuss häuft sich der abgerieselte Sand
  float saum = baut ? (.045 * gn(q / gross * 5. + 3.) + .02 * gn(q / gross * 17.) + .05 * (n - .5)) * st(.9, .6, u_auf) : 0.;
  // Farbiger Sand in den Rillen der Sandwellen, er kommt mit den Farben des Zeichens
  if (baut) rel.g *= st(.12, .45, u_auf);
  vec4 b = texture2D(u_logo, ort(q / max(r, .01) * .8), 6.);
  vec3 bunt = b.rgb / max(b.a, .05);
  if (rel.g > .01) { vec2 w = bahn(q * u_r, max(1.9, u_px * 1.15)); o = mix(o, mix(bunt, o, .2), st(w.x * .8, w.x * .8 + .3, rel.g) * w.y * .9); }

  // Die Kugel ist eine Erhebung im Sand: ein weicher Hang, oben fast so hell wie der Grund
  if (baut) {
    float da = st(.05, .25, u_auf) * (1. - frei) * (1. - .9 * sinkt), rr = r / gross + saum;
    vec3 N = vec3(q / gross, sqrt(max(0., 1. - rr * rr)));
    // Wölbung: hell zur Sonne, dunkel abgewandt, unten hellt der Sand ringsum wieder auf
    float hell = dot(N, SONNE), kugel = hell > .6 ? (hell - .6) * .7 : (hell - .6) * (.5 + .34 * st(.3, -.5, hell));
    kugel += .12 * st(.7, 1., rr) * st(.2, -.5, hell);
    L = L * mix(.8, .55, da) * (1. + .5 * sinkt) * (1. - loch * st(1., .85, r)) + da * st(1.05, .93, rr) * kugel;
    // Hang nach aussen, wie --hoehe-sanft: links oben Licht, rechts unten Halbschatten
    float aus = st(.9, 1.02, rr) * exp(-max(rr - 1., 0.) * 5.) * st(.05, .3, u_auf) * st(1., .8, u_auf);
    L += .3 * aus * max(0., dot(q / max(r, .01), HER));
  }
  float hi = max(L, 0.), sh = max(-L, 0.);
  o = mix(o, licht, .92 * (1. - exp(-3.4 * hi)));
  o = mix(o, schatten, .62 * (1. - exp(-2.3 * sh * sh / (sh + .06))));

  // Schlagschatten nach rechts unten, am Boden satt, weiter weg weich. Liegt das Zeichen frei, ist er kürzer.
  {
    float hoch = sandig ? st(.04, .3, u_auf) * mix(1., .8, st(.55, 1., u_auf)) : .8 * st(.55, .95, u_auf);
    vec2 s = q / gross; float weg = -dot(s, HER), quer = dot(s, vec2(.78, .62)), v = .52 * hoch;
    float fern = length(vec2((weg - v) / (1. + .3 * hoch), quer)), dunkel = st(1.16 + .1 * hoch, .74, fern) * hoch;
    dunkel *= st(baut ? mix(.985, .93, st(.9, .6, u_auf)) : .985, baut ? mix(1.01, 1.07, st(.9, .6, u_auf)) : 1.01, length(s) + saum) * (.55 + .45 * st(1.7, 1., length(s)));
    dunkel *= .62;
    // Liegt das Zeichen frei, gilt überall der gerechnete Schatten
    float echt = max(loch, st(.96, .985, r) * (baut ? st(.42, .62, u_auf) : sandig ? 1. : st(.55, .95, u_auf))) * st(1.75, 1.5, r);
    if (echt > .01 && z.a * frei < .99) dunkel = mix(dunkel, .5 * verdeckt(q, n) + .16 * loch * st(1., .7, r), echt);
    o = mix(o, schatten * wahl(vec3(.82, .76, .72), vec3(.5)), dunkel);
  }

  // Grössere farbige Körner wandern mit den Wellen
  if (r > .97) {
    float viel = mix(.04, .17, u_int) * (.4 + 2. * rel.g) * st(4.5, 1.5, r), winkel = atan(q.y, q.x);
    vec2 k = reiter(q, r, winkel, 84., 190., 336., viel) + reiter(q, r, winkel, 132., 260., 660., viel * .8);
    o = mix(o, bunt, min(1., k.x) * st(1., 1.05, r) * (sandig ? st(.25, .55, u_auf) : st(.6, .95, u_auf)));
  }

  // Das Zeichen: gewölbt, im Spektrum der Marke, mit der Körnung des farbigen Sands
  if (r < 1.03) {
    if (baut) {
      // Der Sand, der noch liegt, wirft einen Schatten auf die Farbe
      kante = clamp(2.6 * (ablauf(q + HER * .055).g * st(.93, .78, u_auf) - dick) + .1, 0., 1.) * st(1., .85, u_auf);
    } else if (u_auf < 1. && u_aufart < .5) {
      // Aus Kreisen: Die Farbe fliesst aus den Rillen in die Form
      frei = st(0., .14, rel.b - 1.03 + 1.3 * st(.44, .88, u_auf) + (n - .5) * .1);
    } else if (u_auf < 1.) {
      // Lichtspur: Eine feine Linie folgt dem Zeichen und zieht die Farbe nach
      vec3 m = texture2D(u_form, blatt(q)).rgb; m.b += (n - .5) * .014;
      float hinter = st(0., .62, u_auf) * 1.1 - m.b, dick = max(.009, 1.2 * u_px / u_r), weit = (1. - m.g) * .25;
      float nach = st(0., .015, hinter), linie = st(dick * 1.6, dick * .5, weit) * nach * st(.92, .7, u_auf);
      float schein = exp(-weit * weit * 260.) * exp(-max(hinter, 0.) * 9.) * nach * st(.9, .6, u_auf);
      vec4 x = texture2D(u_logo, ort(q * min(1., .95 / max(r, .01))), 3.); vec3 farbe = x.rgb / max(x.a, .05);
      o = mix(o, farbe, clamp(.6 * schein + .9 * linie, 0., 1.));
      frei = st(.0, .5, m.g - 1.05 + 1.6 * st(m.b * .1 + .32, m.b * .1 + .74, u_auf) + (n - .5) * .1);
    }
    if (z.a > .003) {
      vec3 c = z.rgb / z.a;
      c *= 1. + (n - .5) * .07;
      // Wölbung aus dem gerechneten Körper: Seitenlicht, Tiefe in den Schnitten, ein weicher Glanz wie auf einer Perle
      vec3 k = stein(q); vec3 N = vec3(k.rg * 2. - 1., 0.); N.z = sqrt(max(.02, 1. - dot(N.xy, N.xy)));
      float hell = dot(N, SONNE), rund = mix(.45, 1.1, st(-.5, .75, hell)) * mix(.75, 1., k.b);
      vec3 satt = c * mix(vec3(dot(c, vec3(.3, .5, .2))), c, 1.2) * vec3(.86, .8, .88); // Schatten bleibt farbig, ohne Grau
      c = mix(max(satt, 0.), c, clamp(rund, 0., 1.)) + c * max(0., rund - 1.);
      c *= 1. - .38 * kante;
      float spitz = max(0., dot(N, normalize(SONNE + vec3(0., 0., 1.))));
      c = 1. - (1. - c) * (1. - (.3 * pow(spitz, 14.) + .28 * pow(spitz, 90.)) * licht);
      // Lichtlauf: ein weicher Glanz kreist in 24 Sekunden um die Mitte
      float w = -TAU * u_t / 24. + 2.2; vec2 m = .62 * vec2(cos(w), sin(w));
      float glanz = .24 * exp(-3.2 * dot(q - m, q - m)) + (baut ? .3 * st(.56, .76, u_auf) * st(1., .8, u_auf) * exp(-9. * pow(dot(q, vec2(-.62, .78)) - mix(1.3, -1.5, st(.58, 1., u_auf)), 2.)) : 0.);
      c = 1. - (1. - c) * (1. - glanz * licht);
      c = mix(c, tief, .18 * glut);
      o = mix(o, c, z.a * frei);
    }
  }

  // Sand rieselt auf denselben Bahnen wie in der Kinofassung, in den Farben des Hangs und des Zeichens
  if (baut && r < 2.4) {
    float raus = max(r - 1., 0.);
    float strom = max(f.b, .75 * ablauf(q + vec2(0., .22)).b) * st(.08, .5, g.y) * st(.06, .2, u_auf) * st(.98, .86, u_auf);
    strom *= r > 1. ? st(.95, .0, raus) * st(.25, -.45, q.y) * st(1., .6, abs(q.x)) : 1.;
    strom *= 1. - loch; // in Öffnung und Kerbe fällt er durch
    strom *= .5 + 1.2 * st(-.2, .45, rinnen(g.x, 11., g.y * .5 - u_auf * 3.));
    float ruhe = mix(1., st(.2, 1., g.y), step(r, 1.));
    vec2 fein = koerner(g, 1.5, 21., strom * 1.15 * ruhe), grob = koerner(g, 2.3, 15., strom * .72 * ruhe);
    vec4 hier = texture2D(u_logo, ort(q * min(1., .93 / max(r, .01))), 4.); vec3 farbe = mix(tief, max(hier.rgb / max(hier.a, .05), vec3(.2, .16, .3)), st(.3, .8, hier.a) * st(.24, .34, length(q - vec2(-.203, -.0428))));
    float mit = st(.18, .3, u_auf); // sobald das Zeichen durchkommt, nimmt der Sand Farbe mit
    vec3 kf = fein.y < .4 ? mix(tief, schatten, .45) : licht, kg = grob.y < .38 ? farbe : grob.y < .62 ? tief : licht;
    if (grob.y < .38) kg = mix(tief, kg, mit);
    float auf = st(.9, 1.05, r) + frei * st(1.03, .99, r); // auf der Sandkugel leiser als im freien Fall und auf der Farbe
    o = mix(o, kf, fein.x * mix(.3, .6, min(auf, 1.))); o = mix(o, kg, grob.x * mix(grob.y < .38 ? .75 * mit + .2 : .42, .85, min(auf, 1.)));
  }
  gl_FragColor = vec4(o, 1.);
}
