"""act.py <url> [width...]: act out the EDS page and assert what changed: hero, overlay, board, cards, dialogs, seeds,
compare, steps, install, menu, anchors, edit mode,
canvas. Each part runs in its own page, a few at a time. ONLY=canvas,edit in the environment runs those parts."""
import asyncio
import io
import os
import re
import sys
from pathlib import Path
from urllib.parse import unquote

from PIL import Image, ImageChops, ImageStat
from playwright.async_api import async_playwright

URL = sys.argv[1]
WIDTHS = [int(x) for x in sys.argv[2:]] or [1440, 390]
OUT = Path('/private/tmp/stardust-act')
OUT.mkdir(parents=True, exist_ok=True)
BAD = []
ONLY = [n for n in os.environ.get('ONLY', '').split(',') if n]

DLG = '''(d)=>{const q=(s)=>d.querySelector(s),box=(e)=>e.getBoundingClientRect(),p=box(q('.dlg-panel')),a=box(q('.dlg-art')),r=q('.dlg-rise'),
m=r.querySelector(':scope>[class^=a-],:scope>.m'),b=box(r),k=m&&box(m),h=box(q('.dlg-head'));
return {scroll:d.scrollHeight-d.clientHeight,top:Math.round(p.top),bottom:Math.round(innerHeight-p.bottom),
cut:!!k&&(k.top<b.top-1||k.bottom>b.bottom+1||k.left<b.left-1||k.right>b.right+1),over:h.bottom>a.top||a.bottom>p.bottom,mock:!!m}}'''


class Page:
    def __init__(self, p, w, name):
        self.p, self.w, self.name, self.err = p, w, name, []
        p.set_default_timeout(6000)
        p.on('pageerror', lambda e: self.err.append(str(e)[:200]))
        p.on('console', lambda m: m.type == 'error' and self.err.append(m.text[:200]))
        p.on('response', lambda r: r.status > 399 and self.err.append(f'{r.status} {r.url}'))

    async def open(self, hash=''):
        await self.p.goto(URL + hash)
        for _ in range(80):
            if await self.p.evaluate('!!window.sectionsLoaded'):
                break
            await self.p.wait_for_timeout(150)
        await self.p.wait_for_timeout(1500)

    def ok(self, n, v, want):
        good = want(v) if callable(want) else v == want
        if not good:
            BAD.append(f'{self.w} {self.name}: {n}')
            print(f'BAD  {self.w} {self.name}: {n} = {v}' + ('' if callable(want) else f' (want {want})'), flush=True)

    def css(self, s, k):
        return self.p.evaluate('([s,k])=>getComputedStyle(document.querySelector(s))[k]', [s, k])

    def txt(self, s):
        return self.p.text_content(s)

    async def show(self, s, block='center'):
        await self.p.evaluate("([s,b])=>document.querySelector(s).scrollIntoView({behavior:'instant',block:b})", [s, block])
        await self.p.wait_for_timeout(500)

    async def snap(self, n):
        await self.p.screenshot(path=str(OUT / f'{self.w}-{self.name}-{n}.jpg'), type='jpeg', quality=80)


