# DeepSeek Harness 阿拉伯语界面

[![npm version](https://img.shields.io/npm/v/dsh-arabic-rtl.svg)](https://www.npmjs.com/package/dsh-arabic-rtl)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[English](README.md) | 简体中文 | [Français](README.fr.md) | [العربية](README.ar.md)

为 DeepSeek Harness Web UI 增加阿拉伯语（`العربية`）选项，翻译内置客户端界面，并在选择阿拉伯语时应用从右到左（RTL）布局。

## 功能

- 把 `العربية` 加入 **Settings → General → Language**。
- 翻译从 DeepSeek Harness 0.3.0-rc.3 提取的 88 个内置客户端 locale 命名空间，共 5,399 个词条。
- 仅在阿拉伯语为当前语言时启用 RTL 布局：
  - 把导航侧栏移到右侧；
  - 把右侧会话面板（文件、终端等标签页）镜像到左侧；
  - 让输入框、对话区域和导航按 RTL 布局排布；
  - 让窄屏侧栏抽屉从右侧展开。
- 代码、终端、diff 和文件读取结果保持从左向右显示，避免技术内容被反向。
- 输入草稿、对话内容、会话/工作区标题和思考摘要按自身文字选择方向：阿拉伯语保持 RTL，中文、法语和英语保持 LTR，标点顺序正确。
- 修正 RTL 下锚定弹出菜单的位置，包括模型/思考切换器、设置页语言菜单和子菜单。
- 选择其他语言时立即恢复宿主默认布局。插件保持启用，因此语言列表中仍可再次选择阿拉伯语。

## 截图

### 阿拉伯语界面与右侧导航栏

![阿拉伯语界面与右侧导航栏](assets/screenshot-1.png)

### 已选中阿拉伯语的语言选择器

![设置页语言选择器，当前语言为阿拉伯语](assets/screenshot-2.png)

### 位于触发按钮上方的模型与思考选择器

![RTL 下位于按钮上方的模型与思考菜单](assets/screenshot-3.png)

## 环境要求

- 带客户端 locale 服务的 DeepSeek Harness Web profile。
- 已测试非 alpha 版本：`0.2.2-rc.4`、`0.2.2-rc.5`、`0.3.0-rc.1` 至
  `0.3.0-rc.4`，以及 `0.4.0-rc.1`。
- 不支持 alpha 版本（`0.2.3-alpha.*`、`0.3.0-alpha.1`、`0.4.0-alpha.*`）；
  `engines.dsh` 为
  `>=0.2.2-rc.4 <0.2.3-0 || >=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`。
- 没有运行时依赖，浏览器端包已经预构建。

## 安装

### npm（推荐）

```bash
dsh plugin --profile web add dsh-arabic-rtl
```

如果刚发布，可以明确指定版本安装：

```bash
dsh plugin --profile web add dsh-arabic-rtl@0.3.5
```

### GitHub Release 压缩包

```bash
dsh plugin --profile web add https://github.com/jackeyhooy/dsh-arabic-rtl/releases/download/v0.3.5/dsh-arabic-rtl-0.3.5.tgz
```

### GitHub 源码

```bash
dsh plugin --profile web add github:jackeyhooy/dsh-arabic-rtl#v0.3.5
```

安装后，请到 **Plugins** 页面确认插件已启用；如果语言选项还没有出现，刷新浏览器页面。

## 使用

1. 打开 **Settings → General → Language**。
2. 选择 `العربية`。
3. 界面切换为阿拉伯语，布局变为 RTL。

选择中文、英文或其他语言时，宿主原有布局会立即恢复。插件保持启用，因此可以随时重新选择阿拉伯语。如需彻底移除阿拉伯语选项和词典，请到 **Plugins** 页面停用 **Arabic interface / 阿拉伯语界面**。

## RTL 行为与限制

- 当前阿拉伯语文案是机器翻译初稿，尚未经过完整的人工本地化校对；部分较长的设置说明可能仍需要修正。
- 字典基于 DeepSeek Harness `0.3.0-rc.3`；后续版本新增的或仅存在于较早的
  `0.2.2` 候选版本中的内置词条会回退到英文。
- 不翻译模型生成的消息、附件内容、命令行输出和第三方插件的私有文案。
- `dsh-skill-harbor` 自带词典（不含阿拉伯语），并按 `<html lang>` 而不是 DSH 的
  locale 服务选择语言。阿拉伯语激活时，本插件通过
  `document.documentElement.lang` 属性向它提供 `fr`，使其回退到法语；真实的
  `lang` 属性仍为 `ar`。若要在 Skill Harbor 中原生显示阿拉伯语，需要给
  Skill Harbor 本身补充阿拉伯语词典。阿拉伯语激活时，Skill Harbor 面板内会显示一条
  提示说明该插件不支持阿拉伯语、当前以法语显示。
- 少数写死物理 `left`/`right` 样式的第三方组件可能仍需各自的 RTL 适配。
- 由于宿主按物理坐标计算拖动位置，侧栏和右侧面板的宽度拖动手柄在 RTL 模式下会隐藏。侧栏展开和收起仍可使用，宽度仍由宿主保存。
- 语言偏好是 DSH profile 级别的共享设置。

## 开发

```bash
node scripts/build-client.mjs
```

`client.template.js` 包含插件逻辑与 RTL 样式，`i18n/ar.json` 包含阿拉伯语词典。构建脚本会把词典内联进生成的 `client.js`，并检查客户端模块 id 是否与 `package.json` 中的包名一致。

`npm pack` 也会通过 `prepack` 脚本执行构建。可用 `npm pack --dry-run` 检查最终打包文件列表。

## 维护者

- [jackeyhooy](https://github.com/jackeyhooy)

## 贡献者

- [SKY-FOX007](https://github.com/SKY-FOX007)
- [llysc-ysykr](https://github.com/llysc-ysykr)

## 许可证与致谢

本项目使用 MIT 许可证，详见 [LICENSE](LICENSE)。阿拉伯语词典来自 DeepSeek Harness 内置客户端 locale 词典，上游署名和许可证见 [NOTICE.md](NOTICE.md)。
