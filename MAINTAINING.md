# 维护说明

给维护者（包括自动维护的 Claude）看的：这个项目怎么改、怎么发版、哪些不能自己动。

## 什么可以直接改，什么要先问 Shawn

- **可以直接改**：能复现的 bug（卡住、画面不对、打不开），明显的错别字。
- **要先问**：剧本、角色、美术、音乐、难度，新功能，大改结构。
- 剧本先求动人，再求正确。单看一句话不对劲的地方，可能是故意的。
- 镜头故意不能旋转，也没有剧烈抖动，怕人晕。
- 画面、走位和手感是一处处试出来的，改动越小越好，不要整体重构。

## 复现

源码怎么跑起来见 [src/README.md](src/README.md)。玩家给了存盘码的，在游戏的存档页导入就能回到他卡住的地方。改之前和改之后各看一次画面。

## 改的时候怎么测

改的过程中只跑相关的那一套，不用每次全跑；发版前 `release.sh` 会完整跑一遍，那一遍不能省。在 `src/` 下：

- 每次都跑：`npm run lint`（几秒）
- 战斗：`python3 tools/test/battle.py`
- 剧情、对话、收集：`python3 tools/test/story.py`
- 存档、标题页、菜单、按键、加载：`python3 tools/test/system.py`
- 迷宫、小游戏：`python3 tools/test/puzzle.py`

`system.py`、`story.py` 后面加段名可以只跑其中一段，段名写在文件开头。发版时某一套没过，先单独跑那一套，修到过了再重新发版。

## 发版

只改 `src/`，根目录的 `g/`、`css/`、`index.html`、`sw.js` 等是打包出来的，不要手改。

1. 升版本号：`src/site/js/ui/pages/system.js` 的 `VERSION_NAME`，和 `src/package.json` 的 `version`。
2. 在 `CHANGELOG.md` 最上面加一条，照已有的格式写，用玩家看得懂的话。
3. 按 `src/README.md` 装好依赖，在 `src/` 下运行 `bash tools/release.sh <版本号>`。它会检查剧本、打包、把主线从头跑一遍、跑四套测试，再更新根目录的成品。不要加 `QUICK=1`。任何一项没过就不发版。
4. 提交，推送到 `main`。GitHub Pages 会自动更新。
5. 等 https://yw5aj.github.io/when-the-wind-rests/ 里的 `app-version` 变成新版本，确认能打开。

## 同步 claude.ai 上的那一份

claude.ai 上有一份一样的公开作品《等风停》，slug `556d8ee9-83c7-4da4-a233-7a28cdfde70e`，每次发版都要同步，两份内容保持一致。

用 claude-artifacts 的 `get_artifact` 取当前版本号，用 `list_files` 拿到每个文件的 sha256，和 `src/dist/` 逐个比对。只用 `publish_files` 上传不同的文件，`src/dist/` 里已经没有的放进 `remove`；`shared_live` 填 `public`，`artifact_title` 填 `等风停`。上传后要过审核，别人才看得到新版。
