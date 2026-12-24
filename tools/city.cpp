// Draws the city behind the site (src/components/City.astro): roads, blocks, parks, towers and haze, all
// made up from random numbers. There is one grey picture for each colour of light, which says how much of
// that light there is at each point. The page uses them as masks over the colours of the palettes, one on
// top of the other in the order of `names` below.
//
// - cyan: the sky, the haze and some buildings. Always cyan.
// - chosen: the roads and most buildings. It takes the palette the visitor chose.
// - orange, red, white: the other buildings. They keep their colour.
//
// The site doesn't need this to build. To change the city, edit it and run, from this folder
// (one minute on eight cores; needs ImageMagick and libavif):
//
//   g++ -O3 -march=native -ffast-math -fopenmp city.cpp -o /tmp/city
//   /tmp/city /tmp/wide 2560 1440 100
//   /tmp/city /tmp/tall 1080 2160 90
//   for p in {wide,tall}-{cyan,chosen,orange,red,white}; do
//     magick /tmp/$p.pgm /tmp/$p.png && avifenc -q 55 -d 10 -y 400 /tmp/$p.png ../src/assets/city/$p.avif
//   done
//
// Ten bits (-d 10) matter: with eight, the sky shows stripes.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <string>
#include <vector>
using std::max, std::min;

// The colours of light, from the bottom layer to the top one.
enum Colour { CYAN, CHOSEN, ORANGE, RED, WHITE, COLOURS };
const char *names[COLOURS] = {"cyan", "chosen", "orange", "red", "white"};
// Of the buildings, this many take the chosen colour. The others are shared out evenly between the four.
const float MOST = 0.55f;

struct Light {
  float of[COLOURS] = {};
  Light &operator+=(const Light &b) { for (int c = 0; c < COLOURS; c++) of[c] += b.of[c]; return *this; }
  Light operator*(float k) const { Light a; for (int c = 0; c < COLOURS; c++) a.of[c] = of[c] * k; return a; }
  float all() const { float sum = 0; for (float x : of) sum += x; return sum; }
};

