# 走向IMO · Road to the IMO

[![检查并发布](https://github.com/dct-cell/road-to-imo/actions/workflows/deploy.yml/badge.svg)](https://github.com/dct-cell/road-to-imo/actions/workflows/deploy.yml)

从校队一路考到国际数学奥林匹克。选一个角色，安排训练，参加比赛，一步一步把题写出来。

**[点这里直接玩](https://dct-cell.github.io/road-to-imo/)** · 中英双语 · 电脑、平板、手机都可以

![首页](docs/home.jpg)

| 日常 | 做题 | 结算 |
|---|---|---|
| ![日常](docs/day.jpg) | ![做题](docs/question.jpg) | ![结算](docs/result.jpg) |

*A maths olympiad career game. [Play it in your browser](https://dct-cell.github.io/road-to-imo/), in English or Chinese. Found a mistake? [Tell us](https://github.com/dct-cell/road-to-imo/issues/new/choose).*

- **反馈**：[在这里留言](https://github.com/dct-cell/road-to-imo/issues/new/choose)，需要 GitHub 账号。
- **打不开网页**：到 [Releases](https://github.com/dct-cell/road-to-imo/releases) 下载离线版（约 214 MB），双击就能玩。
- **存档**：只存在你当前的浏览器里。换设备、清理浏览器之前，先到「更多 → 存档」导出。
- **版权**：非官方、非商业。题目版权归各主办方，见 [NOTICE.md](NOTICE.md)。

---

以下写给修改这个游戏的人。

## 打包

只需要 Node，打包不用装依赖。

```
node build.mjs        # dist/走向IMO.html，单文件离线版，双击就能玩
node build.mjs web    # dist/web/，网页版，图片和题目用到才下载
```

本地看网页版：先打包，再运行 `npm run serve`，打开显示的网址。

## 更新网站

推送到 `main` 就行。GitHub 会自动打包、跑检查，全过才上线；没过，线上保持旧版。

先在本机检查（需要装 Chrome，第一次先 `npm install`）：

```
node build.mjs web && npm test
```

发新版本时：

1. 改 `src/boot.js` 里的 `VERSION` 和 `package.json` 里的 `version`，在 `CHANGELOG.md` 写一条。
2. 导出几份当前版本的存档，放进 `tests/saves/`。以后每次检查都会确认它们还能读。

## 目录

| 位置 | 内容 |
|---|---|
| `build.mjs` | 打包脚本 |
| `src/index.html`、`src/web.html` | 离线版和网页版的页面外壳 |
| `src/web-files/` | 网页版的图标和分享图 |
| `src/order.json` | 脚本和样式的拼接顺序，新文件要登记在这里 |
| `src/main.js` | 点击处理和换屏 |
| `src/ui/` | 界面，一屏一个文件：`home` 首页、`create` 选角色、`day` 日常和剧情、`brief` 赛前、`question` 做题、`result` 结算、`year` 学年总结和结局、`shelf` 与 `guide-schedule-lab` 练习室。`kit` 是公用按钮和弹窗，`motion` 是动效 |
| `src/core/` | 玩法：成长、选拔、组卷、计分、存档。`files-inline` 和 `files-web` 决定图片、题目从哪里取 |
| `src/story/` | 人物、剧情、相册 |
| `src/data/` | 赛区、赛程、题目目录 |
| `src/content/` | 对题目文字的修订 |
| `src/styles/new/` | 现在的样式，改界面改这里 |
| `src/styles/old/` | 原版样式，只垫在底层，新样式总是优先 |
| `problems/packs/` | 原有题包 |
| `problems/curated/` | 精选题，一题一个 JSON |
| `art/` | 人物、场景、题图 |
| `tools/` | 维护用的小脚本 |
| `tests/` | 自动检查：像玩家一样点、断网、旧存档、精选题、排版、整段生涯 |

## 加一道精选题

在 `problems/curated/` 里照着已有的文件新建一个 JSON，再打包。

- `key`：题目编号，定了就不要改，存档靠它认题。
- `sub`：`A` 代数，`G` 几何，`N` 数论，`C` 组合。
- `kind`：`q` 是短答，只看最后一步得分；`p` 是证明，从第一步起连续答对的步数算分。
- `min`：最低年级。`r` 是短答难度（约 1200–2200），`d` 是证明难度（约 1.5–4）。
- `text`、`hint`：写成 `["中文","英文"]`，公式用 `$…$`。
- `steps`：每步有题问 `ask`、正确选项 `ok`、讲解 `why`，以及 2 到 3 个错误选项 `no`。每个错误选项写成 `[选项, 错在哪]`。中英文一样时可以只写一个字符串。

选项顺序由游戏打乱，不用自己排。

## 维护脚本

- `node tools/mark-filler.mjs`：换了 `problems/packs/` 后重跑，重新标出凑数题。
- `node tools/prune-css.mjs`：查看旧样式里还有多少没人用的规则，加 `--write` 才会删。

## 不要动的地方

- `src/data/info.js` 里的 `fp`，旧存档靠它识别版本。
- 已有题目的编号。
