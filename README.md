<div align="center">

# 🌊 大海工具箱

**免费、开源、注重隐私的在线工具集合**

无需安装，打开浏览器即可处理图片、PDF、音视频、文本与开发数据。

[![在线使用](https://img.shields.io/badge/在线使用-tool.dhzyw.com-2563eb?style=for-the-badge&logo=vercel&logoColor=white)](https://tool.dhzyw.com/)
[![网站状态](https://img.shields.io/website?down_message=离线&label=网站状态&up_message=正常&url=https%3A%2F%2Ftool.dhzyw.com&style=for-the-badge)](https://tool.dhzyw.com/)
[![许可证](https://img.shields.io/github/license/dhzyw/omni-tools?style=for-the-badge)](LICENSE)

</div>

## 项目介绍

大海工具箱是一款可以自行部署的浏览器工具箱，基于开源项目 [OmniTools](https://github.com/iib0011/omni-tools) 构建，并针对中文用户完成了界面本地化、首页重构与部署适配。

目前收录 **132 个实用工具**，覆盖 14 个分类。首页会完整展示所有工具，并根据当前设备的实际使用次数动态排列“访问最多 · TOP 8”。

在线地址：**[https://tool.dhzyw.com/](https://tool.dhzyw.com/)**

## 项目特点

- **无需安装**：使用现代浏览器即可直接运行。
- **隐私优先**：文件主要在浏览器本地处理，不会上传到业务服务器。
- **工具丰富**：图片、PDF、视频、音频、文本、列表、数据与开发工具集中在一个网站。
- **快速查找**：支持关键词搜索、分类导航和用户类型筛选。
- **动态热门榜**：根据当前设备的使用次数自动更新常用工具 Top 8。
- **响应式界面**：适配电脑、平板和手机，支持深色模式。
- **中文优先**：默认使用中文，同时保留多语言切换能力。
- **开源可部署**：可部署到 Vercel，也可以在本地构建静态文件。

## 工具分类

| 分类 | 工具示例 |
| --- | --- |
| 图片工具 | 图片编辑、压缩、裁剪、调整尺寸、去除背景、OCR、二维码、水印 |
| PNG 工具 | PNG 压缩、JPG 转 PNG |
| PDF 工具 | PDF 编辑、合并、拆分、压缩、旋转、加密、转图片、转 EPUB |
| 视频工具 | 视频裁剪、压缩、合并、旋转、变速、添加音频、转 GIF |
| GIF 工具 | 图片转 GIF、GIF 变速 |
| 音频工具 | 音频裁剪、合并、循环、变速、从视频提取音频 |
| 文本工具 | 文本拆分、合并、替换、去重、大小写转换、Base64、URL 编解码 |
| 列表工具 | 排序、反转、随机打乱、分组、去重、查找重复项 |
| JSON 工具 | 美化、压缩、校验、排序、比较、转 CSV、转 XML |
| CSV 工具 | CSV 与 JSON/XML/YAML/TSV 互转、列处理、数据检查 |
| XML 工具 | XML 美化、XML 校验 |
| 数字工具 | 求和、随机数、字节换算、数字转文字、常用计算器 |
| 时间工具 | Unix 时间转换、日期计算、时间换算、Crontab 解析 |
| 格式转换 | 图片、音频、视频等常用格式转换 |

> 工具数量会随项目更新继续增加，实际列表以网站首页为准。

## 隐私说明

大海工具箱优先采用浏览器端处理方案。你选择的图片、PDF、音视频和文本通常只在当前浏览器标签页中参与计算，不会上传到本项目的业务服务器。

使用第三方浏览器、网络代理或自行修改部署配置时，请同时遵循相应服务的隐私政策。对于特别敏感的文件，建议断网后在可信设备上使用本地部署版本。

## 本地开发

### 环境要求

- Node.js 20 或更高版本
- pnpm 11
- Git

### 获取并运行项目

```bash
git clone https://github.com/dhzyw/omni-tools.git
cd omni-tools
corepack enable
pnpm install
pnpm dev
```

开发服务器启动后，根据终端提示在浏览器中打开本地地址。

### 常用命令

```bash
# 启动开发环境
pnpm dev

# TypeScript 类型检查
pnpm typecheck

# 运行测试
pnpm test

# 生成生产版本
pnpm build

# 本地预览生产版本
pnpm serve
```

生产文件默认输出到 `dist` 目录。

## 部署到 Vercel

本项目已经适配 Vercel，仓库根目录包含 `vercel.json`，可正确处理单页应用的路由回退。

1. Fork 或复制本仓库。
2. 登录 [Vercel](https://vercel.com/)，选择 **Add New Project**。
3. 导入 GitHub 仓库。
4. Framework Preset 选择 **Vite**。
5. Build Command 使用 `pnpm build`。
6. Output Directory 使用 `dist`。
7. 完成部署后，在 Vercel 项目设置中绑定自己的域名。

连接 GitHub 后，推送到 `main` 分支会自动触发生产部署，Pull Request 会生成独立的预览部署。

## 项目结构

```text
src/
├─ components/          通用界面组件
├─ pages/home/          首页与工具目录
├─ pages/tools/         各类工具实现
├─ tools/               工具注册与分类配置
├─ i18n/                国际化配置
└─ utils/               通用工具函数

public/locales/         各语言翻译文件
vercel.json             Vercel 路由配置
```

## 参与贡献

欢迎通过 Issue 和 Pull Request 参与改进：

- 报告错误或兼容性问题
- 提议新的实用工具
- 改进中文翻译和使用说明
- 优化移动端、无障碍和深色模式体验
- 补充测试或修复现有工具

新增工具时，可以使用项目自带的创建脚本：

```bash
pnpm script:create:tool my-tool-name category
```

提交代码前，建议至少运行：

```bash
pnpm typecheck
pnpm test
pnpm build
```

## 上游项目

本项目基于 [iib0011/omni-tools](https://github.com/iib0011/omni-tools) 进行中文本地化和界面改进。感谢原作者及所有上游贡献者提供的优秀开源项目。

如果你需要查看原始版本、完整上游历史或参与国际版开发，请访问上游仓库。

## 许可证

本项目继续遵循 [MIT License](LICENSE)。你可以在许可证允许的范围内使用、修改和分发代码，同时请保留必要的版权与许可证声明。