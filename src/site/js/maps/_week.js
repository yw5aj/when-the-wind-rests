// 尾声「一个星期」：两张明信片大小的套色小画，一句一张，跟着旁白换。
import { font, cue } from './_coast.js'
import { C, W, H, cut, shape, disc, waves, hills, man, seed, rnd as R } from '../ui/prints.js'

const PICS = [
  ['礼拜六', x => { disc(x, 456, 70, 27, C.yel); hills(x, 150, C.sky); waves(x, 170, 330); shape(x, [[110, 216], [410, 216], [360, 262], [160, 262]], C.wood, 5); man(x, 200, 214, 1.05, { sit: true, col: C.blue }); cut(x, 236, 176, 330, 300, 6, C.wood); shape(x, [[356, 214], [346, 178], [356, 150], [366, 138], [392, 142], [370, 152], [376, 184], [372, 214]], C.ink, 0); shape(x, [[354, 160], [374, 158], [390, 172], [370, 170]], C.red, 0); shape(x, [[210, 300], [230, 286], [262, 288], [270, 274], [276, 290], [282, 276], [286, 296], [276, 310], [216, 312]], '#8f9a94', 3) }],
  ['礼拜一', x => { disc(x, 280, 96, 34, C.yel); hills(x, 176, C.sky, .8); waves(x, 192, 270); shape(x, [[0, 280], [560, 272], [560, 350], [0, 350]], C.moss, 4); shape(x, [[226, 262], [336, 262], [336, 272], [226, 272]], C.wood); cut(x, 238, 272, 238, 304, 7); cut(x, 324, 272, 324, 304, 7); man(x, 270, 258, .95, { sit: true }) }],
]
/** !call week_montage：换到 !fade out 结束整段戏时自己收掉 */
export async function weekMontage(g) {
  const box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#3a4650,#1a2026);display:flex;align-items:flex-start;justify-content:center;pointer-events:none;padding-top:' + (innerHeight > innerWidth ? '17vh' : 'max(4vh,14px)'); g.ui.root.prepend(box); g.ui.cover = box
  box.animate?.([{ opacity: 0 }, { opacity: 1 }], 500)
  let last = null
  const show = i => {
    seed(i * 31 + 5); const s = Math.min(innerWidth * .9 / (W + 40), innerHeight * .56 / (H + 76)), k = s * Math.min(2, devicePixelRatio || 1), c = document.createElement('canvas'); c.width = (W + 40) * k; c.height = (H + 76) * k; const x = c.getContext('2d'); x.scale(k, k); x.fillStyle = '#fbf7ea'; x.fillRect(0, 0, W + 40, H + 76); x.save(); x.translate(20, 20); x.beginPath(); x.rect(0, 0, W, H); x.clip(); x.fillStyle = '#efe4c8'; x.fillRect(0, 0, W, H); PICS[i][1](x); x.globalAlpha = .07; x.fillStyle = C.ink; for (let q = 0; q < 1500; q++) x.fillRect(R() * W, R() * H, 1.4, 1.4); x.restore(); x.strokeStyle = C.ink; x.lineWidth = 2.5; x.strokeRect(20, 20, W, H); x.fillStyle = C.ink; x.font = font(24, 1); x.fillText(PICS[i][0], 24, H + 54); x.fillStyle = C.red; x.font = font(18); x.fillText('大理', W - 24, H + 53)
    c.style.cssText = `position:absolute;width:${(W + 40) * s}px;height:${(H + 76) * s}px;box-shadow:0 8px 30px #0008;transition:transform .55s cubic-bezier(.2,.8,.3,1),opacity .4s;transform:translate(30%,18%) rotate(9deg);opacity:0`; box.append(c); requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transform = `rotate(${(i % 2 ? 1.6 : -1.8)}deg)`; c.style.opacity = 1 })); const o = last; if (o) { o.style.transform += ' translate(-12%,4%)'; setTimeout(() => o.remove(), 620) } last = c; g.ui.snd('paper', { vol: .6 })
  }
  show(0); const stop = cue(g, [[/^礼拜一。/, () => show(1)]])
  const id = setInterval(() => { if (g.S.flags.c5_week || g.S.map !== 'pier' || !g.story.running) { if (g.ui.isStill?.() && g.story.running) return; clearInterval(id); stop(); box.style.transition = 'opacity .45s'; box.style.opacity = 0; setTimeout(() => box.remove(), 500) } }, 100)
}
