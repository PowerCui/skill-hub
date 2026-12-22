# BA Frontend Style

<p align="center">
  <a href="https://github.com/Tommhy0/ba-frontend-style/stargazers"><img src="badges/stars.svg" alt="GitHub Stars"></a>
  <a href="CHANGELOG.md"><img src="badges/version.svg" alt="技能版本"></a>
  <a href="LICENSE"><img src="badges/license.svg" alt="MIT"></a>
</p>

<p align="center">
  <a href="#快速预览"><img src="badges/preview.svg" alt="快速预览"></a>
  <a href="#用在你的项目里"><img src="badges/integration.svg" alt="接入指南"></a>
  <a href="examples/word-ladder/README.md"><img src="badges/word-ladder.svg" alt="词梯示例"></a>
</p>

把《蔚蓝档案》风格用在你已有的网页、桌面程序或游戏工具里。这个技能提供配色、字体、组件和动效的设计规则，也附带可以直接运行的网页示例。适合给现有项目换一套界面，或者从工作台示例开始做新界面。

## 快速预览

需要 Git、Python 3 和浏览器。在终端运行：

```bash
git clone https://github.com/Tommhy0/ba-frontend-style.git
cd ba-frontend-style
python -m http.server 8765 --bind 127.0.0.1
```

打开 [http://127.0.0.1:8765/examples/demo.html](http://127.0.0.1:8765/examples/demo.html)。Windows 如果使用 Python 启动器，可以把 `python` 换成 `py -3`；macOS 和 Linux 上也可以用 `python3`。不需要安装 npm 依赖。请通过这个本地地址预览，不要双击 HTML，否则浏览器可能会拦截模块加载。

| 想试什么 | 页面 |
| --- | --- |
| 查单词、看分级、导出复习清单 | [词梯](http://127.0.0.1:8765/examples/word-ladder/) |
| 工作台、表单、设置和底部导航 | [工作台](http://127.0.0.1:8765/examples/demo.html) |
| 按钮、设置外壳和导航样式 | [组件变体](http://127.0.0.1:8765/examples/variants-lab.html) |
| 点击光效 | [点击效果](http://127.0.0.1:8765/examples/upstream-fx-lab.html) |
| 蓝紫启动转场和任务完成动画 | [动效演示](http://127.0.0.1:8765/examples/motion-lab.html) |
| 生成自己的程序标题标志 | [标题生成器](http://127.0.0.1:8765/examples/logo-generator.html) |

## 实战示例 · 词梯

[词梯](examples/word-ladder/) 是视频里改造的英语单词分级工具。输入 `aba`，点选 **abandon**，看看释义、等级和难度。再打开底部的「批量查询」，点「填入示例」比较一组生词。

[![词梯示例的搜索框、分级数据、底部导航和右上角设置入口](examples/word-ladder/preview.webp)](examples/word-ladder/)

[打开本地预览](http://127.0.0.1:8765/examples/word-ladder/) · [操作说明与源码](examples/word-ladder/README.md)

视频使用本地完整版。仓库示例含 72 个原创词条和 13 套词表，等级和难度用于演示界面。查询、筛选和 CSV 导出均在浏览器内完成。

## 用在你的项目里

**作为 AI 技能使用：** 把整个仓库目录放到工具的技能目录中，保留 `SKILL.md`、`assets/` 和 `references/` 的相对位置。如果你的工具支持用 `$` 点名技能，可以这样写：

> 用 $ba-frontend-style 改造现有前端。先统一配色、按钮和设置页，保留业务逻辑、数据和现有操作流程。

**手动接入网页：** 从 [工作台示例源码](examples/demo.html) 挑需要的组件。[ba.css](assets/ba.css) 是基础主题；[ba-content.css](assets/ba-content.css) 提供内容列表和批量操作样式；[ba-variants.css](assets/ba-variants.css) 提供更多控件变体；[ba-cursors.css](assets/ba-cursors.css) 搭配 [assets/cursors/](assets/cursors/) 提供 BlueArchive SVG 鼠标指针。复制资源时保留相对路径，动效接入方式见 [SKILL.md](SKILL.md)。

**Qt、WPF、Unity 等项目：** 用现有框架实现同样的视觉规则和交互，不必为了套主题改成网页。可以先看[跨技术栈适配说明](references/integration.md)。

## 点击动效怎么选

| 使用场景 | 接入方式 | 渲染与输出 |
| --- | --- | --- |
| 网页、Electron、WebView | 默认使用 [CialloKing/ba-click-fx](https://github.com/CialloKing/ba-click-fx) 1.3.9，见[网页接入](references/homepage-study.md) | WebGL2，支持 Canvas2D 回退 |
| 在原生应用内复用网页效果，或选用 Unity 点击效果 | 随附 [BA-ClickFX-Portable 1.2.0](assets/BA-ClickFX-Portable/README.md)，MIT，支持 C++20 和 C ABI | CPU、OpenGL、GLES、Windows D3D11，输出 RGBA8 Screen 图层 |
| 复用桌面版模拟与线性特效层 | 可选 [CialloKing/ba-click-fx-desktop](https://github.com/CialloKing/ba-click-fx-desktop) 的 [跨平台渲染 SDK](https://github.com/CialloKing/ba-click-fx-desktop/tree/main/sdk/render)，GPL v2，单独安装 | CPU、OpenGL、GLES，输出线性浮点 RGBA |

原生项目可运行[五帧示例](references/native-click.md)。默认离线构建内置库，选择外部 SDK 时只链接已安装的库。网页示例无需编译 C++。上游的桌面覆盖层应用面向 Windows，跨平台接入使用其 `sdk/render` 子目录。

## 许可证

技能原创部分采用 [MIT](LICENSE)。第三方组件沿用各自的许可证。词梯程序的使用范围见[示例说明](examples/word-ladder/README.md#数据与使用范围)。
