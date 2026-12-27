# 一起改《等风停》

谢谢你愿意来。

**遇到问题**：[开一个 issue](https://github.com/yw5aj/when-the-wind-rests/issues/new/choose)，写清楚手机型号、浏览器、走到哪一段，最好带张截图。⚠️ 涉及结局的请在标题写「剧透」。

**想改代码**

1. 看 [src/README.md](src/README.md)，把源码跑起来。只改 `src/` 里的东西；根目录的 `g/`、`css/`、`index.html`、`sw.js` 是打包出来的，发版时统一生成，请不要提交。
2. 提交前跑 `cd src && npm run lint`。改了战斗、剧情或地图的，再跑一遍对应的 `python3 tools/test/<battle|story|system|puzzle>.py`。
3. 发 pull request，说说改了什么、为什么，画面有变化就附上前后截图。

**改剧本前请先开 issue 聊聊**。这个故事先求动人，再求正确，单看一句话不对劲的地方，可能是故意的。镜头也故意不能转，怕人晕。

提交的代码按 [MIT](LICENSE)、内容按 [CC BY-NC-SA 4.0](LICENSE-CONTENT.md) 发布。

---

*Issues and pull requests in English are welcome too. Edit only `src/`; the root folder is build output. Run `npm run lint` before you submit, and please open an issue before changing the script.*
