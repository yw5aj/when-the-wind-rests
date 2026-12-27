# 第三方组件 · Third-party components

| 组件 | 在哪里 | 协议 |
|---|---|---|
| [three.js](https://threejs.org) | `lib/`、`src/site/lib/` | MIT（全文在下面） |
| [霞鹜文楷 LXGW WenKai](https://github.com/lxgw/LxgwWenKai) | `fonts/wenkai-*.woff2`、`src/site/fonts/` | SIL OFL 1.1，[全文](fonts/OFL.txt) |
| [马善政毛笔楷书 Ma Shan Zheng](https://github.com/googlefonts/mashanzheng) | `fonts/mashan-stone.woff2`、`src/tools/glyphs/` | SIL OFL 1.1，[全文](fonts/OFL-MaShanZheng.txt) |

**字体版权**

- Copyright 2021-2023 LXGW (https://github.com/lxgw/LxgwWenKai)
- Copyright 2020 The Klee Project Authors (https://github.com/fontworks-fonts/Klee)
- Copyright 2018 The MaShanZheng Project Authors (https://github.com/googlefonts/mashanzheng)

这里的字体只留了游戏用到的字，只给网页显示用，不是给人安装的。「霞鹜」「落霞孤鹜」「LXGW」是保留名：改动字形后再发布，要按作者的说明改名。

只在打包和测试时用到、没有放进仓库的：esbuild（MIT）、meshoptimizer（MIT）、lxgw-wenkai-webfont（MIT，字体本身是 OFL）、Playwright（Apache-2.0）、fontTools（MIT）。

## three.js

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
