// ELANUM Hintergrund, Durchgang 1: das Relief im Sand.
// Läuft in halber Auflösung. Rot: Licht auf dem Hang, Grün: farbiger Sand,
// Blau: Nähe zu den Kreisen beim Aufbau. u_form kommt aus form.py.
// Alle Bewegungen gehen in 600 Sekunden auf, darum beginnt u_t nahtlos neu.
precision highp float;
uniform sampler2D u_form;
uniform vec2 u_res, u_c, u_zug; // u_zug: wie weit das Zeichen gerade weggezogen ist, in Radien
uniform float u_r, u_t, u_int, u_style, u_auf, u_aufart;

const float TAU = 6.2831853, W = TAU / 600., RING = .24059; // log(1.272), Abstand der Sandwellen
const vec2 LICHT = vec2(-.62, .78);

vec2 h2(vec2 v){ vec3 q = fract(v.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy) * 2. - 1.; }
float gn(vec2 v){
  vec2 i = floor(v), g = fract(v), s = g * g * g * (g * (g * 6. - 15.) + 10.), e = vec2(1, 0);
  return 1.5 * mix(mix(dot(h2(i), g), dot(h2(i + e), g - e), s.x), mix(dot(h2(i + e.yx), g - e.yx), dot(h2(i + 1.), g - 1.), s.x), s.y);
}
float st(float a, float b, float x){ float y = clamp((x - a) / (b - a), 0., 1.); return y * y * (3. - 2. * y); }
// Der Wind dreht in zehn Minuten einmal um die Windrose.
vec2 wind(float weit, float ab){ return weit * vec2(cos(W * u_t + ab), sin(W * u_t + ab)) + 31.; }
// Ein Kamm im Sand: runder Rücken, schmale Rille.
float kamm(float p){ float c = .5 + .5 * cos(TAU * p); return c * (.55 + .45 * c); }

// Ein Konstruktionskreis des Zeichens, als Rille in den Sand gezogen.
// k.x: Höhe, k.y: farbiger Sand, k.z: Nähe zur nächsten Rille, von dort füllt sich die Form.
void kreis(vec2 q, vec3 o, float i, inout vec3 k){
  vec2 m = q - o.xy; float d = length(m) - o.z, x = d / .024;
  float weg = st(.02 + i * .06, .25 + i * .06, u_auf) * 1.06, wo = fract(atan(m.y, m.x) / TAU + .29 * i);
  float da = st(weg, weg - .05, wo) * mix(st(.0, .05, wo), 1., st(.92, 1.05, weg)), rille = exp(-x * x) * da;
  k.x += (-rille + .55 * exp(-(abs(x) - 1.9) * (abs(x) - 1.9)) * da) * .024;
  k.y = max(k.y, rille); k.z = max(k.z, da * (1. - min(1., abs(d) / .42)));
}
// Fünf der 14 Kreise, aus denen das Zeichen gebaut ist. Werte aus
// assets/ELANUM-Konstruktion-Harmonic.svg, Mitte und Radius in Teilen des Aussenkreises.
vec3 kreise(vec2 q){
  vec3 k = vec3(0.);
  kreis(q, vec3(-0.2030, -0.0428, 0.2662), 0., k); // Öffnung
  kreis(q, vec3(-0.0828, -0.1838, 0.4308), 1., k); // untere Linie
  kreis(q, vec3(-0.1514, -0.0023, 0.4859), 2., k); // obere Linie
  kreis(q, vec3(0.6965, 0.3233, 0.3387), 3., k);   // Kerbe
  kreis(q, vec3(0.0000, 0.0000, 1.0000), 4., k);   // Aussenkreis
  return k;
}

// Höhe der Falten, Nähe zur Linie, Laufweg des Lichts
vec3 form(vec2 q){ return length(q) < 1.04 ? texture2D(u_form, vec2(.5, 1. / 3.) * clamp(vec2(.50068 + q.x * .47973, .50132 - q.y * .47973), .002, .998)).rgb : vec3(0.); }

// Ablauf «Aus dem Sand», in Blender und rutsch.py gerechnet: 64 Bilder, 1,6 Radien weit.
// r: Licht auf dem Sand, g: Dicke der Schicht, b: wie viel rutscht
vec3 ablaufbild(vec2 q, float k){ vec2 c = clamp(vec2(q.x, -q.y) / 3.2 + .5, .006, .994); return texture2D(u_form, vec2((mod(k, 8.) + c.x) / 8., (4. + floor(k / 8.) + c.y) / 12.)).rgb; }
vec3 ablauf(vec2 q){ float k = clamp(64. * u_auf - 1., 0., 62.999); return mix(ablaufbild(q, floor(k)), ablaufbild(q, floor(k) + 1.), fract(k)); }

// Rauschen entlang des Winkels, ohne Naht links, wo der Winkel von PI auf -PI springt
float rund(float a, float k, vec2 o){ return mix(gn(vec2(a * k, 0.) + o), gn(vec2((a - TAU) * k, 0.) + o), st(2.6, 3.1416, a)); }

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