async def hero(x):
    p, w = x.p, x.p.wait_for_timeout
    x.ok('h1 selected', await p.evaluate("!!document.querySelector('body > .lv-layer .lv-sel:not([hidden])')"), True)
    await p.click('.lv-head input')
    x.ok('one suggestion, in grey', await p.evaluate("(()=>{const i=document.querySelector('.lv-head input');return [i.value,i.placeholder,document.querySelectorAll('.lv-head .lv-sug').length].join('|')})()"), '|Make it bolder|0')
    await p.keyboard.press('ArrowRight')
    x.ok('right arrow takes it', await p.input_value('.lv-head input'), 'Make it bolder')
    await p.keyboard.press('Enter')
    await w(1900)
    x.ok('bolder', await x.css('h1', 'font-weight'), '640')
    x.ok('the next one', await p.get_attribute('.lv-head input', 'placeholder'), 'Say it louder')
    await p.fill('.lv-head input', 'Let “Live” carry the light')
    await p.keyboard.press('Enter')
    await w(1700)
    x.ok('Live is gold', await x.css('h1 em', 'color'), 'rgb(231, 165, 45)')
    x.ok('panel open', await x.css('.float', 'visibility'), 'visible')
    await x.snap('gold')
    await p.fill('.lv-head input', 'make it thinner and red')
    await p.keyboard.press('Enter')
    await w(1700)
    x.ok('free request', await x.css('h1', 'color'), lambda v: v != 'rgb(245, 245, 245)')
    if x.w > 760:
        await p.click('.lv-reset')
        await w(800)

        async def drag(s, dx, dy):
            b = await p.locator(s).bounding_box()
            a = (b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
            await p.mouse.move(*a)
            await p.mouse.down()
            await p.mouse.move(a[0] + dx, a[1] + dy, steps=6)
            await p.mouse.up()
            await w(700)
        for n, s, d, k, want in (
                ('padding', '.lv-grip.at-e', (24, 0), 'padding-left', '24px'),
                ('padding above and below', '.lv-grip.at-s', (0, 20), 'padding-top', '10px'),
                ('radius', '.lv-grip.round', (-24, 0), 'border-top-left-radius', '12px'),
                ('size', '.lv-grip.size.at-se', (-60, 0), 'font-size', lambda v: float(v[:-2]) < 88)):
            await drag(s, *d)
            x.ok(f'handle: {n}', await x.css('h1', k), want)
        top = "document.querySelector('.hero [data-lp=lede]').getBoundingClientRect().top - document.querySelector('.hero h1').getBoundingClientRect().bottom"
        was = await p.evaluate(top)
        await drag('.lv-grip.at-below', 0, -20)
        x.ok('handle: margin', round(await p.evaluate(top) - was), -20)
        await p.focus('.lv-grip.round')
        await p.keyboard.press('Shift+ArrowUp')
        await p.keyboard.press('ArrowUp')
        await w(700)
        x.ok('handle: keys', await x.css('h1', 'border-top-left-radius'), '23px')
        await x.snap('handles')
    for k, c, want in (('fill', 'electric', 'rgb(30, 72, 157)'), ('ink', 'gold', 'rgb(231, 165, 45)')):
        await p.click(f'.lv-paint.{k}')
        await p.click(f'.lv-pick [aria-label={c}]')
        await w(800)
        x.ok(f'picker: {k}', await x.css('h1', 'background-color' if k == 'fill' else 'color'), want)
    if x.w <= 760:
        await p.click('.float header b')
    await p.click('.lv-reset')
    await w(800)
    x.ok('nothing left on the title', await p.get_attribute('.hero h1', 'style'), lambda v: not v)
    x.ok('put back', await x.css('h1 em', 'color'), 'rgb(245, 245, 245)')
    x.ok('panel gone', await x.css('.float', 'visibility'), 'hidden')
    was = p.url
    await p.click('.hero .button.primary', force=True)
    await w(200)
    x.ok('store button goes nowhere', (p.url, await p.evaluate('scrollY') < 50), (was, True))
    x.ok('store button says so', await p.evaluate("[...document.querySelectorAll('.button[aria-disabled=true]')].map((a) => [a.textContent, a.title, a.hasAttribute('href')].join())"), ['Add to Chrome,Coming soon,false'] * 2)


async def overlay(x):
    p, w = x.p, x.p.wait_for_timeout
    await x.show('.ov', 'end')
    x.ok('starts with', await x.txt('.ov-count'), '2 changes')
    x.ok('version', await x.txt('.ov-vers li b'), 'Rounder button, airier cards')
    await p.click('.ov .lv-sug button >> nth=0')
    await w(1700)
    x.ok('ask', await x.css('.ov .sh-h', 'fontWeight'), '680')
    x.ok('hero untouched', await x.css('h1', 'fontWeight'), '250')
    await p.evaluate("(()=>{const r=document.querySelector('.ov-list input');r.value=760;r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}))})()")
    await w(700)
    x.ok('tune', await x.css('.ov .sh-h', 'fontWeight'), '760')
    await x.snap('tuned')
    await p.click('[data-t=versions]')
    await w(300)
    await p.click('.ov-save')
    await w(300)
    x.ok('saved', await x.txt('.ov-vers li b'), lambda v: 'older title' in v)
    await p.click('.ov-vers li:last-child button')
    await w(700)
    x.ok('original', await x.css('.ov .sh-h', 'fontWeight'), '400')
    await p.keyboard.press('Escape')
    await w(300)
    if x.w > 860:
        await p.click('[data-t=phone]')
        await w(1000)
        x.ok('phone', await p.evaluate("document.querySelector('.ov-shop').clientWidth"), lambda v: v <= 400)
        await p.click('[data-t=phone]')
    await p.click('[data-t=board]')
    await w(1200)
    await p.click('.ov .bd-sug button:not([hidden])')
    await w(2700)
    x.ok('frames', await p.evaluate("document.querySelectorAll('.ov .bf').length"), 4)
    await x.snap('board')
    await p.click('[data-t=page]')
    await w(900)
    await p.click('.sg-go')
    await w(1900)
    x.ok('usage', await x.txt('.ov .sh-p'), 'Four answers, one roast that fits.')
    await p.fill('.ov .lv-under input', 'xylophone')
    await p.keyboard.press('Enter')
    await w(300)
    x.ok('unknown request', bool(await x.txt('.ov .lv-no')), True)
    for i, n in ((1, 'redesign'), (2, 'migrate')):
        await p.click(f'.routes .seg button >> nth={i}')
        await w(900)
        x.ok(n, (await x.txt('.route-line.on')).strip().lower(), lambda v, n=n: v.startswith(n))
        x.ok(f'{n} drawn', await x.css('#route-drawn', 'visibility'), 'visible')
        await x.show('.diagram')
        await x.snap(n)


async def dialogs(x):
    p, w = x.p, x.p.wait_for_timeout
    ids = await p.evaluate("[...document.querySelectorAll('dialog')].map(d=>d.id)")
    x.ok('twelve dialogs', len(ids), 12)
    for i in ids:
        card = f"document.getElementById('{i}')"
        await p.evaluate(f"(()=>{{const d={card},l=[...d.parentElement.querySelectorAll('.bc-hit,.skill-hit')];l[[...d.parentElement.querySelectorAll('dialog')].indexOf(d)].click()}})()")
        await w(850)
        r = await p.evaluate(f'({DLG})({card})')
        x.ok(i, r, lambda v: v['scroll'] <= 0 and v['top'] >= 0 and v['bottom'] >= 0 and not v['cut'] and not v['over'] and v['mock'])
        await x.snap(i)
        await p.keyboard.press('Escape')
        await w(420)
        x.ok(f'{i} closes', await p.evaluate("!document.querySelector('dialog[open]') && !document.documentElement.classList.contains('locked')"), True)


async def rest(x):
    p, w = x.p, x.p.wait_for_timeout
    await x.show('.seed-view')
    await p.click('[data-next]')
    await w(1200)
    x.ok('seed 2', await x.txt('.seed-note.on'), lambda v: v.startswith('1980s'))
    await p.click('.seed-hit[aria-current=true]')
    b = await p.locator('.seed-view').bounding_box()
    await p.mouse.move(b['x'] + b['width'] * .5, b['y'] + 80)
    await p.mouse.down()
    await p.mouse.move(b['x'] + b['width'] * .1, b['y'] + 80, steps=8)
    await p.mouse.up()
    await w(1200)
    x.ok('seed drag', await x.txt('.seed-note.on'), lambda v: not v.startswith('1980s'))
    await x.snap('seeds')
    # a pointer on the cards selects nothing: they open, they are not a part to change
    await x.show('.bento')
    cards = await p.locator('.bento').bounding_box()
    frames = "[...document.querySelectorAll('.lv-layer *')].filter((e)=>/cards/i.test(e.textContent)&&!e.children.length&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})).length"
    if x.w > 700:
        await p.mouse.move(cards['x'] + 300, max(cards['y'], 0) + 40)
        await p.mouse.move(cards['x'] + 320, max(cards['y'], 0) + 60, steps=4)
        await w(500)
    x.ok('no frame on the cards', (await p.evaluate(frames), await p.evaluate("!!document.querySelector('.bento[data-lp]')")), (0, False))
    await x.show('.compare .cut')
    await p.click('.compare .seg button >> nth=1')
    await w(900)
    x.ok('direction', await p.evaluate("document.querySelectorAll('.compare .after')[1].classList.contains('on')"), True)
    # what is on screen, not only what is switched on: the old page left of the cut, the open direction right of it
    async def seen(at):
        box = await p.locator('.compare .cut').bounding_box()
        spot = (box['x'] + box['width'] * at, box['y'] + min(box['height'], 500) / 2)
        if x.w > 700:
            await p.mouse.move(box['x'] + box['width'] * 0.3, spot[1])
            await p.mouse.down()
            await p.mouse.move(*spot, steps=6)
            await p.mouse.up()
        else:
            await p.touchscreen.tap(*spot)
        await w(700)
        im = Image.open(io.BytesIO(await p.locator('.compare .cut').screenshot())).convert('RGB')
        return [im.crop((int(im.width * a), 0, int(im.width * b), im.height)).resize((24, 24), Image.BOX) for a, b in ((0, 0.18), (0.24, 0.76), (0.82, 1))]
    off = lambda a, b: sum(ImageStat.Stat(ImageChops.difference(a, b)).mean) / 3
    looks = []
    for i in range(3):
        await p.click(f'.compare .seg button >> nth={i}')
        await w(900)
        looks.append((await seen(0.2), await seen(0.8)))
    for i, (a, b) in enumerate(looks):
        x.ok(f'direction {i}: the slide changes the middle', off(a[1], b[1]), lambda v: v > 8)
        x.ok(f'direction {i}: another one looks different', off(a[1], looks[i - 1][0][1]), lambda v: v > 8)
        x.ok(f'direction {i}: the old page on the left', off(b[1], looks[i - 1][1][1]), lambda v: v < 3)
    await p.click('.compare .seg button >> nth=1')
    await w(900)
    x.ok('one line', await p.evaluate("[...document.querySelectorAll('.compare-lines > *')].filter(e=>getComputedStyle(e).visibility==='visible').length"), 1)
    await x.snap('compare')
    await x.show('.steps')
    widths = "[...document.querySelectorAll('.steps .skill')].map(e=>Math.round(e.getBoundingClientRect()[innerWidth>640?'width':'height']))"
    a = await p.evaluate(widths)
    card = p.locator('.steps .skill').nth(1)
    await (card.hover() if x.w > 700 else card.tap())
    await w(1000)
    z = await p.evaluate(widths)
    x.ok('steps widen', (a, z), lambda v: v[0][0] > v[0][1] and v[1][1] > v[1][0])
    x.ok('first touch only widens', await p.evaluate("!!document.querySelector('dialog[open]')"), False)
    await x.snap('steps')
    await x.show('.install')
    await p.click('.install .seg button >> nth=1')
    await w(500)
    x.ok('terminal 2', await x.css('.term:nth-child(2)', 'visibility'), 'visible')
    x.ok('terminal 1', await x.css('.term:nth-child(1)', 'visibility'), 'hidden')
    await p.context.grant_permissions(['clipboard-read', 'clipboard-write'])
    copy = '.install-buttons .actions:nth-child(2) .button.primary'
    before = await x.txt(copy)
    await p.click(copy)
    await w(200)
    x.ok('copied label', await x.txt(copy), lambda v: v != before)
    x.ok('clipboard', await p.evaluate('navigator.clipboard.readText()'), '/plugin marketplace add adobe/skills\n/plugin install stardust@adobe-skills')
    await x.snap('install')
    if x.w < 861:
        await p.evaluate("scrollTo({top:0,behavior:'instant'})")
        await p.click('.header .menu')
        await w(300)
        await x.snap('menu')
        await p.click('.header nav a >> nth=1')
    else:
        await p.evaluate("scrollTo({top:0,behavior:'instant'})")
        await p.click('.header nav a >> nth=1')
    await w(1800)
    x.ok('anchor', await p.evaluate("Math.round(document.getElementById('redesign').getBoundingClientRect().top)"), lambda v: abs(v) < 40)
    await x.open('?x=1#migrate')
    await w(1200)
    x.ok('deep link', await p.evaluate("Math.round(document.getElementById('migrate').getBoundingClientRect().top)"), lambda v: abs(v) < 60)


async def edit(x):
    """The switch in the header: off, only the title and the lede can change; on, every element."""
    p, w = x.p, x.p.wait_for_timeout
    wide = x.w > 860
    name = "document.querySelector('body > .lv-layer .lv-sel:not([hidden]) .lv-head .lv-pill')?.textContent.trim() ?? ''"
    cols = "getComputedStyle(document.querySelector('.bento')).gridTemplateColumns.split(' ').length"
    touch = (lambda s: p.click(s)) if x.w > 700 else (lambda s: p.tap(s))

    async def switch():
        if not wide:
            await touch('.header .menu')
            await w(300)
        await touch('.edit-switch')
        await w(700)

    async def at(s, up=170):
        await p.evaluate("([s,u])=>scrollTo({top:document.querySelector(s).getBoundingClientRect().top+scrollY-u,behavior:'instant'})", [s, up])
        await w(600)

    async def ask(t):
        await p.fill('.lv-head input', t)
        await p.keyboard.press('Enter')
        await w(1300)

    x.ok('parts at load', await p.evaluate("[...document.querySelectorAll('main [data-lp]')].filter((e)=>!e.closest('.ov, .statement')).map((e)=>e.dataset.lp).join()"), lambda v: v.split(',')[1:] == ['lede'] and v.count(',') == 1)
    before = await p.evaluate("document.querySelector('main').getBoundingClientRect().height")
    await switch()
    x.ok('switch on', await p.get_attribute('.edit-switch', 'aria-checked'), 'true')
    lit = "document.querySelectorAll('.lv-glow i').length"
    x.ok('the parts show themselves', await p.evaluate(lit), lambda v: v >= 3)
    await x.snap('glow')
    await w(3000)
    x.ok('and stop', await p.evaluate(lit), 0)
    if wide:
        # the name under the pointer is the first cell of the bar of the selected part
        cell = "(b)=>{const p=document.querySelector(`body > .lv-layer ${b}:not([hidden]) .lv-pill`),r=p?.getBoundingClientRect();return p&&[r.x,r.y,r.width,r.height,getComputedStyle(p.parentElement).backgroundColor,p.textContent].join()}"
        await p.hover('.hero .button.primary', force=True)
        await w(300)
        hovered = await p.evaluate(cell, '.lv-hov')
        await p.mouse.down()
        await p.mouse.up()
        await w(700)
        x.ok('the name stays where it was', await p.evaluate(cell, '.lv-sel'), lambda v: v and v == hovered)
    x.ok('the page keeps its height', await p.evaluate("document.querySelector('main').getBoundingClientRect().height"), before)
    await at('.bento')
    await touch('.bento .bc h3')
    await w(500)
    x.ok('card title', await p.evaluate(name), lambda v: 'Heading' in v)
    x.ok('no dialog while editing', await p.evaluate("!!document.querySelector('dialog[open]')"), False)
    await ask('make it bolder')
    await w(900)
    x.ok('card title bolder', float(await x.css('.bento .bc h3', 'font-weight')), lambda v: v > 300)
    await touch('.lv-sel .lv-up')
    await w(400)
    await touch('.lv-sel .lv-up')
    await w(500)
    x.ok('the grid', await p.evaluate(name), lambda v: 'Cards' in v)
    was = await p.evaluate(cols)
    await ask('put them in two columns')
    x.ok('two columns', await p.evaluate(cols), 2)
    x.ok('no card spills', await p.evaluate("[...document.querySelectorAll('.bento .bc')].every((c)=>c.getBoundingClientRect().right<=innerWidth)"), True)
    await x.snap('two-columns')
    await ask('make the gap 40px')
    x.ok('gap', await x.css('.bento', 'column-gap'), '40px')
    await ask('make the last card gold')
    x.ok('one card', await x.css('.bento .bc:last-of-type', 'background-color'), 'rgb(231, 165, 45)')
    await ask('nine columns please')
    x.ok('says what it cannot do', bool(await x.txt('body > .lv-layer .lv-no')), True)
    await touch('.lv-cols button:first-child')
    await w(800)
    x.ok('stepper', await p.evaluate(cols), 1)
    if wide:
        await p.keyboard.press('Escape')
        for s, n in (('.hero .button.primary', 'Button'), ('.routes .seg button:nth-child(2)', 'Button'), ('.ov', 'Demo'), ('.skills .skill:nth-child(2)', 'Card'), ('.cut', 'Comparison'), ('.term.on', 'Terminal'), ('.footer li a', 'Link')):
            await at(s, 300)
            url = p.url
            b = await p.locator(s).first.bounding_box()
            await p.mouse.click(b['x'] + b['width'] / 2, b['y'] + min(b['height'] / 2, 40))
            await w(400)
            x.ok(f'selects {s}', (await p.evaluate(name), p.url == url), lambda v, n=n: n in v[0] and v[1])
        x.ok('tab waits', await p.evaluate("document.querySelectorAll('.routes .seg button')[1].getAttribute('aria-pressed') || document.querySelectorAll('.routes .seg button')[1].getAttribute('aria-selected')"), lambda v: v != 'true')
    await switch()
    x.ok('changes stay', await p.evaluate(cols), 1)
    x.ok('a card opens again', await p.evaluate("(()=>{document.querySelector('.bc-hit').click();return !!document.querySelector('dialog[open]')})()"), True)
    await p.keyboard.press('Escape')
    await w(600)
    if not await p.evaluate("document.querySelector('.lv-reset').checkVisibility()"):
        await touch('.float header b')
        await w(300)
    await touch('.lv-reset')
    await w(900)
    x.ok('all back', (await p.evaluate(cols), await p.evaluate("[...document.querySelectorAll('.bento, .bento > .bc, .bento h3')].filter((e)=>e.getAttribute('style')).length")), (was, 0))


async def canvas(x):
    p, w = x.p, x.p.wait_for_timeout
    wide = x.w > 860
    frames = "document.querySelectorAll('.cv-frame').length"
    look = "document.querySelector('.bento-container').dataset.look || ''"
    said = "document.querySelector('.cv-say').textContent"

    async def ask(t, ms=1800):
        await p.fill('.cv-dock input', t)
        await p.keyboard.press('Enter')
        await w(ms)

    async def switch():
        if not wide:
            await p.click('.header .menu')
            await w(300)
        await p.click('.edit-switch')
        await w(500)

    async def door(name):
        await p.evaluate("(n)=>[...document.querySelectorAll('.cv-door')].find((b)=>b.ariaLabel===`Open ${n} in its canvas`).click()", name)
        await w(1300)
    x.ok('no doors before editing', await p.evaluate("document.querySelectorAll('.cv-door').length"), 0)
    await switch()
    # the backend leaves an empty section where the metadata was
    x.ok('a door for each section and the page', await p.evaluate("document.querySelectorAll('.cv-door').length === document.querySelectorAll('main > .section:has(> *)').length + 2"), True)
    if not wide:
        await p.click('.header .menu')
    await x.show('.bento')
    before = await p.evaluate("document.querySelector('.bento-container').getBoundingClientRect().height")
    await door('Live')
    x.ok('one frame', await p.evaluate(frames), 1)
    x.ok('field has the keyboard', await p.evaluate("document.activeElement.matches('.cv-dock input')"), lambda v: v or not wide)
    await p.focus('.cv-dock input')
    await p.keyboard.press('ArrowRight')
    x.ok('the arrow takes the suggestion', await p.input_value('.cv-dock input'), lambda v: 'directions' in v)
    await p.keyboard.press('Enter')
    await w(4200)
    x.ok('three more', await p.evaluate(frames), 4)
    x.ok('three grounds', await p.evaluate("new Set([...document.querySelectorAll('.cv-page .bento-container')].map((n)=>getComputedStyle(n).backgroundColor)).size"), 4)
    x.ok('the page waits', await p.evaluate(look), '')
    await x.snap('directions')
    # a plain scroll area: the browser moves the board both ways, at once and by as much as the wheel says
    at = "(()=>{const v=document.querySelector('.cv-view'),r=document.querySelector('.cv-frame').getBoundingClientRect();return [v.scrollLeft,v.scrollTop,Math.round(r.left),Math.round(r.top)]})()"
    x.ok('it scrolls both ways', await p.evaluate("(()=>{const v=document.querySelector('.cv-view');return getComputedStyle(v).overflow==='auto'&&v.scrollWidth>v.clientWidth&&v.scrollHeight>v.clientHeight})()"), lambda v: v or not wide)
    await p.evaluate("document.querySelector('.cv-view').scrollTo({left:0,top:0,behavior:'instant'})")
    await w(200)
    was = await p.evaluate(at)
    if wide:
        await p.mouse.move(x.w / 2, 400)
        await p.mouse.wheel(60, 40)
        await w(400)
        x.ok('the wheel scrolls it', [b - a for a, b in zip(was, await p.evaluate(at))], [60, 40, -60, -40])
        await p.click('.cv-frame:nth-child(2) .cv-hit')
        await p.keyboard.press('ArrowRight')
        await w(500)
        x.ok('the arrow keys scroll it', (await p.evaluate(at))[0], lambda v: v > 60)
    x.ok('the page below stays', await p.evaluate("getComputedStyle(document.documentElement).overflow"), 'hidden')
    await ask('the same but dark')
    x.ok('a branch', (await p.evaluate(frames), await p.evaluate("document.querySelector('.cv-frame.on small').textContent")), (5, 'from 1'))
    await ask('bake a cake')
    x.ok('says what it cannot do', (await p.evaluate(frames), await p.evaluate(said)), lambda v: v[0] == 5 and 'no model' in v[1])
    await ask('mix 1 and 2')
    x.ok('a mix', await p.evaluate(frames), 6)
    await p.click('.cv-frame.on .cv-drop')
    await w(700)
    x.ok('one can go', await p.evaluate(frames), 5)
    x.ok('the dock fits', await p.evaluate("(()=>{const r=document.querySelector('.cv-dock .lv-head').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})()"), True)
    for _ in range(12):
        await p.keyboard.press('Tab')
    x.ok('the keyboard stays in', await p.evaluate("!!document.activeElement.closest('.cv')"), True)
    await p.keyboard.press('Escape')
    await w(1100)
    x.ok('Escape leaves it as it was', (await p.evaluate("!!document.querySelector('.cv')"), await p.evaluate(look), await p.evaluate("document.querySelector('.bento-container').getBoundingClientRect().height")), (False, '', before))
    await door('Live')
    x.ok('the variants are kept', await p.evaluate(frames), 5)
    await ask('green, two columns')
    await p.click('.cv-use')
    await w(1500)
    x.ok('it is on the page', (await p.evaluate("!!document.querySelector('.cv')"), bool(await p.evaluate(look)), await p.evaluate("getComputedStyle(document.querySelector('.bento')).gridTemplateColumns.split(' ').length")), (False, True, 2))
    x.ok('the panel lists it', await x.txt('.float'), lambda v: 'Use the variant' in v)
    x.ok('nothing spills', await p.evaluate('document.documentElement.scrollWidth <= innerWidth'), True)
    await x.snap('used')
    await door('the whole page')
    x.ok('the page has all of its sections', await p.evaluate("document.querySelectorAll('.cv-page main > .section:has(> *)').length === document.querySelectorAll('body > main > .section:has(> *)').length"), True)
    await ask('two directions', 3600)
    x.ok('pages side by side', await p.evaluate(frames), 3)
    x.ok('no id twice', await p.evaluate("(()=>{const i=[...document.querySelectorAll('[id]')].map((n)=>n.id);return i.filter((n,k)=>i.indexOf(n)!==k)})()"), [])
    await x.snap('page')
    await p.click('.cv-use')
    await w(1500)
    x.ok('the whole page wears it', await p.evaluate("[...document.querySelectorAll('body > main > .section:has(> *), footer .footer-wrapper, footer.footer-wrapper')].every((n)=>n.dataset.look)"), True)
    if not await p.evaluate("document.querySelector('.lv-reset').checkVisibility()"):
        await p.click('.float header b')
        await w(300)
    await p.click('.lv-reset')
    await w(900)
    x.ok('all back', (await p.evaluate("document.querySelectorAll('[data-look],[data-turn],[data-night]').length"), await p.evaluate("document.querySelector('.bento-container').getBoundingClientRect().height")), lambda v: v[0] == 0 and abs(v[1] - before) < 2)


async def simple(x):
    """the page of the template simple: ONLY=simple, with its address"""
    p, w = x.p, x.p.wait_for_timeout
    wide = x.w > 860
    sel = "document.querySelector('.demo-stage .lv-sel')"
    x.ok('heads in the middle', await p.evaluate("[...document.querySelectorAll('main > .section > .default-content-wrapper :is(h2,h3,p)')].filter((n)=>{const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();return Math.abs(b.left+b.right-document.documentElement.clientWidth)>6}).map((n)=>n.textContent)"), [])
    x.ok('no sideways scroll', await p.evaluate('document.documentElement.scrollWidth <= innerWidth'), True)
    x.ok('the name is whole in the first screen, under the button', await p.evaluate("(()=>{const n=document.querySelector('.hero-word'),r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect(),f=parseFloat(getComputedStyle(n).fontSize),m=(b.top+b.bottom)/2;return b.left>=0&&b.right<=innerWidth&&m+.37*f<innerHeight&&m-.37*f>document.querySelector('.hero .actions').getBoundingClientRect().bottom-2&&n.ariaHidden==='true'})()"), True)
    await p.evaluate("[...document.querySelectorAll('.header a')].find((a)=>a.getAttribute('href')==='/#install').click()")
    await w(1500)
    x.ok('Get Stardust lands on the heading, all of it in view', await p.evaluate("[document.querySelector('.install-container h2').getBoundingClientRect().top, innerHeight-document.querySelector('.install-terms').getBoundingClientRect().bottom]"), lambda v: 0 < v[0] < 160 and v[1] > 0)
    await p.evaluate("history.replaceState(null,'',location.pathname);scrollTo({top:0,behavior:'instant'})")
    await w(400)
    x.ok('one way in', await p.evaluate("[...document.querySelectorAll('.hero .actions a')].map((a)=>a.textContent+' '+a.getAttribute('href'))"), ['Join the waitlist /next/waitlist'])
    await x.show('.demo-stage', 'start')
    await w(6000)
    x.ok('it plays by itself', await p.evaluate("document.querySelectorAll('.demo-steps .on').length"), 3)
    b = await p.locator('.demo-stage .sh-b').bounding_box()
    await p.mouse.click(b['x'] + 20, b['y'] + 10)
    await w(500)
    x.ok('somebody takes over', (await p.evaluate("document.querySelectorAll('.demo-steps .on').length"), 'Button' in await x.txt('.demo-stage .lv-sel .lv-pill')), lambda v: v[1])
    await p.fill('.demo-stage .lv-ask input', 'make it red')
    x.ok('the second step', await p.evaluate("document.querySelectorAll('.demo-steps .on').length"), 2)
    was = await x.css('.demo-stage .sh-b', 'background-color')
    await p.keyboard.press('Enter')
    await w(1700)
    x.ok('it answers', await x.css('.demo-stage .sh-b', 'background-color'), lambda v: v != was)
    x.ok('the third step', await p.evaluate("document.querySelectorAll('.demo-steps .on').length"), 3)
    await p.click('.demo-undo')
    await w(900)
    x.ok('undo', await x.css('.demo-stage .sh-b', 'background-color'), was)
    await w(4000)
    x.ok('it does not play again', await p.evaluate("document.querySelectorAll('.demo-steps .on').length"), 1)
    x.ok('the light is back at the first step', await p.evaluate("+document.querySelector('.demo-way').style.getPropertyValue('--at')"), lambda v: abs(v - 1 / 3) < 0.01)
    x.ok('no part is under its own prompt', await p.evaluate("(()=>{const r=(s)=>document.querySelector('.demo-stage '+s).getBoundingClientRect();return r('.lv-sel .lv-head').top>r('.sh-b').bottom})()"), True)
    x.ok('the page keeps its own title', await p.evaluate("!!document.querySelector('.hero h1.lv-part')"), True)
    # the workflow: the gold goes through once, a step opens the card of its name
    for i, last in enumerate(('prototype', 'rollout')):
        f = p.locator('.flow').nth(i)
        await f.evaluate("(n)=>n.scrollIntoView({behavior:'instant',block:'center'})")
        await w(4600)
        x.ok(f'workflow {i} done', await f.evaluate("(n)=>[...n.querySelectorAll('.flow-step')].map((s)=>+s.style.getPropertyValue('--p'))"), [1, 1, 1])
        x.ok(f'workflow {i} fits', await f.evaluate("(n)=>[...n.querySelectorAll('.flow-go, .flow-label, q')].filter((e)=>e.scrollWidth>e.clientWidth+1||(e.matches('.flow-go')&&innerWidth>860&&e.offsetWidth>e.parentElement.offsetWidth-12)).map((e)=>e.textContent)"), [])
        await f.locator('.flow-go').last.click()
        await w(800)
        x.ok(f'workflow {i} opens its card', await p.evaluate("document.querySelector('dialog[open]')?.id"), f'skill-{last}')
        await p.keyboard.press('Escape')
        await w(500)
    # the loose words: one is thrown, stays in the section, and is back once it was out of sight
    await x.show('.statement .drawn', 'center')
    await w(400)
    far = "(()=>{const t=getComputedStyle(document.querySelector('.cu-6')).translate.split(' ').map(parseFloat);return Math.hypot(t[0]||0,t[1]||0)})()"
    b = await p.locator('.cu-6').bounding_box()
    await p.mouse.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    await p.mouse.down()
    await p.mouse.move(b['x'] + b['width'] / 2 + 60, b['y'] + b['height'] / 2 - 70, steps=6)
    await p.mouse.up()
    await w(1800)
    x.ok('a word is thrown', await p.evaluate(far), lambda v: v > 30)  # on a phone it bounces off the edge
    x.ok('no sideways scroll after it', await p.evaluate('document.documentElement.scrollWidth <= innerWidth'), True)
    await p.evaluate("scrollTo({top:0,behavior:'instant'})")
    await w(400)
    x.ok('and is back in its place', await p.evaluate(far), 0)
    n = await p.locator('.bc-hit, .skill-hit').count()
    for i in range(n):
        await p.evaluate("(i)=>{const b=document.querySelectorAll('.bc-hit, .skill-hit')[i];b.scrollIntoView({behavior:'instant',block:'center'});b.click()}", i)
        await w(750)
        d = await p.evaluate(f"({DLG})(document.querySelector('dialog[open]'))")
        x.ok(f'dialog {i} fits', d, lambda v: v['scroll'] <= 0 and not v['cut'] and not v['over'] or not wide)
        if i in (0, 3, 6):
            await x.snap(f'dialog-{i}')
        await p.keyboard.press('Escape')
        await w(450)
    if wide:
        await p.evaluate("scrollTo({top:0,behavior:'instant'})")
        await p.click('.edit-switch')
        await w(400)
        x.ok('canvas names', await p.evaluate("[...document.querySelectorAll('.cv-slot .cv-door')].map((b)=>b.ariaLabel.replace(/Open | in its canvas/g,''))"), ['Hero', 'Demo', 'Live', 'Statement', 'Redesign', 'Seeds', 'Comparison', 'Migrate', 'Install', 'Footer'])
        await p.click('.cv-door.whole')
        await w(1200)
        await p.fill('.cv-dock input', 'three directions')
        await p.keyboard.press('Enter')
        await w(4200)
        x.ok('variants', await p.evaluate("document.querySelectorAll('.cv-frame').length"), 4)
        await x.snap('canvas')


async def waitlist(x):
    """the waitlist: ONLY=waitlist, with its address. Its server and the sign-in are stood in, so nothing is written"""
    p, w = x.p, x.p.wait_for_timeout
    state = {'joined': False, 'signed': False, 'down': False, 'ended': False, 'got': None}

    async def server(r):
        q = r.request
        cors = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*'}
        path = q.url.split('/api/')[1]
        if q.method == 'OPTIONS':
            await r.fulfill(status=204, headers=cors)
        elif state['down']:
            await r.abort()
        elif not state['signed'] or q.headers.get('x-wl-session') != 'wl_test' or (path == 'join' and state['ended']):
            state['ended'] = False
            await r.fulfill(status=401, headers=cors, json={'error': 'Sign in'})
        elif path == 'join':
            state.update(got=q.post_data_json['answers'], joined=True)
            await r.fulfill(headers=cors, json={'ok': True})
        else:
            await r.fulfill(headers=cors, json={'name': 'Kim Lee', 'email': 'kim@corp.example', 'joined': state['joined']})

    async def door(r):
        q = dict(kv.split('=', 1) for kv in r.request.url.split('?', 1)[1].split('&'))
        state.update(signed=True, other=q.get('other'))
        back = unquote(q['back'])
        await r.fulfill(content_type='text/html', body=f"<script>location.replace('{back}#sl-session=wl_test&sl-state={q['state'] if not state.get('forged') else 'no'}')</script>")
    await p.route('**/api/*', server)
    await p.route(re.compile(r'/\?back='), door)
    head = "document.querySelector('.wl-screen :is(h1,h2)').textContent"

    async def screen(name):
        for _ in range(40):
            if await p.evaluate("document.querySelector('.waitlist')?.dataset.screen") == name:
                break
            await w(100)
        await w(300)
        return await p.evaluate("document.querySelector('.waitlist').dataset.screen") == name
    press = lambda t: p.get_by_role('button', name=t, exact=True).click()
    x.ok('it asks to sign in', await screen('sign-in'), True)
    x.ok('it stands alone', await p.evaluate("!document.querySelector('body > header, body > footer')?.offsetHeight"), True)
    state['forged'] = True
    await press('Sign in')
    await w(900)
    x.ok('a session this tab did not ask for is not taken', await screen('sign-in'), True)
    state['forged'] = False
    await press('Sign in')
    x.ok('back with a question', await screen('question'), True)
    x.ok('the session left the address', 'sl-' in p.url, False)
    x.ok('it waits for an answer', await p.evaluate("document.querySelector('.wl-go .primary').disabled"), True)
    for i in range(3):
        await p.click('.wl-option >> nth=1')
        await w(800)
    x.ok('one answer goes on', await p.evaluate("document.querySelectorAll('.wl-thread .on').length"), 4)
    x.ok('the heading has the focus', await p.evaluate("document.activeElement === document.querySelector('.wl-screen h2')"), True)
    await press('Back')
    await w(400)
    x.ok('the answer is kept', await p.evaluate("[...document.querySelectorAll('.wl-option')].map((b)=>b.ariaPressed).join()"), lambda v: v.split(',')[1] == 'true' and v.count('true') == 1)
    await press('Use another account')
    await w(900)
    x.ok('another account: Adobe is asked which, and the answers are gone', (state['other'], await screen('question'), await p.evaluate("document.querySelectorAll('.wl-thread .on').length+document.querySelectorAll('.wl-option[aria-pressed=true]').length")), ('1', True, 1))
    for i in range(3):
        await p.click('.wl-option >> nth=1')
        await w(800)
    await press('Back')
    await w(400)
    await press('Continue')
    await w(400)
    x.ok('optional: it can be left out', await x.txt('.wl-go .primary'), 'Skip')
    await p.fill('.wl-field', 'corp.example')
    await p.keyboard.press('Enter')
    await w(400)
    for i in (0, 1, 2, 1):
        await p.click(f'.wl-option >> nth={i}')
    x.ok('the tiles close their rectangle', await p.evaluate("(()=>{const g=document.querySelector('.wl-options');return Math.round(g.getBoundingClientRect().right-g.lastElementChild.getBoundingClientRect().right)})()"), 0)
    state['down'] = True
    await press('Join the waitlist')
    await w(700)
    x.ok('it says when the server is away', await x.txt('.wl-error'), lambda v: 'did not answer' in v)
    state.update(down=False, ended=True)
    await press('Join the waitlist')
    x.ok('a sign-in that ended asks again', (await screen('sign-in'), 'still here' in await x.txt('.wl-error')), (True, True))
    await press('Sign in')
    await screen('question')
    for _ in range(4):
        await p.click('.wl-go .primary')
        await w(400)
    await press('Join the waitlist')
    x.ok('on the list', (await screen('done'), 'kim@corp.example' in await x.txt('.wl-screen')), (True, True))
    x.ok('what was sent', state['got'], lambda v: sorted(v) == ['company', 'experience', 'role', 'sites', 'tools'] and v['sites'] == 'corp.example' and len(v['tools']) == 2)
    x.ok('it fits', await p.evaluate('[document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight]'), [0, 0])
    await p.reload()
    x.ok('it knows who is on the list', await screen('done'), True)
    x.err = [e for e in x.err if '401' not in e and 'ERR_FAILED' not in e]


async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--use-angle=metal'])
        gate = asyncio.Semaphore(4)

        async def one(fn, w):
            async with gate:
                c = await b.new_context(viewport={'width': w, 'height': 900 if w > 700 else 844}, has_touch=w < 700, is_mobile=w < 700)
                x = Page(await c.new_page(), w, fn.__name__)
                try:
                    await x.open()
                    await fn(x)
                except Exception as e:  # noqa: BLE001
                    BAD.append(f'{w} {fn.__name__} stopped')
                    print(f'STOP {w} {fn.__name__}: {str(e)[:300]}', flush=True)
                if x.err:
                    BAD.append(f'{w} {fn.__name__} errors')
                    print('ERR ', w, fn.__name__, x.err[:4], flush=True)
                await c.close()
        await asyncio.gather(*[one(f, w) for w in WIDTHS for f in (hero, overlay, dialogs, rest, edit, canvas, simple, waitlist) if (f.__name__ in ONLY if ONLY else f not in (simple, waitlist))])
        await b.close()
        print('all good' if not BAD else f'{len(BAD)} bad: {BAD}')

asyncio.run(main())
