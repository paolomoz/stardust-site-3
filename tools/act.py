"""act.py <url> [width...]: act out the EDS page and assert what changed: hero, overlay, board, cards, dialogs, seeds,
compare, steps, install, menu, anchors. Each part runs in its own page, a few at a time."""
import asyncio
import io
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageStat
from playwright.async_api import async_playwright

URL = sys.argv[1]
WIDTHS = [int(x) for x in sys.argv[2:]] or [1440, 390]
OUT = Path('/private/tmp/stardust-act')
OUT.mkdir(parents=True, exist_ok=True)
BAD = []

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
    x.ok('deep link', await p.evaluate("Math.round(document.getElementById('migrate').getBoundingClientRect().top)"), lambda v: abs(v) < 60)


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
        await asyncio.gather(*[one(f, w) for w in WIDTHS for f in (hero, overlay, dialogs, rest)])
        await b.close()
        print('all good' if not BAD else f'{len(BAD)} bad: {BAD}')

asyncio.run(main())