// x: Höhe, y: farbiger Sand, z: Nähe zur nächsten Rille
vec3 sand(vec2 q){
  float r = max(length(q), .2), nah = st(.98, 1.3, r);
  vec2 n = q / r;
  float duene = .16 * gn(q * .55 + wind(7., 0.)) + .05 * gn(q * 1.5 + wind(11., 2.));
  float h = 0., f = 0., a = atan(q.y, q.x);
  // Beim Aufbau schiebt das Zeichen die Wellen vor sich her, von innen nach aussen.
#ifdef WEB
  // In Website und App laufen die Wellen schon los, während die Kugel aufsteigt
  float ring = u_aufart > .5 && u_aufart < 1.5 ? st(-.15, .6, u_auf) : st(.3, 1.08, u_auf), lauf = .9 + 9. * pow(ring, 1.6), da = st(lauf, lauf - 1.1, r);
#else
  float ring = u_aufart > .5 && u_aufart < 1.5 ? st(.6, 1.12, u_auf) : st(.3, 1.08, u_auf), lauf = .9 + 9. * pow(ring, 1.6), da = st(lauf, lauf - 1.1, r);
#endif
  if (u_style < .5) {
    // Wellen: Ringe laufen vom Zeichen nach aussen, je 1,272-mal weiter.
    float rr = r * (1. + .085 * st(1., 2.4, r) * gn(q * .8 + wind(9., 1.)) + .05 * gn(n * 1.5 + wind(5., 4.)));
    float k = kamm(log(rr) / RING - u_t * 78. / 600.);
    h = .05 * pow(r, .8) * k * (.62 + .6 * gn(q * .42 + wind(8., 3.))) * mix(1., .5, st(1.6, 5., r));
    // In einzelnen Rillen scheint farbiger Sand hervor, wie auf der Website.
    f = .62 * st(.3, .02, k) * st(.08, .42, rund(a, 1.3, vec2(0., log(r) * 2.2) + wind(6., 2.))) * st(5., 2., r);
  } else {
    // Farbsand: eine Spirale im Sand. In ihren Rillen liegt ein Hauch der Farbe des Zeichens.
    float rr = r * (1. + .06 * gn(q * .75 + wind(9., 2.)) * st(1., 2., r));
    float k = kamm(log(rr) / RING * .62 - 2. * a / TAU - u_t * 60. / 600.);
    h = .078 * pow(r, .8) * k * mix(1., .45, st(1.8, 5., r)) * (.75 + .45 * gn(q * .5 + wind(8., 3.)));
    f = .68 * st(.42, .03, k) * st(3.3, .9, r) * (.6 + .9 * gn(q * .7 + wind(12., 1.)));
  }
  h *= nah * da; f *= da * st(.96, 1.04, r);
  // «Aus dem Sand»: Zuerst wölbt sich der Sand über dem Zeichen, dann rutscht er ab.
  float huegel = 0., rand = 0.;
  if (u_auf < 1. && u_aufart < .5) {
    vec3 k = kreise(q); float zu = st(.74, .52, u_auf); // am Schluss schliesst sich der Sand
    huegel = k.x * zu; f = max(f, .95 * k.y * zu); rand = k.z;
  } else if (u_auf < 1. && u_aufart < 1.5) {
    // Der Hang kommt fertig gerechnet aus ablauf(), hier nur das Geriesel, wo gerade Sand rutscht.
    vec2 g = gefaelle(q); float weg = 2. * sqrt(g.y + .05), rutscht = ablauf(q).b * st(.1, .45, g.y);
    huegel = .004 * rutscht * (rund(g.x, 9., vec2(0., weg * 2.2 - u_auf * 11.)) + .6 * rund(g.x, 24., vec2(5., 5. + weg * 3. - u_auf * 18.)));
  } else if (u_auf < 1.) {
    // Lichtspur: Wo das Licht durch ist, steht die Falte als Relief im Sand.
    vec3 m = form(q); float lauf2 = st(0., .62, u_auf) * 1.1;
    float durch = max(st(m.z, m.z + .2, lauf2) * st(.5, .95, m.y), st(.3, .6, u_auf)), x = (1. - m.y) / .07;
    huegel = (.17 * m.x * st(1.02, .95, length(q)) * durch - .014 * exp(-x * x) * st(m.z, m.z + .02, lauf2)) * st(.98, .7, u_auf);
  }
  // Die Kugel liegt halb im Sand, rundherum ein schmaler Kragen.
  { float x = (length(q) - 1.07) / .075; huegel += .022 * exp(-x * x) * st(u_aufart > .5 && u_aufart < 1.5 ? .84 : .6, .99, u_auf) * (1. + .5 * gn(n * 3. + 8.)); }
  return vec3((h + duene * .55) * mix(.35, 1.25, u_int) + huegel, f, rand);
}

void main(){
  vec2 q = (gl_FragCoord.xy - u_c) / u_r;
  q += u_zug * st(1.15, 5., length(q)); // weiter aussen bleibt der Sand liegen
  const float E = .016;
  vec3 a = sand(q), b = sand(q + LICHT * E);
  float L = (a.x - b.x) / E;
  if (u_auf < 1. && u_aufart > .5 && u_aufart < 1.5) { float l = (ablauf(q).r - .5) * st(1.7, 1.15, length(q)); L += st(.0, .04, u_auf) * (l > 0. ? .95 : 1.3) * l; }
  gl_FragColor = vec4(clamp(.5 + .9 * L, 0., 1.), clamp(a.y * mix(.5, 1.25, u_int), 0., 1.), a.z, 1.);
}
