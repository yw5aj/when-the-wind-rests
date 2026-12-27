# 故事、美术和音乐的协议 · License for story, art and music

《等风停》的**代码**用 [MIT](LICENSE)，随便用，商用也行。

**内容**用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)（[法律文本](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode)）：可以转载、改编、二创，但要署名、不能拿去卖钱、改编后也要用同样的协议。

署名写：《等风停》，Shawn (yw5aj)，https://github.com/yw5aj/when-the-wind-rests

## 哪些算内容

| 内容 | 在哪里 |
|---|---|
| 剧本、台词、信、图鉴和道具文字 | `src/site/js/story/`、`src/site/js/ui/` 里的文字、`src/docs/` |
| 角色设定、立绘、版画、角色模型和场景的造型 | `src/site/js/art/`、`src/site/js/chars/data/`、`src/site/js/maps/` 里的造型和布景 |
| 曲子和录好的伴奏 | `src/site/js/audio/songs/`、`src/site/js/audio/*_track*.js` |
| 封面、图标、截图 | `cover.jpg`、`icon-192.png`、`screenshots/` |

同一个文件里又有代码又有内容时：程序写法按 MIT，故事、画面和旋律按 CC BY-NC-SA。根目录里打包好的游戏（`g/`、`css/`、`index.html` 等）也照此区分。

拿引擎、战斗系统、镜头或工具去做你自己的游戏，换上自己的故事、角色和音乐，只需要遵守 MIT。

第三方的东西各有各的协议，见 [THIRD_PARTY.md](THIRD_PARTY.md)。

---

**In short:** the code is MIT. The story, dialogue, characters, artwork, models' designs, music, cover and screenshots are CC BY-NC-SA 4.0. Where one file holds both, the program code is MIT and the creative content is CC BY-NC-SA 4.0. Build your own game on the engine with your own story, art and music, and only MIT applies.
