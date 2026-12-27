// 结尾：小满和周逸来回寄的明信片。一张一张翻 → 越闪越快，只见画面 → 忽然停住，最后两张 → 钉在慢递铺的墙上 → 镜头拉远，一墙深深浅浅的蓝，远看是洱海。
// 字都在剧本里（ch5.js 的 @scene data_mail）。墙留给片尾字幕当底（game._wall），字幕滚完由 credits 收走。
import { h, wait, rng, clamp } from '../dom.js'
import { ff } from '../ff.js'
import { postmark } from '../artkit.js'
import { S } from '../../state.js'
import { W, H, cut, shape, disc, waves, hills, seed, rnd } from '../prints.js'

const WX = ['晴', '阴', '雨', '雪'], SKY = { 晴: '#d3e2e6', 阴: '#a9bac4', 雨: '#8299ab', 雪: '#c2ced8' }
/** 正面：寄出那天的天色。素芬染布的法子，"那天天是什么样，就染什么样"，所以只有蓝和白。at 0 大理 1 深圳 */
function front(x, at, wx, n) {
  seed(n * 53 + 7); x.fillStyle = SKY[wx]; x.fillRect(0, 0, W, H)
  if (wx === '晴') disc(x, 120 + rnd() * 330, 74, 27, '#f6f1df', 3)
  if (wx === '阴') for (let i = 0; i < 4; i++) disc(x, 60 + i * 140 + rnd() * 40, 58 + rnd() * 30, 62, '#c6d1d7', 0, .34)
  if (at) { // 深圳：一排楼，底下一道海
    for (let i = 0; i < 11; i++) { const a = -14 + i * 53 + rnd() * 10, t = 88 + rnd() * 110, w = 38 + rnd() * 16; shape(x, [[a, t], [a + w, t], [a + w, 270], [a, 270]], ['#5f86a6', '#3f6a90', '#2f5a88', '#7fa3bd'][rnd() * 4 | 0], 3); x.fillStyle = 'rgba(243,236,220,.6)'; for (let k = 0; k < 9; k++) if (rnd() < .55) x.fillRect(a + 8 + (k % 3) * 11, t + 14 + (k / 3 | 0) * 24, 5, 9) }
    x.fillStyle = '#28507d'; x.fillRect(0, 268, W, 90); waves(x, 282, 344, '#a9c4d2')
  } else { hills(x, 176, wx === '雪' ? '#e4eaec' : '#6d93b0', 1.15); hills(x, 204, '#3f6a90', .7); x.fillStyle = wx === '晴' ? '#34699f' : '#2b527c'; x.fillRect(0, 206, W, 150); waves(x, 222, 340, '#a9c4d2') }
  if (wx === '雨') for (let i = 0; i < 80; i++) { const a = rnd() * 590, b = rnd() * H; cut(x, a, b, a - 9, b + 30, 2.4, '#e4edf0') }
  if (wx === '雪') for (let i = 0; i < 90; i++) { x.fillStyle = '#fbfaf4'; x.beginPath(); x.arc(rnd() * W, rnd() * H, 2 + rnd() * 3.4, 0, 7); x.fill() }
}
const mk = (w, hh) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; return c }
/** 一张正面（带白边），w 是像素宽 */
function frontCard(w, at, wx, n) { const c = mk(w, w * .68), x = c.getContext('2d'), k = w / (W + 36); x.scale(k, k); x.fillStyle = '#fbf7ea'; x.fillRect(0, 0, W + 36, 600); x.translate(18, 18); x.beginPath(); x.rect(0, 0, W, 368); x.clip(); x.scale(1, 368 / H); front(x, at, wx, n); return c }

