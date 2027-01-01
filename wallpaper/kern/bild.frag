// ELANUM Hintergrund, Durchgang 2: Farbe, Körnung, fliegende Körner und das Zeichen.
precision highp float;
uniform sampler2D u_relief, u_logo, u_form;
uniform vec2 u_res, u_c, u_zug; // u_zug: wie weit das Zeichen gerade weggezogen ist, in Radien
uniform float u_r, u_px, u_t, u_int, u_style, u_ton, u_auf, u_aufart;

const float TAU = 6.2831853, DAUER = 6.5; // Sekunden «Aus dem Sand», wie in sand.js
float h1(vec2 v){ vec3 q = fract(vec3(v.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h2(vec2 v){ vec3 q = fract(v.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy) * 2. - 1.; }
float gn(vec2 v){
  vec2 i = floor(v), g = fract(v), s = g * g * (3. - 2. * g), e = vec2(1, 0);
  return 1.5 * mix(mix(dot(h2(i), g), dot(h2(i + e), g - e), s.x), mix(dot(h2(i + e.yx), g - e.yx), dot(h2(i + 1.), g - 1.), s.x), s.y);
}
float st(float a, float b, float x){ float y = clamp((x - a) / (b - a), 0., 1.); return y * y * (3. - 2. * y); }
vec3 wahl(vec3 hell, vec3 tinte){ return u_ton < .5 ? hell : tinte; }
// Mitte und Radius des Zeichens im Bild, erste Bildzeile bei v = 0
vec2 ort(vec2 q){ return vec2(.50068 + q.x * .47973, .50132 - q.y * .47973); }
// NUR KINO
// Farbwechsel der Murmel: Jede Stelle wandert auf der Palette des Logos, von Blau über Violett und Pink nach Orange
// und zurück. Grün kommt nicht vor. Bei weg = 0 bleibt die Farbe genau, wie sie ist.
vec3 in_hsv(vec3 c){
  vec4 k = vec4(0., -1. / 3., 2. / 3., -1.), p = mix(vec4(c.bg, k.wz), vec4(c.gb, k.xy), step(c.b, c.g)), q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y); return vec3(abs(q.z + (q.w - q.y) / (6. * d + .001)), d / (q.x + .001), q.x);
}
vec3 aus_hsv(vec3 c){ vec3 p = abs(fract(c.xxx + vec3(1., 2. / 3., 1. / 3.)) * 6. - 3.); return c.z * mix(vec3(1.), clamp(p - 1., 0., 1.), c.y); }
vec3 wandern(vec3 c, float weg){
  vec3 h = in_hsv(c); float a = h.x < .32 ? h.x + 1. : h.x, u = clamp((a - .555) / .52, 0., 1.);
  return aus_hsv(vec3(fract(a + .26 * (cos(3.14159 * u) - cos(3.14159 * (u + weg)))), h.y, h.z));
}

// ENDE NUR KINO

// u_form: oben links Höhe, Linien und Laufweg, oben rechts der Körper, unten der Ablauf (packen.py)
vec2 blatt(vec2 q){ return vec2(.5, 1. / 3.) * clamp(ort(q), .002, .998); }
float hoehe(vec2 q){ return texture2D(u_form, blatt(q)).r; }
vec3 stein(vec2 q){ return texture2D(u_form, blatt(q) + vec2(.5, 0.)).rgb; }
// r: Licht auf dem Sand, g: Dicke der Schicht, b: wie viel gerade rutscht
vec3 ablaufbild(vec2 q, float k){ vec2 c = clamp(vec2(q.x, -q.y) / 3.2 + .5, .006, .994); return texture2D(u_form, vec2((mod(k, 8.) + c.x) / 8., (4. + floor(k / 8.) + c.y) / 12.)).rgb; }
vec3 ablauf(vec2 q){ float k = clamp(64. * u_auf - 1., 0., 62.999); return mix(ablaufbild(q, floor(k)), ablaufbild(q, floor(k) + 1.), fract(k)); }

// Der Weg des Sands nach unten. Die Kugel hat oben einen Scheitel, von dort laufen Bahnen wie Längengrade hinunter
// und am unteren Rand gerade weiter über den Boden. x: Winkel der Bahn, 0 ist unten. y: Weg seit dem Scheitel.
vec2 gefaelle(vec2 q){
  float unter = 0., rr = dot(q, q);
  if (rr > .998) {
    float x = clamp(q.x, -.96, .96), y = sqrt(1. - x * x);
    if (q.y < 0. && abs(q.x) < .96) { unter = -q.y - y; q = vec2(x, -y); } else { float r = sqrt(rr); unter = r - 1.; q /= r; }
  }
  vec3 p = vec3(q, sqrt(max(0., 1. - dot(q, q))));
  return vec2(atan(p.x, .6 * p.z - .8 * p.y), acos(clamp(.6 * p.y + .8 * p.z, -1., 1.)) + unter);
}
// Rauschen quer zu den Bahnen, ohne Naht oben, wo der Winkel von PI auf -PI springt
float rinnen(float a, float k, float y){ return mix(gn(vec2(a * k, y)), gn(vec2((a - TAU) * k, y)), st(2.6, 3.1416, a)); }
// NUR KINO
// Rieselnder Sand: Jedes Korn bleibt auf seiner Bahn, wird unterwegs schneller und ist kurz verwischt wie im Film.
// Gleiche Wegstücke in der Zeit, darum bewegen sich die Zellen mit dem Korn und nichts springt. x: Korn, y: Zufall je Korn
vec2 riesel(vec2 g, float breit, float takt, float menge){
  float zahl = floor(TAU * u_r / (breit * max(1., u_px))), b = (g.x / TAU + .5) * zahl, bahn = mod(floor(b), zahl);
  float w = h1(vec2(bahn, 3.1)), v = takt * (1.15 * sqrt(g.y + .03) - .78 * DAUER * u_auf * (.85 + .3 * w)) + w * 57.;
  float id = h1(vec2(bahn, floor(v) + 300.)), d = fract(v) - .5;
  return vec2(st(id, id + .2, menge * 1.2) * st(.5, .1, abs(fract(b) - .5)) * st(-.46, .1, d) * st(.46, .2, d), h1(vec2(floor(v) + 300., bahn + 7.)));
}

// Ein Lichtkegel von links oben. Sein Ziel wandert der Spirale nach um die Kugel, einmal in 20 Sekunden.
// Er trifft nur das Zeichen, der Sand bleibt matt.
// Die Lampe steht fest. Wandert das Zeichen beim Wischen, fällt das Licht anders ein.
#define LAMPE (vec3(-1.7, 2.1, 2.3) - vec3(u_zug, 0.))
float kegel(vec3 ort3){
  float w = -TAU * u_t * 30. / 600. + 2.2; vec2 z = .6 * vec2(cos(w), sin(w));
  vec3 ziel = normalize(vec3(z, sqrt(1. - dot(z, z))) - LAMPE), weg = ort3 - LAMPE;
  return st(.9868, .9962, dot(normalize(weg), ziel)) * 11.5 / dot(weg, weg);
}
// Kanten, die dem Licht im Weg stehen, werfen Schatten.
float frei_zum_licht(vec2 q, float h, vec3 l){
  float zu = 0., lang = max(length(l.xy), .05); vec2 d = l.xy / lang;
  for (int i = 1; i < 6; i++) { float w = .04 * float(i); zu = max(zu, hoehe(q + d * w) - h - w * (.5 + 1.1 * l.z / lang)); }
  return 1. - st(-.03, .26, zu);
}

// ENDE NUR KINO

// Farbige Körner, die auf Bahnen um das Zeichen wandern. Jede Bahn ist ein Korn breit und hat ihr eigenes Tempo.
// x: Zufall je Korn, y: Korn oder Lücke
vec2 bahn(vec2 m, float g){
  float k = floor(length(m) / g), zahl = floor(TAU * (k + .5));
  // Nachbarn laufen fast gleich schnell, sonst flimmert es
  float tempo = floor(1.5 + 2.4 / (1. + .5 * k * g / u_r) + .5 * h1(vec2(k, 4.7)));
  float w = fract(atan(m.y, m.x) / TAU + tempo * u_t / 600. + h1(vec2(k, 9.3))) * zahl, z = floor(w);
  return vec2(h1(vec2(z, k)), st(.66, .16, length(vec2(fract(w) - .5, fract(length(m) / g) - .5))));
}
// Grössere Körner reiten mit den Wellen nach aussen, drehen sich und blitzen dabei auf.
// x: Korn, y: sein kleiner Schatten. rum ist ein Vielfaches von viele, sonst springen die Körner nach 600 Sekunden.
vec2 reiter(vec2 q, float r, float a, float viele, float raus, float rum, float menge){
  float je = viele / TAU; vec2 v = vec2(a / TAU * viele + rum * u_t / 600., log(r) * je - raus * u_t / 600.);
  vec2 z = floor(v), d = fract(v) - .5; vec2 id = vec2(mod(z.x, viele), mod(z.y, raus));
  float w = h1(id + 5.3), s = h1(id + 41.9), dreh = TAU * (s + floor(20. + 30. * h1(id + 17.)) * u_t / 600.);
  d -= .28 * vec2(sin(TAU * w + floor(8. + 8. * s) * TAU * u_t / 600.), cos(TAU * s + floor(7. + 8. * w) * TAU * u_t / 600.));
  float mass = TAU / viele * r * u_r, gross = max(1.3, u_px * (.72 + .75 * s * s)); // Abstand in Bildpunkten
  float da = step(1. - menge, w), licht = .45 + .55 * pow(.5 + .5 * cos(dreh), 4.);
  // Bahnen laufen in Richtung des Winkels (x) und nach aussen (y), der Schatten liegt rechts unten
  vec2 n = q / r, sch = vec2(dot(vec2(.62, -.78), vec2(-n.y, n.x)), dot(vec2(.62, -.78), n)) * gross * 1.1;
  return vec2(st(gross * 1.15, gross * .3, length(d * mass)) * licht, st(gross * 1.3, gross * .3, length(d * mass - sch))) * da;
}
// NUR KINO
// Sand, wie ihn die Kugel spiegelt
vec3 sandfarbe(vec2 q){
  float l = (texture2D(u_relief, clamp((q * u_r + u_c) / u_res, 0., 1.)).r - .5) / .9;
  vec3 m = wahl(vec3(.975, .92, .82), vec3(.11, .25, .27));
  return l > 0. ? mix(m, wahl(vec3(1., .988, .953), vec3(.45, .62, .64)), min(1., l * 2.2)) : mix(m, wahl(vec3(.62, .47, .29), vec3(.012, .07, .09)), min(1., -l * 1.5));
}
// Himmel über der Kugel: ein grosses weiches Fenster links oben, ein schmales rechts unten.
// Beide wandern langsam, darum leben die Spiegelungen.
vec3 himmel(vec3 R){
  float w = TAU * u_t / 600.;
  // Wo die Fläche zur Lichtquelle zeigt, steht das Fenster, klar wie auf Glas
  vec2 f = normalize(R + vec3(0., 0., 1.001)).xy + .14 * u_zug;
  // g: Winkel um die Kugel und Abstand von der Mitte, so wölbt es sich mit
  vec2 g = vec2(.73 * (atan(f.y, -f.x) - .87 - .07 * sin(8. * w)), length(f) - .73 - .03 * cos(6. * w));
  float fenster = st(.155, .125, abs(g.x)) * st(.1, .07, abs(g.y));
  vec2 k = R.xy / (.35 + max(R.z, 0.)) - vec2(.95 + .1 * cos(10. * w), -.85);
  float kante = st(.16, .0, abs(.72 * k.x - .69 * k.y)) * st(1.1, .3, abs(.69 * k.x + .72 * k.y));
  vec3 luft = wahl(vec3(.92, .88, .86), vec3(.20, .36, .42)) * (.35 + .5 * max(R.y, 0.));
  return luft + vec3(1., .985, .95) * (1.35 * fenster + .5 * kante);
}

// ENDE NUR KINO

// Körner, die der Wind trägt. lauf: Zellen in 600 Sekunden, ganzzahlig.
float flug(vec2 v, float lauf, float menge){
  v.x -= u_t * lauf / 600.;
  vec2 z = floor(v), d = fract(v) - .5; z.x = mod(z.x, lauf);
  float w = h1(z + 3.7); d.y += (h1(z + 9.1) - .5) * .6;
  return step(1. - menge, w) * exp(-d.x * d.x * 9. - d.y * d.y * 42.);
}

void main(){
  vec2 P = gl_FragCoord.xy, q = (P - u_c) / u_r;
  q += u_zug * st(1.15, 5., length(q)); // weiter aussen bleibt der Sand liegen
  float r = length(q);
  vec2 korn = floor(P / max(1., u_px * .5));
  float n = h1(korn), n2 = h1(korn + 71.3);

  // Grund: Licht von links oben
  float lage = clamp(dot(P / u_res - .5, vec2(.62, -.78)) + .5, 0., 1.);
  vec3 oben = wahl(vec3(1., .969, .902), vec3(.141, .282, .306));
  vec3 mitte = wahl(vec3(.961, .906, .804), vec3(.086, .212, .231));
  vec3 unten = wahl(vec3(.929, .867, .733), vec3(.043, .141, .169));
  vec3 licht = wahl(vec3(1., .988, .953), vec3(.45, .62, .64));
  vec3 tief = wahl(vec3(.62, .47, .29), vec3(.012, .07, .09));
  vec3 o = lage < .5 ? mix(oben, mitte, lage * 2.) : mix(mitte, unten, lage * 2. - 1.);
  o *= 1. + (n - .5) * (u_ton < .5 ? .05 : .16);

  vec4 rel = texture2D(u_relief, P / u_res);
  float L = (rel.r - .5) / .9 + (n - .5) * .03;

  // Farbiger Sand in der Farbe, die das Zeichen an dieser Seite trägt
  vec4 b = texture2D(u_logo, ort(q / max(r, .01) * .8), 6.);
  vec3 bunt = b.rgb / max(b.a, .05) * (.9 + .22 * n2) * (u_ton < .5 ? 1. : 1.25);
  float winkel = atan(q.y, q.x);
  if (rel.g > .01) {
    vec2 w = bahn(q * u_r, max(1.9, u_px * 1.15));
    o = mix(o, mix(bunt, o, .15), st(w.x * .8, w.x * .8 + .3, rel.g) * w.y * .95);
  }

  // Hang: hell zum Licht, warm und halb im Schatten auf der anderen Seite
  float k = .82 + .36 * n2, hi = max(L, 0.), sh = max(-L, 0.);
  hi = (u_ton < .5 ? .86 : .42) * (1. - exp(-3.6 * k * hi * hi / (hi + .03)));
  sh = (u_ton < .5 ? .46 : .74) * (1. - exp(-3.4 * k * sh * sh / (sh + .05)));
  o = mix(o, licht, hi); o = mix(o, tief, sh);

  // Grössere farbige Körner wandern mit den Wellen, in den Rillen am meisten.
  if (r > .97) {
    float viel = mix(.04, .17, u_int) * (u_style < .5 ? 1.2 : .9) * (.5 + 2.2 * rel.g + .8 * st(.05, -.25, L)) * st(5.5, 1.6, r);
    vec2 g = reiter(q, r, winkel, 84., 190., 336., viel) + reiter(q, r, winkel, 132., 260., 660., viel * .8);
    float seit = st(1., 1.05, r) * st(.55, .95, u_auf);
    o = mix(o, tief, min(1., g.y) * .28 * seit); o = mix(o, bunt, min(1., g.x) * seit);
  }

  // Körner im Wind
  float menge = mix(.01, .1, u_int) * .7;
  vec2 f = vec2(.913 * q.x - .407 * q.y, .913 * q.y + .407 * q.x);
  f.y *= 1. - .8 / max(r * r, 1.);
  float s = (flug(f * vec2(7., 42.) + vec2(0., .7 * sin(f.x * 1.3)), 1500., menge) + .8 * flug(f * vec2(10., 64.) + 17., 2700., menge)) * st(-.25, .5, gn(f * vec2(.5, .9) - vec2(0., 7.)));
  o = mix(o, n2 < .45 ? tief : licht, s * (u_ton < .5 ? .5 : .4));

  // Aus dem Sand ist das Zeichen von Anfang an eine Kugel, sonst wölbt es sich, sobald die Farbe da ist.
  bool sandig = u_aufart > .5 && u_aufart < 1.5;
  float rund = sandig ? 1. : st(.56, .96, u_auf), liegt = sandig ? st(.82, .99, u_auf) : rund;
  // Weicher Kontakt auf der Schattenseite, damit die Kugel im Sand liegt.
  if (liegt > 0.) {
    float s0 = dot(q, vec2(.62, -.78)) / max(r, .01); vec2 lo = q - vec2(-.203, -.0428);
    o = mix(o, tief, liegt * (.5 * exp(-max(r - 1., 0.) * 11.) * (.45 + .55 * s0) + .1 * exp(-max(r - 1., 0.) * 30.)) * st(.72, 1., r));
    o = mix(o, tief, liegt * .5 * st(.3, .0, length(lo) - .05) * step(r, .6) * (.55 + .45 * dot(lo, vec2(-.62, .78)) / .27));
  }

  vec3 dunkler = vec3(1.);
  // Die Kugel aus Sand: Schattenseite und Schlagschatten aus Blender, dazu die Rundung, solange sie bedeckt ist
  if (sandig && u_auf < 1. && r < 2.6) {
    vec3 f = ablauf(q); float kugel = st(.1, .34, u_auf) * st(.78, .56, u_auf) * st(1.22, .9, r);
    float weg = st(.03, .42, .5 - f.r) * st(.06, .3, u_auf) * st(.96, .72, u_auf) * st(1.7, 1.1, r), ab = dot(q, vec2(-.62, .78));
    dunkler = mix(vec3(1.), vec3(.44, .36, .29), clamp(.8 * weg + .62 * kugel * st(.25, -1., ab), 0., .92)); o *= dunkler;
    o = mix(o, licht, .5 * kugel * st(.95, .1, length(q - vec2(-.38, .5))));
  }

  // Das Zeichen. Seine Form bleibt, nur Licht und Farbe wandern.
  if (r < 1.2) {
    float da = 1., glut = 0., schatten = 0.;
    vec2 p = q;
    if (u_auf < 1.) {
      if (u_aufart < .5) {
        // Aus Kreisen: Die Farbe fliesst aus den Rillen in die Form, bis sie voll ist.
        float fuell = rel.b - 1.03 + 1.3 * st(.44, .88, u_auf) + (n - .5) * .1;
        da = st(0., .14, fuell); glut = .7 * st(.3, .0, fuell) * st(.9, .7, u_auf);
      } else if (u_aufart < 1.5) {
        // Aus dem Sand: Eine Kugel aus Sand steigt auf, ihre Schicht reisst oben auf und läuft in Rinnen nach unten ab.
        // Jedes Korn liegt fest und rutscht genau einmal weg, sobald die Schicht dünner ist als es selbst: kein Flackern.
        vec3 f = ablauf(q); vec2 g = gefaelle(q);
        float feld = u_r / max(1., 1.2 * u_px), fest = .6 * h1(floor(q * feld) + 513.) + .4 * h1(floor(q * feld * .45) + 229.);
        // Die Rinnen reichen verschieden weit hinunter
        float zunge = st(.08, .6, g.y) * (rinnen(g.x, 5., g.y * .7 + 3.) + .7 * rinnen(g.x, 15., g.y * 1.3 + 40.));
        float dick = f.g * st(.97, .84, u_auf);
        da = st(.0, .16, .55 * fest + .5 * zunge + .3 - 2.25 * dick) * st(.39, .44, u_auf);
        schatten = .42 * st(.02, .3, dick) * da;
      } else {
        // Lichtspur: Das Licht folgt den Linien des Zeichens, lässt die Rücken aufleuchten und zieht die Farbe nach.
        vec3 m = texture2D(u_form, blatt(q)).rgb; m.b += (n - .5) * .014;
        float weit = (1. - m.g) * .25, kopf = st(0., .62, u_auf) * 1.1, hinter = kopf - m.b;
        float dick = max(.009, 1.2 * u_px / u_r), nach = st(0., .015, hinter), anfang = st(.0, .05, m.b);
        float linie = st(dick * 1.6, dick * .5, weit) * nach * st(.92, .7, u_auf);
        float schein = exp(-weit * weit * 260.) * exp(-max(hinter, 0.) * 9.) * nach * anfang * st(1.04, .99, r) * st(.9, .6, u_auf);
        float ruecken = m.r * m.g * exp(-(hinter - .07) * (hinter - .07) * 204.) * nach * anfang * st(.9, .6, u_auf);
        vec4 x = texture2D(u_logo, ort(q * min(1., .95 / max(r, .01))), 3.);
        vec3 farbe = x.rgb / max(x.a, .05);
        o = mix(o, farbe, clamp(.75 * schein + .6 * ruecken, 0., .9));
        o = mix(o, mix(farbe, vec3(1., .985, .95), .8 * exp(-max(hinter, 0.) * 26.)), linie);
        da = st(.0, .5, m.g - 1.05 + 1.6 * st(m.b * .1 + .32, m.b * .1 + .74, u_auf) + (n - .5) * .1);
        glut = .9 * ruecken + .35 * schein;
      }
    }
    vec4 b = texture2D(u_logo, ort(p));
    b *= st(1.02, 1.008, length(p));
    if (b.a > .003 && da > 0.) {
      vec3 c = b.rgb / b.a, flach = c, k3 = stein(p);
      // Die Murmel: glatt poliert, Öffnung, Kerbe, Spirale und Schweif sind hineingeschliffen (koerper.py).
      vec2 nk = 2. * k3.xy - 1.; float ab = length(nk - p);
      nk = mix(nk, p * mix(1., .97, st(.8, 1., r)), max(st(.06, .025, ab), st(.8, .95, r) * st(.3, .1, ab))); // ungeschliffen: genau die Kugel
      float h = hoehe(p), z = sqrt(max(.02, 1. - dot(nk, nk))), offen = k3.b;
      vec3 N = normalize(vec3(nk, z));
      // Licht von links oben. Es wandert langsam, und beim Wischen verschiebt sich der Blick: Beides färbt die Murmel um.
      float w = TAU * u_t / 600.;
      vec3 l0 = normalize(vec3(-.62, .78, .62)), l = normalize(vec3(-.62 + .75 * sin(13. * w), .78 - .55 * sin(9. * w), .62)), blick = normalize(vec3(-.5 * u_zug, 1.));
      float kraft = mix(.6, 1.15, u_int) * st(.7, 1., u_auf);
      c = wandern(clamp(c, 0., 1.), kraft * (.3 * (N.z - dot(N, blick)) + .3 * dot(N, l - l0)));
      // In der Tiefe satter statt grauer
      c = clamp(mix(vec3(dot(c, vec3(.3, .5, .2))), c, 1.1 + .7 * (1. - offen)), 0., 1.);
      vec3 satt = c;
      float hellt = (.74 + .44 * max(dot(N, l0), 0.) * mix(.6, 1., frei_zum_licht(p, h, l0))) * mix(.5, 1., st(0., .9, offen));
      c = pow(c, vec3(mix(1.4, .94, st(.6, 1.15, hellt)))) * mix(.8, 1.03, st(.6, 1.15, hellt)); // dunkler heisst satter, die Farbe bleibt
      // Klare Spiegelung: oben der Himmel, am Rand der Sand mit seinen wandernden Wellen
      vec3 R = vec3(2. * N.z * N.xy, 2. * N.z * N.z - 1.), oben2 = himmel(R);
      vec3 spiegel = mix(sandfarbe(p + R.xy * min(z / max(-R.z, .04), 4.)), oben2, st(-.12, .1, R.z));
      float sicht = st(.3, 1., offen), fres = .06 + .62 * (1. - N.z) * (1. - N.z) * (1. - N.z);
      c = mix(c, 1. - (1. - c) * (1. - .75 * spiegel * (.35 + .65 * c)), clamp(fres * 1.5 * sicht, 0., 1.));
      c += .24 * max(oben2 - .8, 0.) * sicht;
      // Der Lichtkegel: Abstand, Winkel und Schatten sind für jeden Punkt der Kugel gerechnet.
      vec3 ort3 = vec3(p, z), zl = normalize(LAMPE - ort3), H = normalize(zl + vec3(0., 0., 1.));
      float k2 = kegel(ort3) * mix(.55, 1.1, u_int) * (1. + (sandig ? 1.1 * st(.55, .8, u_auf) * st(1., .84, u_auf) : 0.)), nl = max(dot(N, zl), 0.), frei2 = frei_zum_licht(p, h, zl) * mix(.3, 1., offen), nh = max(dot(N, H), 0.);
      vec3 warm = vec3(1., .96, .88);
      c += k2 * frei2 * warm * (satt * .45 * nl + .05 * nl + .6 * pow(nh, 220.) + .1 * pow(nh, 24.));
      c = mix(flach, 1. - exp(-c * 1.0) * (1. - clamp(c, 0., 1.)) / exp(-clamp(c, 0., 1.)), rund);
      c = 1. - (1. - clamp(c, 0., 1.)) * (1. - clamp(.6 * glut, 0., .85));
      o = mix(o, mix(clamp(c, 0., 1.), tief, schatten), b.a * da);
    }
  }
  if (sandig && u_auf < 1. && r < 2.6) {
    // Sand läuft sichtbar über die Kugel, von ihrem Rand hinunter und verläuft sich auf dem Boden
    vec3 f = ablauf(q); vec2 g = gefaelle(q); float raus = max(r - 1., 0.);
    float strom = max(f.b, .75 * ablauf(q + vec2(0., .22)).b) * st(.08, .5, g.y) * (r > 1. ? st(.8, .0, raus) * st(.25, -.45, q.y) * st(1., .6, abs(q.x)) : 1.) * st(.06, .2, u_auf) * st(.98, .86, u_auf);
    strom *= .55 + 1.1 * st(-.2, .45, rinnen(g.x, 11., g.y * .5 - u_auf * 3.));
    vec2 fein = riesel(g, 2., 17., strom), grob = riesel(g, 3.2, 12., strom * .4);
    vec3 dunkel = mix(tief, mitte, .55) * dunkler, hell = mix(mitte, licht, .8) * mix(dunkler, vec3(1.), .28); // im Licht ihrer Umgebung
    o = mix(o, fein.y < .42 ? dunkel : hell, fein.x * .5);
    o = mix(o, grob.y < .35 ? dunkel : hell, grob.x * .7);
    // Staub steigt auf, wo viel Sand in Bewegung ist, und verzieht sich
    vec2 m = q * 1.3 + vec2(-.5, .9) * u_auf; float staub = .5 + .6 * gn(m + 9.) + .4 * gn(m * 2.3 - u_auf * 2. + 31.);
    o = mix(o, licht, clamp(staub, 0., 1.) * .42 * st(.1, .34, u_auf) * st(.86, .5, u_auf) * exp(-3.5 * (r - 1.15) * (r - 1.15)) * st(.9, -.6, q.y));
  }
  // Wie im Kino: Es wird am Rand dunkler, während die Kugel steigt, das Licht kommt mit dem Zeichen zurück.
  if (sandig) {
    float buehne = st(.02, .3, u_auf) * st(.92, .55, u_auf);
    o *= mix(vec3(1.), vec3(.68, .61, .52), buehne * st(1.5, 3.2, r));
  }
  gl_FragColor = vec4(o, 1.);
}
