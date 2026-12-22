#include "Engine.hpp"
#include <algorithm>
#include <cmath>
#include <iostream>
#include <stdexcept>

static void require(bool ok, const char *message) {
  if (!ok)
    throw std::runtime_error(message);
}
static void checkPayload(std::span<const uint8_t> bytes) {
  bool lit = false;
  for (size_t i = 0; i < bytes.size(); i += 4) {
    auto peak = std::max({bytes[i], bytes[i + 1], bytes[i + 2]});
    require(peak <= bytes[i + 3], "RGB exceeds premultiplied capacity");
    lit |= peak > 0;
  }
  require(lit, "empty software payload");
}
static void checkProfiles(ba::Renderer &cpu) {
  ba::Options o;
  require(o.profile == ba::Profile::Web && ba::Frame{}.profile == ba::Profile::Web, "Web default");
  o.seed = 20260716;
  o.profile = ba::Profile::Unity;
  ba::Engine unity(o);
  require(unity.down(25, 25, 1, 0) && unity.active(), "pending click");
  require(unity.move(320, 180, 1, 5), "held pointer");
  auto frame = unity.frame(100);
  require(frame.profile == ba::Profile::Unity && frame.trail.empty(), "Unity first input sample");
  require(frame.disk.size() == 48 && !frame.ring.empty(), "missing click layers");
  require(std::abs((frame.disk[0] + frame.disk[16]) * .5 - 320) < .001, "first update position");
  const double size = std::hypot(frame.disk[8] - frame.disk[0], frame.disk[9] - frame.disk[1]);
  // 100 ms in four steps: the disk is 75 ms old and Custom1 sampled at 50 ms.
  require(std::abs(size - 36.2745) < .002 && std::abs(frame.ring[7] - .6238426) < .0001,
          "burst clock or dissolve phase");
  require(unity.frame(100).ring == frame.ring, "duplicate frame advanced particles");
  require(unity.move(390, 190, 1, 110) && !unity.frame(110).trail.empty(), "missing held trail");
  require(unity.up(1), "release");
  unity.frame(1000);
  require(!unity.active(), "expired Unity click");
  require(unity.down(320, 180, 2, 1000), "second press");
  const auto &zero = unity.frame(1000);
  require(zero.disk.empty() && zero.ring.empty() && zero.triangle.empty() && unity.active(),
          "Unity burst before first positive interval");
  const auto first = unity.frame(1016);
  require(!first.disk.empty() && first.triangle.empty() && first.disk != unity.frame(1032).disk &&
          !unity.frame(1032).triangle.empty(), "Unity birth frame");

  // Isolate the draw order with identical geometry, no shards or Bloom.
  frame.triangle.clear();
  frame.intensity = 0;
  for (size_t i = 4; i < frame.ring.size(); i += 9)
    frame.ring[i] *= .08f;
  std::vector<uint8_t> pixels(size_t(frame.width) * frame.height * 4);
  auto red = [&](ba::Profile profile) {
    frame.profile = profile;
    cpu.render(frame, pixels);
    int sum = 0;
    for (size_t i = 0; i < pixels.size(); i += 4)
      sum += pixels[i];
    return sum;
  };
  const auto unityRed = red(ba::Profile::Unity);
  require(unityRed > 0 && unityRed < red(ba::Profile::Web), "disk must attenuate Unity rings");
}
int main() try {
  auto cpu = ba::makeSoftware();
  require(!cpu->texture(), "unexpected initial image");
  checkProfiles(*cpu);
  ba::Options o;
  o.maxDpr = 1.5;
  o.seed = 42609;
  ba::Engine e(o);
  e.resize(361, 243, 1.5);
  std::vector<uint8_t> pixels(542 * 365 * 4, 255);
  cpu->render(e.frame(0), pixels);
  require(std::all_of(pixels.begin(), pixels.end(), [](auto x) { return x == 0; }), "uncleared pixels");
  e.down(124, 75, 1, 10);
  e.move(310, 200, 1, 30);
  e.up(1);
  auto f = e.frame(55);
  cpu->render(f, pixels);
  checkPayload(pixels);
  cpu->render(f, {});
  auto *borrowed = reinterpret_cast<const uint8_t *>(cpu->texture());
  require(borrowed && std::equal(pixels.begin(), pixels.end(), borrowed), "unstable replay");
  auto bright = pixels;
  f.intensity = 0;
  cpu->render(f, pixels);
  checkPayload(pixels);
  require(pixels != bright, "missing bloom");
  f.disk.clear();
  f.ring.clear();
  f.indices.clear();
  f.triangle.clear();
  cpu->render(f, pixels);
  checkPayload(pixels);
  f.trail.clear();
  f.width = 5;
  f.height = 3;
  f.dpr = 1;
  f.emission = {0, 0, 1, 0, 0, 1, 4, 0, 1, 0, 0, 1, 0, 2, 1, 0, 0, 1};
  pixels.resize(5 * 3 * 4);
  cpu->render(f, pixels);
  require(pixels[0] == 255 && pixels[1] == 0 && pixels[3] == 255 && pixels[40] == 0,
          "orientation or color");
  bool rejected = false;
  try {
    cpu->render(f, std::span<uint8_t>(pixels).first(12));
  } catch (const std::invalid_argument &) {
    rejected = true;
  }
  require(rejected, "short buffer accepted");
  rejected = false;
  f.indices = {0, 1, 2};
  try {
    cpu->render(f, pixels);
  } catch (const std::invalid_argument &) {
    rejected = true;
  }
  require(rejected, "invalid ring indices accepted");
  e.resize(1, 1);
  cpu->render(e.frame(999), pixels);
  require(pixels[3] == 0, "retained expired effect");
  return 0;
} catch (const std::exception &e) {
  std::cerr << e.what() << "\n";
  return 1;
}