/** 字洇了大半的那几行：只有墨团，认不出字 */
function smear(w, hh) {
  const c = mk(w * 2, hh * 2), x = c.getContext('2d'), r = rng(23); x.scale(2, 2)
  for (let l = 0; l < 4; l++) for (let a = 6; a < w * (l === 3 ? .55 : .94); a += 3 + r() * 7) { const b = hh * (.13 + l * .235) + (r() - .5) * 7, R = 5 + r() * r() * 17, q = x.createRadialGradient(a, b, 0, a, b, R); q.addColorStop(0, `rgba(48,84,128,${.16 + r() * .3})`); q.addColorStop(.6, 'rgba(48,84,128,.12)'); q.addColorStop(1, 'rgba(48,84,128,0)'); x.fillStyle = q; x.fillRect(a - R, b - R, R * 2, R * 2) }
  for (let i = 0; i < 6; i++) { const a = r() * w, b = r() * hh, R = 14 + r() * 26; x.strokeStyle = 'rgba(48,84,128,.2)'; x.lineWidth = 1.4; x.beginPath(); x.ellipse(a, b, R, R * .8, r(), 0, 7); x.stroke() }
  c.style.cssText = `width:${w}px;height:${hh}px;display:block`; return c
}
/** 背面：左边写字，右边邮票、邮戳、收件人 */
function back(ui, who, text, w) {
  const xm = who === '小满', wet = /洇/.test(text), hh = w * .68
  return h('div.mailc' + (xm ? '.xm' : '.zy') + (wet ? '.wet' : ''), { style: { width: w + 'px', height: hh + 'px', fontSize: Math.max(12, w * .058) + 'px' } },
    h('div.ml', wet ? smear(w * .5, hh * .36) : null, h('p', text), h('small', who)),
    h('div.mr', h('i', ui.stampEl(wet ? 'stamp_yu' : xm ? 'stamp_cangshan' : 'mail_sz', w * .115)), h('b', xm ? '深圳　南山' : '大理　有信慢递'), h('b', xm ? '周逸　收' : '小满　收')),
    h('div.mm', postmark({ top: xm ? '云南大理' : '广东深圳', mid: '寄', size: w * .15 })))
}

