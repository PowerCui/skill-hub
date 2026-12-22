# 原生点击动效

网页、Electron 与 WebView 沿用 [ba-click-fx 1.3.9](homepage-study.md)。在已有原生窗口内绘制时，可根据宿主的合成方式选择一套库。两套都能通过 C++20 或 C ABI 接入，无需运行桌面覆盖层应用。

| | 内置 Portable 1.2.0 | 外部桌面 SDK |
| --- | --- | --- |
| 来源 | [随附源码](../assets/BA-ClickFX-Portable/README.md) · [MIT](../assets/BA-ClickFX-Portable/LICENSE) · [第三方声明](../assets/BA-ClickFX-Portable/THIRD_PARTY_NOTICES.md) | [CialloKing/ba-click-fx-desktop](https://github.com/CialloKing/ba-click-fx-desktop) 的 [sdk/render](https://github.com/CialloKing/ba-click-fx-desktop/tree/main/sdk/render) · [GPL v2](https://github.com/CialloKing/ba-click-fx-desktop/blob/main/LICENSE) |
| 适合 | 保留网页视觉默认值，或切换 Unity 风格 | 复用桌面模拟、线性光照和 Bloom 管线 |
| CMake 目标 | `BA::ClickFX`、`BA::ClickFX_C` | `bafx::render`、`bafx::render_c` |
| 渲染路径 | CPU、OpenGL 3.3、GLES 3.0、Windows D3D11 和 WARP | CPU、OpenGL 3.3、GLES 3.0 |
| 输入时钟 | 毫秒 | 纳秒，可用 C++ chrono 转换 |
| 回读与合成 | sRGB RGBA8，调用 `ba::screen` 叠到不透明底图 | 线性浮点 RGBA，按 `fx.rgb + background.rgb * (1 - fx.a)` 合成，再转为显示色彩空间 |

## 运行五帧示例

从技能根目录执行。示例使用 CPU，无需窗口或显卡。CTest 在构建目录输出 PPM 图片，每张从左至右对应独立采样的 **50、100、120、250、450 ms**。每帧使用相同种子从中心点击开始，黑底便于查看光晕。可用支持 PPM 的图像查看器打开。

### 内置库

需要 CMake 3.21+ 和 C++20 编译器。预生成资源已包含在仓库中。

```sh
cmake -S examples/native-click -B build/portable -DCMAKE_BUILD_TYPE=Release
cmake --build build/portable --config Release
ctest --test-dir build/portable -C Release --output-on-failure
```

查看 `build/portable/web.ppm` 和 `build/portable/unity.ppm`。默认使用 Web。Unity 模式调整首帧发射、粒子步进、颜色和网格，先绘制双环，再叠加中心圆盘。只需在创建实例时选择。

```cpp
#include <Engine.hpp>
ba::Engine web;
ba::Engine unity(ba::Options{.profile = ba::Profile::Unity});
```

C 调用方开启 `BAFX_SHARED`，用 `bafx_options_init` 初始化后按需设置 `opt.profile = BAFX_PROFILE_UNITY`。见 [C 示例](../assets/BA-ClickFX-Portable/examples/snapshot.c)和[接口说明](../assets/BA-ClickFX-Portable/README.md)。只使用 CPU 时可在配置内置库时同时传入 `-DBAFX_OPENGL=OFF -DBAFX_D3D11=OFF`。

### 外部桌面 SDK

[上游项目](https://github.com/CialloKing/ba-click-fx-desktop) 的覆盖层应用面向 Windows。这里单独构建其跨平台渲染库，示例通过 `find_package(BAFXRender CONFIG REQUIRED)` 查找已安装的 SDK。仓库不附带该 SDK，不会自动下载或启动它。

需要 Git、CMake 3.25+ 和 C++20 编译器。下面的命令可在 Bash 或 PowerShell 中使用，固定到已合入 [PR #7](https://github.com/CialloKing/ba-click-fx-desktop/pull/7) 的版本。已有安装时可跳到最后三条命令，将 `CMAKE_PREFIX_PATH` 指向实际安装前缀。

```sh
git clone https://github.com/CialloKing/ba-click-fx-desktop.git build/desktop-src
git -C build/desktop-src checkout --detach 4ab6bdbeea4f8986b484db655f54abf35965129b
cmake -S build/desktop-src/sdk/render -B build/sdk -DCMAKE_BUILD_TYPE=Release
cmake --build build/sdk --config Release
cmake --install build/sdk --config Release --prefix build/desktop-sdk

cmake -S examples/native-click -B build/desktop -DCMAKE_BUILD_TYPE=Release -DBA_CLICK_USE_DESKTOP_SDK=ON "-DCMAKE_PREFIX_PATH=${PWD}/build/desktop-sdk"
cmake --build build/desktop --config Release
ctest --test-dir build/desktop -C Release --output-on-failure
```

查看 `build/desktop/desktop.ppm`。示例从线性 RGB 生成黑底 sRGB 预览，保留亮度贡献。接入实际背景时请按[上游渲染与合成说明](https://github.com/CialloKing/ba-click-fx-desktop/blob/4ab6bdbeea4f8986b484db655f54abf35965129b/sdk/render/README.md)处理透明度、设备上下文和纹理生命周期。

## 交互与验收

- 每个表面只转发一次主指针事件。按宿主坐标系处理 DPI、滚动与弹窗映射。特效层不拦截业务事件或抢焦点。
- 按下、移动、抬起和取消共用单调时钟。失焦、隐藏、关闭和启用减少动态效果时清空残留。
- [示例代码](../examples/native-click/main.cpp)检查各时刻是否有可见输出。两种库的随机序列、合成与像素格式不同，示例不要求逐像素相等。
- [独立库验证记录](../assets/BA-ClickFX-Portable/verification.json)区分 Web 版本回归、Unity 黑底截图和后端对照。Unity 模式用 10 个独立截图时刻检查统计指标，其中 5 个时刻再检查固定粒子像素。连续回放以 WARP 为参照。仓库不提供 Unity 工程、截图或外部粒子文件。