struct V { float x, y, z; };
V operator+(V a, V b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
V operator*(V a, float k) { return {a.x * k, a.y * k, a.z * k}; }
float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
V unit(V a) { return a * (1 / std::sqrt(dot(a, a))); }

uint32_t mix(uint32_t h) { h ^= h >> 16; h *= 0x7feb352d; h ^= h >> 15; h *= 0x846ca68b; return h ^ (h >> 16); }
uint32_t key(int a, int b, int c = 0, int d = 0) { return mix(a * 73856093u ^ mix(b * 19349663u ^ mix(c * 83492791u ^ mix(d + 7)))); }
float chance(uint32_t h) { return (mix(h) >> 8) * (1.f / 16777216.f); }
struct Dice { uint32_t s; float operator()() { s = s * 1664525 + 1013904223; return (mix(s) >> 8) * (1.f / 16777216.f); } };

float smooth(float a, float b, float x) { x = min(1.f, max(0.f, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
float noise(float x, float y) {
  int i = (int)std::floor(x), j = (int)std::floor(y); float u = smooth(0, 1, x - i), v = smooth(0, 1, y - j);
  auto at = [&](int a, int b) { return chance(key(a, b, 991)); };
  return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
}

const float FAR = 150, KERB = 0.045f;
// Half of the width of the road on line `n` of the plan. Every third one is a main road, and the avenue
// runs along x = 0 to the horizon. Line `n` is where x (or z, when `across`) is `n`.
bool isMain(int n) { return n % 3 == 0; }
float half(int n, bool across) { return !across && n == 0 ? 0.42f : isMain(n) ? 0.3f : 0.13f; }
// One road bends through the plan, from the left to the right of the avenue. This is how far a point is
// from the middle of it.
const float BEND = 0.32f;
float fromBend(float x, float z) {
  float t = min(1.f, max(0.f, (z - 3) / 30)), at = -10 + 22 * t * t * (3 - 2 * t), slope = 22 * 6 * t * (1 - t) / 30;
  return std::fabs(x - at) / std::sqrt(1 + slope * slope);
}
struct Box { float x0, x1, z0, z1, y0, y1; uint32_t id; float rim, corner, rooms; Colour colour; };
struct Cell { Box box[12]; int count = 0; float top = 0; };

const int NX = 110, NZ = 160;
std::vector<Cell> cells((2 * NX) * NZ);
Cell *cellAt(int i, int k) { return i < -NX || i >= NX || k < 0 || k >= NZ ? nullptr : &cells[(i + NX) * NZ + k]; }

// Low nearly everywhere, high in a few centres: beside the avenue, far away, and smaller ones to the left.
float centreAt(int i, int k) {
  auto hill = [&](float cx, float cz, float r, float amount) {
    float dx = i - cx, dz = k - cz; return amount * std::exp(-(dx * dx + dz * dz * 0.5f) / (r * r)); };
  return hill(6, 40, 7, 1.3f) + hill(-9, 47, 6, 0.95f) + hill(-27, 58, 8, 0.8f) + hill(-45, 80, 11, 0.8f) + hill(27, 50, 8, 0.75f);
}
// Dark parks: open ground without small streets.
bool isPark(int i, int k) { return noise(i / 5.f + 40, k / 6.f) > 0.57f && centreAt(i, k) < 0.3f; }
bool hasStreet(int n, int cell, bool across) {
  return isMain(n) || !(across ? isPark(cell, n) && isPark(cell, n - 1) : isPark(n, cell) && isPark(n - 1, cell));
}

void block(int i, int k) {
  Cell &c = *cellAt(i, k);
  uint32_t h = key(i, k);
  float x0 = i + half(i, false), x1 = i + 1 - half(i + 1, false), z0 = k + half(k, true), z1 = k + 1 - half(k + 1, true);
  float centre = centreAt(i, k);
  // Some other plots are left open too, so that the roads behind them can be seen.
  if (chance(h + 21) < (isPark(i, k) ? 0.93f : 0.34f)) return;
  int parts = chance(h + 1) < 0.5f ? 1 : chance(h + 2) < 0.75f ? 2 : 4;
  bool turned = chance(h + 3) < 0.5f;
  for (int p = 0; p < parts; p++) {
    uint32_t b = key(i, k, p + 1);
    if (parts > 1 && chance(b + 22) < 0.2f) continue;
    float ax = x0, bx = x1, az = z0, bz = z1, gap = 0.03f;
    if (parts == 4 || (parts == 2 && turned)) { float m = (x0 + x1) / 2; if (p & 1) ax = m + gap; else bx = m - gap; }
    if (parts == 4 || (parts == 2 && !turned)) { float m = (z0 + z1) / 2; if ((parts == 4 ? p >> 1 : p) & 1) az = m + gap; else bz = m - gap; }
    bool blocked = false;
    for (int e = 0; e < 9; e++) blocked |= fromBend(ax + (bx - ax) * (e % 3) / 2, az + (bz - az) * (e / 3) / 2) < BEND + 0.05f;
    if (blocked) continue;
    float r = chance(b), tall = std::pow(chance(b + 5), 3.2f);
    float height = 0.1f + 0.4f * r * r + (chance(b + 24) < 0.05f ? 0.7f * chance(b + 25) : 0) + (chance(b + 23) < 0.6f ? centre * (0.4f + 7.5f * tall) : 0);
    if (k < 10) height = min(height, 0.45f);
    int tiers = height > 1.2f ? 2 + (chance(b + 7) < 0.5f) : 1 + (chance(b + 7) < 0.35f);
    float y = 0;
    float rim = chance(b + 8) < 0.26f ? 0.2f + 0.8f * chance(b + 9) : 0.03f;
    float corner = height > 1.1f && chance(b + 10) < 0.3f ? 0.5f + 0.5f * chance(b + 11) : 0;
    float rooms = chance(b + 12) < 0.4f ? 0.3f + 0.9f * chance(b + 13) : 0.07f;
    const Colour others[] = {CYAN, ORANGE, RED, WHITE};
    Colour colour = chance(b + 30) < MOST ? CHOSEN : others[(int)(chance(b + 31) * 4)];
    for (int t = 0; t < tiers; t++) {
      float top = t == tiers - 1 ? height : height * (tiers == 2 ? 0.55f + 0.3f * chance(b + 14) : (t == 0 ? 0.45f : 0.78f));
      c.box[c.count++] = {ax, bx, az, bz, y, top, b + 100 * t, rim * (t == tiers - 1 ? 1.f : 0.5f), corner, rooms, colour};
      float in = 0.12f + 0.12f * chance(b + 15 + t), wx = (bx - ax) * in, wz = (bz - az) * in;
      ax += wx; bx -= wx; az += wz; bz -= wz; y = top;
    }
    c.top = max(c.top, height);
  }
}

struct Hit { float t = 1e9f; const Box *box = nullptr; int axis = -1; bool ground = false; };

Hit trace(V o, V d) {
  Hit hit;
  if (d.y < 0) { hit.t = -o.y / d.y; hit.ground = true; }
  V inv = {1 / d.x, 1 / d.y, 1 / d.z};
  int i = (int)std::floor(o.x), k = (int)std::floor(o.z), si = d.x > 0 ? 1 : -1, sk = d.z > 0 ? 1 : -1;
  float tx = ((d.x > 0 ? i + 1 : i) - o.x) * inv.x, tz = ((d.z > 0 ? k + 1 : k) - o.z) * inv.z;
  float dx = std::fabs(inv.x), dz = std::fabs(inv.z), enter = 0;
  while (enter < min(hit.t, FAR)) {
    float leave = min(tx, tz);
    if (Cell *c = cellAt(i, k)) {
      float low = o.y + d.y * (d.y < 0 ? leave : enter);
      if (low < c->top) for (int n = 0; n < c->count; n++) {
        const Box &b = c->box[n];
        float x0 = (b.x0 - o.x) * inv.x, x1 = (b.x1 - o.x) * inv.x, y0 = (b.y0 - o.y) * inv.y, y1 = (b.y1 - o.y) * inv.y, z0 = (b.z0 - o.z) * inv.z, z1 = (b.z1 - o.z) * inv.z;
        float nx = min(x0, x1), ny = min(y0, y1), nz = min(z0, z1);
        float in = max(nx, max(ny, nz)), out = min(max(x0, x1), min(max(y0, y1), max(z0, z1)));
        if (in > 1e-4f && in < out && in < hit.t) hit = {in, &b, in == nx ? 0 : in == ny ? 1 : 2, false};
      }
    } else if ((k >= NZ && sk > 0) || (i >= NX && si > 0) || (i < -NX && si < 0) || (k < 0 && sk < 0)) break;
    if (d.y > 0 && o.y + d.y * enter > 14) break;
    enter = leave;
    if (tx < tz) { tx += dx; i += si; } else { tz += dz; k += sk; }
  }
  if (hit.t > FAR) hit = {};
  return hit;
}

// Light in the air, in a direction. Strongest above the end of the avenue.
float air(V d) {
  float up = max(0.f, d.y), side = std::atan2(d.x, d.z);
  float towards = std::exp(-side * side / 0.16f);
  float wide = 0.011f + 0.034f * towards;
  float cloud = 0;
  if (up > 0.02f) {
    float s = 0.9f / (up + 0.12f), x = d.x * s, z = d.z * s;
    cloud = noise(x * 1.1f, z * 1.9f) * 0.55f + noise(x * 2.7f + 9, z * 4.3f) * 0.3f + noise(x * 6.f, z * 9.f + 4) * 0.15f;
    cloud = smooth(0.35f, 0.85f, cloud) * smooth(0.02f, 0.18f, up) * (0.003f + 0.009f * towards);
  }
  return wide * std::exp(-up / 0.075f) + (0.004f + 0.010f * towards) * std::exp(-up / 0.28f) + cloud;
}

Light glow(const Hit &h, V p, float away) {
  Light out;
  // Lines near the eye are thick on screen, so they are dimmer. The city should be quiet at the bottom.
  float calm = 0.16f + 0.84f * smooth(3, 26, away);
  if (h.ground) {
    float near = 0.22f + 0.78f * smooth(4, 18, away), light = 0, paved = 0;
    float bend = fromBend(p.x, p.z);
    auto line = [](float d, float width) { return std::fabs(d) < width ? 1.f : 0.f; };
    if (bend < BEND) paved = 1, light += 1.2f * line(bend - BEND + KERB, 0.009f) + 0.3f * line(bend, 0.006f);
    for (int across = 0; across < 2; across++) {
      float along = across ? p.x : p.z, side = across ? p.z : p.x;
      int n = (int)std::floor(side + 0.5f), m = (int)std::floor(along + 0.5f);
      float d = std::fabs(side - n), wide = half(n, across), toCrossing = std::fabs(along - m) - half(m, !across) + KERB;
      if (d > wide || bend < BEND) continue;
      bool main = isMain(n);
      if (!main && !hasStreet(n, (int)std::floor(along), across)) continue;
      paved = max(paved, main ? 1.f : 0.4f);
      if (toCrossing < 0 && hasStreet(m, (int)std::floor(side), !across)) continue;
      float street = main ? 1.1f : chance(key(n, across, 5)) < 0.4f ? 0.3f : 0.05f;
      light += street * line(d - wide + KERB, main ? 0.009f : 0.006f);
      if (main) light += 0.4f * line(d, 0.006f) * (along * 2.5f - std::floor(along * 2.5f) < 0.5f);
    }
    out.of[CHOSEN] = light * near;
    out.of[CYAN] = 0.013f * paved + 0.005f;
    return out;
  }
  const Box &b = *h.box;
  float e = 0.009f, light = 0;
  float dx = min(p.x - b.x0, b.x1 - p.x), dz = min(p.z - b.z0, b.z1 - p.z);
  if (h.axis == 1) {
    out.of[b.colour] = min(dx, dz) < e ? b.rim * 1.1f * calm : 0;
    out.of[CYAN] += 0.0025f;
    return out;
  }
  float side = h.axis == 0 ? dz : dx, along = h.axis == 0 ? p.z : p.x;
  if (b.y1 - p.y < e) light += b.rim * 1.6f;
  if (side < 0.007f) light += b.corner * 1.1f;
  // Lit floors: thin rows, broken into rooms.
  float floorHeight = 0.075f; int row = (int)(p.y / floorHeight); float fy = p.y / floorHeight - row;
  if (fy > 0.4f && fy < 0.72f && side > 0.02f && b.y1 - p.y > 0.04f) {
    uint32_t f = key(row, b.id, h.axis);
    float len = 0.03f + 0.09f * chance(f); int room = (int)std::floor(along / len + chance(f + 1) * 9);
    if (chance(f + 2) < 0.55f && chance(key(room, f)) < 0.5f) light += b.rooms * (0.12f + 0.35f * chance(key(room, f, 3)));
  }
  // Light from the street climbs the walls a little.
  out.of[b.colour] = light * calm;
  out.of[CHOSEN] += 0.025f * std::exp(-p.y / 0.16f);
  out.of[CYAN] += 0.003f;
  return out;
}

Light radiance(V o, V d, Dice &roll, int depth, float travelled = 0) {
  Hit h = trace(o, d);
  // Haze lies low, so a ray that goes up leaves it.
  float reach = min(h.t, FAR), density = 0.017f, fall = 0.16f, climb = d.y * fall;
  float amount = std::fabs(climb) < 1e-4f ? reach : (1 - std::exp(-climb * reach)) / climb;
  float clear = std::exp(-density * std::exp(-fall * o.y) * 1.9f * amount);
  V flat = unit({d.x, max(d.y, 0.f), d.z});
  Light light;
  if (h.t > FAR) { light.of[CYAN] = air(d); return light; }
  V p = o + d * h.t;
  light = glow(h, p, h.t + travelled);
  if (depth > 0) {
    V n = h.ground ? V{0, 1, 0} : h.axis == 0 ? V{d.x > 0 ? -1.f : 1.f, 0, 0} : h.axis == 1 ? V{0, 1, 0} : V{0, 0, d.z > 0 ? -1.f : 1.f};
    float facing = -dot(d, n), f = 0.045f + 0.955f * std::pow(1 - max(0.f, facing), 5.f);
    if (h.ground) f *= 0.75f;
    V r = d + n * (2 * facing); float rough = h.ground ? 0.05f : 0.012f;
    r = unit({r.x + rough * (roll() - 0.5f), r.y + rough * (roll() - 0.5f), r.z + rough * (roll() - 0.5f)});
    if (dot(r, n) > 0.001f) light += radiance(p + n * 2e-4f, r, roll, depth - 1, h.t) * f;
  }
  light = light * clear;
  light.of[CYAN] += air(flat) * (1 - clear);
  return light;
}

void blur(std::vector<float> &a, int w, int h, float sigma) {
  int r = (int)(sigma * 3); std::vector<float> k(r + 1), b(a.size()); float sum = 0;
  for (int i = 0; i <= r; i++) sum += (k[i] = std::exp(-i * i / (2 * sigma * sigma))) * (i ? 2 : 1);
  for (float &x : k) x /= sum;
#pragma omp parallel for
  for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) { float s = k[0] * a[y * w + x]; for (int i = 1; i <= r; i++) s += k[i] * (a[y * w + max(0, x - i)] + a[y * w + min(w - 1, x + i)]); b[y * w + x] = s; }
#pragma omp parallel for
  for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) { float s = k[0] * b[y * w + x]; for (int i = 1; i <= r; i++) s += k[i] * (b[max(0, y - i) * w + x] + b[min(h - 1, y + i) * w + x]); a[y * w + x] = s; }
}

int main(int n, char **arg) {
  if (n < 5) return puts("Usage: city name width height samples"), 1;
  int w = atoi(arg[2]), h = atoi(arg[3]), samples = atoi(arg[4]);
  bool tall = h > w; // for phones
  for (int i = -NX; i < NX; i++) for (int k = 0; k < NZ; k++) block(i, k);
  // The eye is high above the avenue. The picture is shifted instead of tilted, so that towers stay upright.
  V eye = {tall ? -1.6f : -0.9f, 3.1f, -2.5f};
  float zoom = tall ? 2.1f : 1.4f;                  // half of the width, at distance 1, is 1 / zoom
  float yaw = tall ? -0.12f : -0.26f;                // turns the end of the avenue to the right
  float horizon = tall ? 0.55f : 0.52f;               // from the top
  float cy = std::cos(yaw), sy = std::sin(yaw);
  std::vector<float> image[COLOURS];
  for (auto &layer : image) layer.resize(w * h);
#pragma omp parallel for schedule(dynamic, 4)
  for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) {
    Dice roll{key(x, y, 77)}; Light sum;
    for (int s = 0; s < samples; s++) {
      float u = ((x + roll()) / w * 2 - 1) / zoom, v = (horizon - (y + roll()) / h) * 2 * h / w / zoom;
      V d = unit({u * cy + sy, v, cy - u * sy});
      Light ray = radiance(eye, d, roll, 2);
      sum += ray * min(1.f, 6 / max(ray.all(), 1e-6f));
    }
    for (int c = 0; c < COLOURS; c++) image[c][y * w + x] = sum.of[c] / samples;
  }
  float unitSize = max(w, h) / 2560.f;
  for (auto &layer : image) {
    std::vector<float> small = layer, large = layer;
    blur(small, w, h, 3 * unitSize); blur(large, w, h, 22 * unitSize);
    for (int i = 0; i < w * h; i++) layer[i] = layer[i] * 0.8f + small[i] * 0.25f + large[i] * 0.2f;
  }
  // How strong all light together is on the page, and how much of that each colour has. A layer hides part of
  // the ones below it, so those get stronger by as much as they lose.
  for (int i = 0; i < w * h; i++) {
    float all = 0; for (auto &layer : image) all += layer[i];
    float strength = std::pow(1 - std::exp(-all * 3.f), 1 / 2.f);
    strength = min(1.f, max(0.f, strength - 0.1f) / 0.9f); // the darkest sky is left fully dark, so it meets the page's own background
    float seen = 1;
    for (int c = COLOURS - 1; c >= 0; c--) {
      float share = strength * image[c][i] / max(all, 1e-9f);
      image[c][i] = seen > 1e-4f ? min(1.f, share / seen) : 0;
      seen -= share;
    }
  }
  for (int c = 0; c < COLOURS; c++) {
    FILE *f = fopen((std::string(arg[1]) + "-" + names[c] + ".pgm").c_str(), "wb"); fprintf(f, "P5\n%d %d\n65535\n", w, h);
    for (float l : image[c]) { int v = (int)(l * 65535); fputc(v >> 8, f); fputc(v & 255, f); }
    fclose(f);
  }
}