export default async function mail(g) {
  const { ui } = g, ops = (g.story.scenes.get('data_mail')?.ops || []), cards = ops.filter(o => o.t === 'say'), under = ops.find(o => o.t === 'narr')?.text || '', fast = ui.opts.fast, auto = ui.opts.autoplay, still = !!S.settings.reduceMotion
  const vw = innerWidth, vh = innerHeight, w = Math.min(vw * .92, 580, vh * 1.12), r = rng(9)
  const pile = h('div.pile'), hint = h('div.hint', '轻点，下一张'), el = h('div.mini.endmail', pile, hint); let onTap = null
  const pop = ui.layer('mini', { key: k => { if (k === 'ok' || k === 'back') onTap?.() } }); el.addEventListener('click', () => onTap?.())
  ui.hud.hide('mail'); ui.root.append(el); if (!fast) await wait(420); await ui.fade('in', 0)   /* 先盖严了再揭，底下的铺子不露出来 */
  /** 等人点一下；min 毫秒内不认，max 毫秒后自己走 */
  const tap = (min, max) => new Promise(res => { const born = performance.now(); let to = 0; const nag = setTimeout(() => hint.classList.remove('off'), 6000), end = () => { onTap = null; clearInterval(iv); clearTimeout(to); clearTimeout(nag); hint.classList.add('off'); res() }, iv = setInterval(() => { if (ff.on && performance.now() - born > 320) end() }, 60); onTap = () => { if (fast || performance.now() - born >= min) end() }; if (auto) to = setTimeout(end, fast ? 5 : 1200); else if (max) to = setTimeout(end, max) })
  const put = (c, from, tilt, dx = 0, dy = 0) => { const e = h('div.pc', c), t = `translate(-50%,-50%) translate(${dx}px,${dy}px) rotate(${tilt}deg)`; e.style.transform = t; pile.append(e); if (!fast && !still) e.animate([{ transform: `translate(-50%,-50%) translate(${from * vw * .7}px,${vh * .12}px) rotate(${tilt + from * 14}deg)`, opacity: 0 }, { transform: t, opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.2,.8,.3,1)' }); while (pile.children.length > 7) pile.firstChild.remove(); return e }
  const letter = (o, i) => { ui.snd('paper', { vol: .6 }); return put(back(ui, o.who, o.text, w), o.who === '小满' ? -1 : 1, (i % 2 ? 1 : -1) * (1 + r() * 1.6), (r() - .5) * 10, (r() - .5) * 14) }

  // 一、你一张我一张
  const wet = cards.findIndex(o => /洇/.test(o.text)), first = cards.slice(0, wet), rest = cards.slice(wet)
  for (const [i, o] of first.entries()) { letter(o, i); await tap(420) }
  // 二、越闪越快：晴、阴、雨、雪，来来回回
  if (!fast) { const n = still ? 5 : 13; for (let i = 0; i < n; i++) { ui.snd('paper', { vol: .35 }); put(frontCard(Math.round(w * Math.min(2, devicePixelRatio || 1)), i % 2, WX[[0, 1, 0, 2, 1, 3, 0, 2, 3, 1, 2, 0, 2][i]], i + 1), i % 2 ? 1 : -1, (r() - .5) * 13, (r() - .5) * w * .12, (r() - .5) * w * .12).style.setProperty('--w', w + 'px'); await wait(still ? 700 : Math.max(210, 560 - i * 42)) } await wait(650) }
  // 三、忽然停住
  for (const [i, o] of rest.entries()) { const last = i === rest.length - 1; letter(o, i); if (last) await wait(fast ? 0 : 500); await tap(last ? 900 : 700) }

  // 四、墙
  const wall = buildWall(ui, cards, w, vw, vh); g._wall = wall.el; el.after(wall.el); const tag = h('div.where', '大理　有信慢递'); wall.el.append(tag)
  ui.snd('stamp', { vol: .5 }); if (!fast) { await wait(400); el.style.transition = 'opacity .7s'; el.style.opacity = 0; await wait(720) } el.remove()
  let go = null; onTap = () => go?.(); wall.el.addEventListener('click', () => onTap?.())
  if (!fast) await wait(700)
  const ink = wall.under; for (const ch of under) { ink.append(h('span', ch)); if (!fast) { if (!/[，。]/.test(ch)) ui.snd('pen', { vol: .35 }); await wait(/[，。]/.test(ch) ? 330 : 120) } }
  await new Promise(res => { const born = performance.now(); let to = 0; const end = () => { go = null; clearTimeout(to); res() }; go = () => { if (performance.now() - born > 1500) end() }; to = setTimeout(end, fast ? 5 : 4200) })
  tag.classList.add('bye')
  // 五、慢慢拉远。画外有人在洗碗
  if (!fast) {
    const bowls = [[600, 'pour', .32], [2100, 'cup', .3], [3500, 'drip', .3], [4700, 'cup', .26], [6100, 'pour', .24], [7600, 'cup', .26]].map(([t, id, vol]) => setTimeout(() => g.audio.sfx(id, { vol }), t))
    let done = false; await new Promise(res => { const T = still ? 1 : 8500, t0 = performance.now(); const f = n => { const k = clamp((n - t0) / T), e = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2; wall.zoom(still ? 1 : e); k < 1 && !done ? requestAnimationFrame(f) : res() }; requestAnimationFrame(f) })
    await new Promise(res => { const born = performance.now(), to = setTimeout(res, 5200); go = () => { if (performance.now() - born > 2600) { clearTimeout(to); res() } } }); bowls.length = 0
  } else wall.zoom(1)
  go = null; onTap = null; pop(); ui.hud.show('mail')
}

/** 钉满明信片的墙。一张大画布（几百张小正面）＋一张真的背面（最后那张），整个世界一起缩放 */
function buildWall(ui, cards, w, vw, vh) {
  const tall = vh > vw, cols = tall ? 10 : 19, cw = vw / cols, ch = cw * .68, rows = Math.ceil(vh / ch) + 1, D = Math.min(4, Math.sqrt(6e6 / (vw * vh))), c = mk(vw * D | 0, vh * D | 0), x = c.getContext('2d'), r = rng(31); x.scale(D, D)
  // 白灰墙，灯从左上照下来
  x.fillStyle = '#d9cfb8'; x.fillRect(0, 0, vw, vh); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < .5 ? '255,250,235' : '120,100,70'},.05)`; x.beginPath(); x.ellipse(r() * vw, r() * vh, 4 + r() * 26, 2 + r() * 9, r() * 3, 0, 7); x.fill() }
  const art = []; for (let i = 0; i < 24; i++) art.push(frontCard(Math.round(cw * D * 1.02), i % 2, WX[(i / 2 | 0) % 4], i + 40))
  // 远看：上头天光，中间一道苍山，底下的水由浅到深，水面上一条亮的
  const hz = tall ? .40 : .44, ridge = u => hz - .13 - .06 * Math.sin(u * 6.4 + .9) - .035 * Math.sin(u * 15 + 2)
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * clamp(t))
  const tone = (u, v) => {
    if (v < ridge(u)) return [mix([164, 196, 216], [242, 240, 226], v / (hz - .1)), .74]
    if (v < hz) return [mix([44, 78, 108], [20, 46, 78], (v - ridge(u)) / .14), .84]
    const t = (v - hz) / (1 - hz), gl = Math.exp(-(((u - .66) / (.07 + t * .1)) ** 2)) * (r() < .8 ? 1 : .3); return [mix(mix([122, 170, 198], [16, 40, 78], t ** .75), [240, 238, 222], gl * .85), .78]
  }
  const me = { c: Math.floor(cols / 2) - (tall ? 0 : 0), r: Math.round(rows * .56) }, P = (i, j) => [(i + .5) * cw + (j % 2 ? cw * .22 : -cw * .1), (j + .5) * ch]
  const pin = (a, b) => { x.fillStyle = 'rgba(20,20,20,.3)'; x.beginPath(); x.arc(a + cw * .012, b + cw * .016, cw * .02, 0, 7); x.fill(); x.fillStyle = '#c8402f'; x.beginPath(); x.arc(a, b, cw * .02, 0, 7); x.fill() }
  const at = (a, b, rot, f) => { x.save(); x.translate(a, b); x.rotate(rot); x.shadowColor = 'rgba(30,24,16,.45)'; x.shadowBlur = cw * .05 * D; x.shadowOffsetY = cw * .02 * D; f(); x.restore() }
  const order = []; for (let j = 0; j < rows; j++) for (let i = -1; i <= cols; i++) order.push([i, j, r()]); order.sort((a, b) => a[2] - b[2])
  for (const [i, j] of order) {
    if (r() < .02) continue; if (j === me.r && Math.abs(i - me.c) < 2 || (j === me.r + 1 || j === me.r + 2) && i === me.c) continue
    const [a0, b0] = P(i, j), a = a0 + (r() - .5) * cw * .16, b = b0 + (r() - .5) * ch * .16, [q, k] = tone(clamp(a / vw), clamp(b / vh)), im = art[r() * art.length | 0], W0 = cw * 1.02, H0 = W0 * .68
    at(a, b, (r() - .5) * .16, () => { x.drawImage(im, -W0 / 2, -H0 / 2, W0, H0); x.shadowColor = 'transparent'; x.fillStyle = `rgba(${q.map(Math.round)},${k})`; x.fillRect(-W0 / 2 + W0 * .03, -H0 / 2 + W0 * .03, W0 * .94, H0 - W0 * .06) }); pin(a, b - ch * .42)
  }
  // 最后那张旁边，字朝外钉着的是第一张：米线涨了五毛
  const [mx, my] = P(me.c, me.r), s = cw * 1.02 / w, el = h('div.mini.mailwall'), world = h('div.world', { style: { width: vw + 'px', height: vh + 'px' } })
  c.style.cssText = `position:absolute;left:0;top:0;width:${vw}px;height:${vh}px`; world.append(c)
  const nail = (o, a, b, rot) => { const e = back(ui, o.who, o.text, w), n = h('div.nail', { style: { left: a + 'px', top: b + 'px', transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)` } }, e, h('u')); world.append(n); return e }
  nail(cards[0], mx - cw * 1.03, my - ch * .06, 2.4); nail(cards[1], mx + cw * 1.02, my + ch * .08, -2); nail(cards[3], mx + cw * .05, my + ch * 1.05, 1.6); nail(cards[4], mx - cw * .06, my + ch * 2.12, -1.5)
  const last = nail(cards.at(-1), mx, my, -1.2), under = h('div.under'); last.append(under); el.append(world, h('div.lampl'))
  const zoom = k => { const z = Math.exp(Math.log(1 / s) * (1 - k)), f = (1 - k), cx = vw / 2, cy = vh / 2; world.style.transform = `translate(${cx - mx * z + (mx - cx) * (1 - f)}px,${cy - my * z + (my - cy) * (1 - f)}px) scale(${z})` }
  zoom(0); return { el, zoom, under }
}
