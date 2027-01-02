# 走向IMO · Road to the IMO

[![检查并发布](https://github.com/dct-cell/road-to-imo/actions/workflows/deploy.yml/badge.svg)](https://github.com/dct-cell/road-to-imo/actions/workflows/deploy.yml)

从校队一路考到国际数学奥林匹克。选一个角色，安排训练，参加比赛，一步一步把题写出来。觉得难就用简单模式，每题只选一个方法。只有几分钟，就做每日五题，或者去闯关。想做真题，历届 IMO 的 67 届都在，按当年的分数线发奖牌。

**[点这里直接玩](https://dct-cell.github.io/road-to-imo/)** · **[下载 Windows、Mac、安卓版](https://dct-cell.github.io/road-to-imo/download.html)** · 中英双语

![首页](docs/home.jpg)

| 日常 | 做题 | 结算 |
|---|---|---|
| ![日常](docs/day.jpg) | ![做题](docs/question.jpg) | ![结算](docs/result.jpg) |
| **历届 IMO** | **同学的委托** | **纪念物** |
| ![历届 IMO](docs/hall.jpg) | ![同学的委托](docs/quest.jpg) | ![纪念物](docs/keepsakes.jpg) |

*A maths olympiad career game. [Play it in your browser](https://dct-cell.github.io/road-to-imo/) or [get the app](https://dct-cell.github.io/road-to-imo/download.html), in English or Chinese. Found a mistake? [Tell us](https://github.com/dct-cell/road-to-imo/issues/new/choose).*

- **反馈**：[在这里留言](https://github.com/dct-cell/road-to-imo/issues/new/choose)，需要 GitHub 账号。
- **打不开网页**：装 [App](https://dct-cell.github.io/road-to-imo/download.html)，或者到 [Releases](https://github.com/dct-cell/road-to-imo/releases/latest) 下载单文件版（约 245 MB），双击就能玩。
- **存档**：网页版、App、单文件版各存各的。换设备、清理浏览器、卸载安卓版之前，先到「更多 → 存档」导出，再到另一边读入。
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

## 发新版本

1. 改 `src/boot.js` 里的 `VERSION` 和 `package.json` 里的 `version`，两处要一样。在 `CHANGELOG.md` 写一条。
2. 导出几份上一版的存档，放进 `tests/saves/`。以后每次检查都会确认它们还能读。
3. 推送到 `main`。网页版上线后，已经装了 App 的人会看到更新，只下载变动的文件。
4. 想让新下载的安装包也是最新版，再打标签：`git tag v3.5.0 && git push origin v3.5.0`。GitHub 会打包、安装、试玩三个平台，全过才放到 Releases。下载链接不用改。

平时小改不用改版本号：网页版照常更新，App 不提示。

## App

`apps/` 里只有外壳，游戏内容就是 `dist/web`，和网页版是同一份。

| 位置 | 内容 |
|---|---|
| `apps/desktop/` | Windows、Mac 外壳（Electron）。`main.js` 开窗口，`content.js` 读文件和更新 |
| `apps/android/` | 安卓外壳（系统自带的网页组件）。`Main.java` 和 `Content.java` 做同样的事 |
| `tests/desktop.mjs`、`tests/android.mjs` | 装好后真的打开来玩，并检查更新中断、文件损坏、新版打不开这些情况 |

本机试电脑版：`node build.mjs web`，再到 `apps/desktop` 运行 `npm install && npm start`。

- 只改游戏，不用动 `apps/`。
- 游戏要用到外壳的新功能时，把 `build.mjs`、`content.js`、`Content.java` 里的 `SHELL` 一起加 1。旧外壳会提示玩家重新下载安装包。
- 存档跟着这几个名字走，不要改：`app://road-to-imo`、`road-to-imo` 数据文件夹、安卓包名 `io.github.dct_cell.roadtoimo` 和 `appassets.androidplatform.net`。
- 安卓的签名密钥不在仓库里。丢了就发不了更新。

## 目录

| 位置 | 内容 |
|---|---|
| `build.mjs` | 打包脚本 |
| `src/index.html`、`src/web.html` | 离线版和网页版的页面外壳 |
| `src/web-files/` | 网页版的图标和分享图 |
| `src/order.json` | 脚本和样式的拼接顺序，新文件要登记在这里 |
| `src/main.js` | 点击处理和换屏 |
| `src/ui/` | 界面，一屏一个文件：`home` 首页、`create` 选角色、`day` 日常和剧情、`brief` 赛前、`question` 做题、`result` 结算、`year` 学年总结和结局、`shelf` 与 `guide-schedule-lab` 练习室，`daily` 每日五题，`rush` 闯关，`hall` 历届 IMO，`courses` 课程和活动，`guide` 怎么玩，`poster` 战报，`sound` 音效。`kit` 是公用按钮和弹窗，`motion` 是动效 |
| `src/core/` | 玩法：成长、选拔、组卷、计分、存档。`quests` 是同学的委托，`easy` 是简单模式，`vault` 是存档加密。`files-inline` 和 `files-web` 决定图片、题目从哪里取 |
| `src/story/` | 人物、剧情、相册，`quest-lines` 是委托的对话 |
| `src/data/` | 赛区、赛程、题目目录，`imo-years` 是每届 IMO 的城市、分数线和题号，`keepsakes` 是纪念物的图 |
| `src/styles/new/` | 现在的样式，改界面改这里 |
| `src/styles/old/` | 原版样式，只垫在底层，新样式总是优先 |
| `problems/packs/` | 题包：题面、作答卡、解法，都是最终版 |
| `problems/curated/` | 精选题，一题一个 JSON |
| `problems/imo/` | 历届 IMO 里后来补上的 204 道，格式同精选题，只在长廊和题库里出现 |
| `problems/quests/` | 委托用的 36 道题，文件名是「同学编号-第几段」 |
| `art/` | 人物、场景、题图 |
| `apps/` | Windows、Mac、安卓的外壳 |
| `tools/` | 维护用的小脚本 |
| `tests/` | 自动检查：像玩家一样点、断网、旧存档、加密、题卡内容、角色家乡、精选题、历届 IMO、委托、排版、整段生涯、全部题目各发一遍、随机乱点 |

## 加一道精选题

在 `problems/curated/` 里照着已有的文件新建一个 JSON，再打包。

- `key`：题目编号，定了就不要改，存档靠它认题。
- `sub`：`A` 代数，`G` 几何，`N` 数论，`C` 组合。
- `kind`：`q` 是短答，只看最后一步得分；`p` 是证明，从第一步起连续答对的步数算分。
- `min`：最低年级。`r` 是短答难度（约 1200–2200），`d` 是证明难度（约 1.5–4）。
- `text`、`hint`：写成 `["中文","英文"]`，公式用 `$…$`。
- `steps`：每步有题问 `ask`、正确选项 `ok`、讲解 `why`，以及 2 到 3 个错误选项 `no`。每个错误选项写成 `[选项, 错在哪]`。中英文一样时可以只写一个字符串。

- `fig`：几何题的图，可以不写。`pts` 是各点坐标，`seg` 是线段，`circ` 是圆，`facts` 是图上应当成立的关系，检查时用坐标验算。打包时画成图。

选项顺序由游戏打乱，不用自己排。写完先跑 `node tools/check-cards.mjs`，它会查格式、公式、重复选项，以及正确选项是不是总比别的长。

## 维护脚本

- `node tools/fix-cards.mjs 改动.jsonl`：改 `problems/packs/` 里已有的题，可以换步骤、换思路、改题面。加 `--check` 只检查不写。写法见文件开头。改完再跑下一条。
- `node tools/mark-filler.mjs`：换了 `problems/packs/` 后重跑，重新标出凑数题。
- `node tools/mark-checked.mjs 台账.html`：从题卡检查台账里取出逐题通读过的题。台账有 40 MB，不放进仓库。
- `node tools/app-icons.mjs`：改了图标后重跑，重新生成 App 图标和 Mac 安装窗口的背景。
- `node tools/prune-css.mjs`：查看旧样式里还有多少没人用的规则，加 `--write` 才会删。

## 不要动的地方

- `src/data/info.js` 里的 `fp`，旧存档靠它识别版本。
- 已有题目的编号。
- `src/core/vault.js` 里的密钥和格式。改了，玩家的存档就全都读不出来。
