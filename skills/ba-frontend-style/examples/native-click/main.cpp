// Render five independent click samples on black, without a window or GPU.
#include <algorithm>
#include <array>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string_view>
#include <vector>

#ifdef BA_CLICK_USE_DESKTOP_SDK
#include <bafx/render/renderer.hpp>
#else
#include <Engine.hpp>
#endif

constexpr int width = 320, height = 180;
constexpr std::array ages = {50, 100, 120, 250, 450};
constexpr int stripWidth = width * static_cast<int>(ages.size());

#ifdef BA_CLICK_USE_DESKTOP_SDK
// The SDK returns linear RGBA. On black, only the light contribution remains.
std::uint8_t displayByte(float value) {
    if (!std::isfinite(value)) throw std::runtime_error("Non-finite RGB");
    const float x = std::clamp(value, 0.0f, 1.0f);
    const float srgb = x <= 0.0031308f ? 12.92f * x : 1.055f * std::pow(x, 1.0f / 2.4f) - 0.055f;
    return static_cast<std::uint8_t>(std::lround(srgb * 255));
}
#else
// Portable returns an sRGB Screen layer. Over black the RGB bytes are unchanged.
std::uint8_t displayByte(std::uint8_t value) { return value; }
#endif

int main(int argc, char** argv) try {
#ifdef BA_CLICK_USE_DESKTOP_SDK
    if (argc != 2) throw std::runtime_error("Usage: click_strip output.ppm");
    const bafx::fx::Viewport view{width, height};
    bafx::render::Renderer renderer;
    std::vector<float> frame(width * height * 4);
#else
    const bool unity = argc == 3 && std::string_view(argv[2]) == "--unity";
    if (argc != 2 && !unity) throw std::runtime_error("Usage: click_strip output.ppm [--unity]");
    ba::Options options;
    options.seed = 42609;
    if (unity) options.profile = ba::Profile::Unity;
    auto renderer = ba::makeSoftware();
    std::vector<std::uint8_t> frame(width * height * 4);
#endif
    std::vector<std::uint8_t> rgb(stripWidth * height * 3);
    for (std::size_t i = 0; i < ages.size(); ++i) {
#ifdef BA_CLICK_USE_DESKTOP_SDK
        const auto age = std::chrono::milliseconds(ages[i]);
        bafx::fx::Simulation sim(42609);
        sim.pointerDown({width / 2.f, height / 2.f}, view, std::chrono::nanoseconds::zero());
        sim.advance(age);
        renderer.render(sim.snapshot(view, age), view, frame);
#else
        ba::Engine fx(options);
        fx.resize(width, height);
        fx.down(width / 2., height / 2., 1, 0);
        renderer->render(fx.frame(ages[i]), frame);
#endif
        bool visible = false;
        for (int y = 0; y < height; ++y) {
            for (int x = 0; x < width; ++x) {
                for (int c = 0; c < 3; ++c) {
                    const auto v = displayByte(frame[4 * (y * width + x) + c]);
                    rgb[3 * (y * stripWidth + i * width + x) + c] = v;
                    visible |= v != 0;
                }
            }
        }
        if (!visible) throw std::runtime_error("Empty click frame");
    }
    std::ofstream out(argv[1], std::ios::binary);
    out.exceptions(std::ios::badbit | std::ios::failbit);
    out << "P6\n" << stripWidth << ' ' << height << "\n255\n";
    out.write(reinterpret_cast<const char*>(rgb.data()), static_cast<std::streamsize>(rgb.size()));
    out.close();
    return 0;
} catch (const std::exception& error) {
    std::cerr << error.what() << '\n';
    return 1;
}
