# 词梯 · Word Ladder

读文章遇到 **abandon**，想知道它是什么意思、学到什么阶段会遇到它？词梯把释义、参考等级、学习阶段和难度放在同一个页面。粘贴一组生词，还能比较难度并导出复习清单。

![词梯的查词首页与底部导航](preview.webp)

## 打开示例

按[仓库首页的快速预览](../../README.md#快速预览)启动本地服务，然后打开[词梯](http://127.0.0.1:8765/examples/word-ladder/)。请保留整个仓库的目录结构，页面会加载根目录下共用的点击光效与弹窗纹理。

如果你用 DeepSeek Harness，可以直接告诉它『请在这个技能仓库根目录启动本地预览，在浏览器中打开 examples/word-ladder/，不要修改文件。』

## 试一遍视频里的操作

1. 在**查词**里输入 `aba`，选中 **abandon**。读中英文释义，看看右侧的 B1–B2、从高中到考研的学习路径和 66/100 的难度。也可以输入 `ran` 查原形，或用「放弃」反查英文。
2. 打开**词表库**，挑一张斜面卡。按等级筛选，或选择「由难到易」，点任意单词返回详情。
3. 在**批量查询**中点「填入示例」，或粘贴 `apple, abandon, curious, serendipity`。点「开始查询」，对照难度后导出 CSV。
4. 打开右上角的**设置**，预览释义字号，在「界面动效」中切换动画。保存后当前浏览器会记住偏好。

## 用在自己的项目里

| 想看哪部分 | 从哪里读起 |
| --- | --- |
| 顶栏、唯一设置入口与四项底栏 | [页面骨架](index.html)、[导航定位](assets/finish.js) |
| 查词、分级图、斜面词表卡和批量导出 | [页面交互](assets/app.js)、[基础样式](assets/styles.css)、[响应式调整](assets/finish.css) |
| 分类侧栏、圆形单选与动效预览 | [设置交互](assets/prefs.js)、[设置样式](assets/prefs.css) |
| 更换词条或接入其他数据源 | [示例词条](assets/lexicon.js)、[浏览器内查询](assets/demo-api.js) |

## 数据与使用范围

视频展示的是本地完整版。这里提供 72 个为演示编写的词条，分为 6 套主题词表、6 套学习阶段词表和 1 套等级词表。等级、阶段、难度与学习顺序都是演示值，仅供体验交互。仓库不包含完整版数据库、第三方考试大纲或语料库。查询与导出在浏览器内完成。

词梯程序沿用原项目的个人学习、教学与研究使用范围。标题由 [bluearchive-logo](https://github.com/nulla2011/bluearchive-logo) 生成，保留[许可](assets/brand/LICENSE.txt)。点击光效沿用仓库的 [ba-click-fx](../../assets/vendor/ba-click-fx/LICENSE) 和[第三方声明](../../assets/vendor/ba-click-fx/THIRD_PARTY_NOTICES.md)。
