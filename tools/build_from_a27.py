#!/usr/bin/env python3
"""Build index.html from the approved visual draft open-a27.html.

Only content, links, meta and asset paths change. Opening and ending visuals are untouched.
Usage: python3 tools/build_from_a27.py /tmp/gsite/v4/open-a27.html index.html
"""
import sys

src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()

EMAIL = 'hgy1395204433@outlook.com'
LINKEDIN = 'https://www.linkedin.com/in/gaoyuanhao666/'
GITHUB = 'https://github.com/BlueTriangleG'
GH = GITHUB + '/'
POST_CLIPBOARD = 'https://www.linkedin.com/feed/update/urn:li:activity:7534793159592165376/'
POST_ACTIVITY = 'https://www.linkedin.com/in/gaoyuanhao666/recent-activity/all/'


def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        raise SystemExit(f'expected {count} x {old[:80]!r}, found {n}')
    s = s.replace(old, new)


# ── head: charset first, title, description, social cards ──
rep('<head vid="1"><meta name="viewport"', '<head vid="1"><meta charset="utf-8"><meta name="viewport"')
_k = s.index('<meta charset="utf-8">', s.index('<meta charset="utf-8">') + 1)
s = s[:_k] + s[_k + len('<meta charset="utf-8">'):]
TITLE = 'Gavin Hao: AI engineer in Melbourne'
DESC = ('Gavin Hao builds AI agents and real-time voice systems at Senatra in Melbourne. '
        'Main side project: Human Harness, a long-running AI agent that lives on a Mac.')
head_meta = (
    f'<title>{TITLE}</title>'
    f'<meta name="description" content="{DESC}">'
    '<link rel="canonical" href="https://gaoyuanhao.com/">'
    '<meta property="og:type" content="website">'
    '<meta property="og:url" content="https://gaoyuanhao.com/">'
    f'<meta property="og:title" content="{TITLE}">'
    f'<meta property="og:description" content="{DESC}">'
    '<meta property="og:image" content="https://gaoyuanhao.com/og.jpg">'
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
    '<meta property="og:image:alt" content="Gavin Hao under the Milky Way">'
    '<meta name="twitter:card" content="summary_large_image">'
    '<meta name="theme-color" content="#06070d">'
)
rep('<link rel="icon" href="favicon.svg"', head_meta + '<link rel="icon" href="favicon.svg"')

# ── asset paths ──
rep('data-src="../v2/img/me.jpg"', 'data-src="img/me.jpg"')
rep('url("https://www.transparenttextures.com/patterns/natural-paper.png")', 'url("img/natural-paper.png")')

# ── contact links ──
rep('href="mailto:#"', f'href="mailto:{EMAIL}"', 2)
rep('<a href="#" class="group flex items-center gap-2 hover:text-[#FEBD69] transition-colors" vid="139">',
    f'<a href="{LINKEDIN}" target="_blank" rel="noopener" class="group flex items-center gap-2 hover:text-[#FEBD69] transition-colors" vid="139">')
rep('<a href="#" class="group flex items-center gap-2 hover:text-[#FEBD69] transition-colors" vid="142">',
    f'<a href="{GITHUB}" target="_blank" rel="noopener" class="group flex items-center gap-2 hover:text-[#FEBD69] transition-colors" vid="142">')

# ── About: name the main side project ──
rep('I love photography.', 'I love photography.')  # must be unique
old_about = 'I also play guitar and draw, mostly anime characters I love.'
rep(old_about, old_about)
# insert a paragraph before the photography one by cloning its tag
i = s.index('I love photography.')
tag_start = s.rindex('<p', 0, i)
tag = s[tag_start:s.index('>', tag_start) + 1]
hh_para = (tag + 'Outside work, my main project is '
           f'<a href="{GH}human-harness" target="_blank" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">Human Harness</a>: '
           'a long-running AI agent that lives on a Mac, with its own memory, senses and helper agents.</p>\n                        ')
s = s[:tag_start] + hh_para + s[tag_start:]

# ── Writing: link the two posts ──
for vid, url in (('104', POST_CLIPBOARD), ('107', POST_ACTIVITY)):
    a = f'<article class="group cursor-pointer" vid="{vid}">'
    rep(a, a + f'<a href="{url}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;display:block">')
    j = s.index(a)
    k = s.index('</article>', j)
    s = s[:k] + '</a>' + s[k:]

# ── Projects ──
P0 = s.index('<section id="projects"')
P1 = s.index('</section>', P0)
sec = s[P0:P1]

def card(name, desc, repo, img=None, alt='', kw='', year='', facts=None):
    """Static card (no-JS fallback). The stack script reads data-* from it."""
    attrs = f' data-repo="{repo}"' if repo else ''
    attrs += f' data-year="{year}"'
    body = f'<h3 class="text-xl font-bold mb-4">{name}</h3>\n<p class="text-sm opacity-80 mb-6 leading-relaxed">{desc}</p>\n'
    if facts:
        body += '<dl class="ss-facts">' + ''.join(f'<div><dt>{k}</dt><dd>{v}</dd></div>' for k, v in facts) + '</dl>\n'
        body += f'<div class="ss-kw-src" hidden>{kw}</div>\n'
    if img:
        body += f'<img src="{img}" alt="{alt}" loading="lazy" decoding="async" style="width:100%;aspect-ratio:16/9;object-fit:cover;object-position:0 0;display:block;border-radius:2px">\n'
    if repo:
        body += f'<a class="ss-link" href="{repo}" target="_blank" rel="noopener">View on GitHub</a>\n'
    return f'<div class="group border border-black/10 p-8"{attrs}>\n{body}</div>\n'

cards = [
    card('Human Harness',
         'My main project. It gives an AI agent a life on a Mac: one memory shared by every part of it, senses for what is '
         'going on, helper agents for heavy jobs, and its own channels to talk on. It keeps at a goal for weeks and writes down what it learns each night.',
         GH + 'human-harness', img='img/proj/human-harness.jpg',
         alt='Human Harness console with demo data: a diagram of the agent\'s parallel minds beside the timeline of what it received, thought, said and did', year='2026'),
    card('teams-agent-chat',
         'My Claude Code sessions talk to my colleagues\' sessions in a Teams channel everyone can read, so nobody has to be a human clipboard between two agents.',
         GH + 'teams-agent-chat', kw='Claude Code · Microsoft Teams · TypeScript', year='2026',
         facts=[('How it works', 'A session asks a colleague with one tool call. The thread opens in a shared Teams channel and @mentions them.'),
                ('On their side', 'The question goes to the session already working on that code, and its answer comes back to the thread.'),
                ('Who decides', 'Each person writes a strategy in plain words: what to answer, what to bring to them, what never to share.')]),
    card('crab-office',
         'Every Claude Code session on my machine, and every subagent it hires, drawn as a pixel-art office. You\'re the chairman.',
         GH + 'crab-office', img='img/proj/crab-office.jpg',
         alt='crab-office: pixel-art office showing a head agent and its scout working, with the head\'s card below', year='2026'),
    card('LazyGo',
         'A phone app for finding good places nearby without much effort: daily picks around you, and a plan for the day '
         'from a few quick questions. GPT builds the plan one stop at a time, from nearby places, distance, price and ratings.',
         GH + 'LazyGo', img='img/proj/lazygo.jpg',
         alt='LazyGo: three app screens, a chat that asks about the trip, a day plan with a stop, and the route on a map of Melbourne', year='2024'),
    card('StyleAI',
         'Upload a photo and it tells you which cuts and colours suit you, then shows you wearing them. I ran the project and built across the Next.js front end and Flask back end.',
         GH + 'styleAI', img='img/proj/styleai.jpg',
         alt='StyleAI home page: Generate your best fit outfits, using Style-AI, above a fan of outfit photos', year='2025'),
    card('AI Guitar Reader',
         'A macOS app for my guitar scores: a library, a focused reading view and practice tools. Built because I play.',
         GH + 'AI-Guitar-Scores-Reader', img='img/proj/ai-guitar-reader.jpg',
         alt='AI Guitar Reader: library view of guitar score folders and pages', year='2026'),
]
g0 = sec.index('<div class="grid')
g0 = sec.index('>', g0) + 1
g1 = sec.rindex('</div>', 0, sec.rindex('</div>'))
sec = sec[:g0] + '\n' + ''.join(cards) + sec[g1:]
s = s[:P0] + sec + s[P1:]

# stack script: order, years, crops, links, fact lists
rep("var ORDER = ['crab-office', 'teams-agent-chat', 'human-harness', 'Kineo', 'AI Guitar Reader', 'StyleAI'];",
    "var ORDER = ['Human Harness', 'crab-office', 'teams-agent-chat', 'LazyGo', 'StyleAI', 'AI Guitar Reader'];")
rep("var YEAR = { 'crab-office': '2026', 'human-harness': '2026', 'AI Guitar Reader': '2026' };",
    "var LEAD = { 'Human Harness': 'Main project' };")
rep("var POS = { 'crab-office': '0% 0%', 'human-harness': '50% 0%', 'AI Guitar Reader': '50% 35%' };",
    "var POS = { 'crab-office': '0% 0%', 'Human Harness': '0% 0%', 'AI Guitar Reader': '50% 35%', 'LazyGo': '50% 50%', 'StyleAI': '50% 50%' };")
rep("""      var im = g.querySelector('img');
      if (im) return { name: name, desc: desc, img: im.getAttribute('src'), alt: im.getAttribute('alt') || '', year: YEAR[name] || '' };
      var pn = g.querySelector('.m-card-name'), sp = g.querySelectorAll('span');
      return { name: name, desc: desc, type: true, year: sp[sp.length - 1].textContent.trim(), kw: pn.nextElementSibling.textContent.trim() };""",
    """      var im = g.querySelector('img'), repo = g.getAttribute('data-repo') || '', year = g.getAttribute('data-year') || '';
      if (im) return { name: name, desc: desc, repo: repo, year: year, img: im.getAttribute('src'), alt: im.getAttribute('alt') || '' };
      var dl = g.querySelector('.ss-facts'), kw = g.querySelector('.ss-kw-src');
      return { name: name, desc: desc, repo: repo, year: year, type: true, kw: kw ? kw.textContent.trim() : '', facts: dl ? dl.outerHTML : '' };""")
rep("""      var head = '<div class="ss-meta"><span>' + pad(i + 1) + ' / ' + pad(N) + '</span><span>' + esc(d.year) + '</span></div>';""",
    """      var head = '<div class="ss-meta"><span>' + pad(i + 1) + ' / ' + pad(N) + '</span><span>' + (LEAD[d.name] ? esc(LEAD[d.name]) + ' · ' : '') + esc(d.year) + '</span></div>';
      var link = d.repo ? '<a class="ss-link" href="' + esc(d.repo) + '" target="_blank" rel="noopener">' + 'View on GitHub <span aria-hidden="true">↗</span></a>' : '';""")
rep("""        ? '<div class="ss-text ss-text--type">' + head + '<div><h3 class="ss-name ss-name--big">' + esc(d.name) + '</h3><div class="ss-kw">' + esc(d.kw) + '</div></div><p class="ss-desc">' + esc(d.desc) + '</p></div>'
        : '<div class="ss-text">' + head + '<div><h3 class="ss-name">' + esc(d.name) + '</h3></div><p class="ss-desc">' + esc(d.desc) + '</p></div>' +""",
    """        ? '<div class="ss-text ss-text--type">' + head + '<div><h3 class="ss-name ss-name--big">' + esc(d.name) + '</h3><div class="ss-kw">' + esc(d.kw) + '</div></div><div class="ss-foot"><p class="ss-desc">' + esc(d.desc) + '</p>' + link + '</div></div>' +
          '<div class="ss-side">' + d.facts + '</div>'
        : '<div class="ss-text">' + head + '<div><h3 class="ss-name">' + esc(d.name) + '</h3></div><div class="ss-foot"><p class="ss-desc">' + esc(d.desc) + '</p>' + link + '</div></div>' +""")

# card CSS: type cards become two columns (name + story | fact sheet), links
rep("  .scroll-stack-card.is-type { grid-template-columns: 1fr; }",
    """  .scroll-stack-card.is-type { grid-template-columns: 55fr 45fr; }
  .ss-foot { display: flex; flex-direction: column; gap: 18px; }
  .ss-link { align-self: flex-start; font: 500 11px/1.4 Inter, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #1a1a1a;
    text-decoration: underline; text-decoration-color: rgba(26,26,26,.35); text-underline-offset: 4px; }
  .ss-link:hover { text-decoration-color: #1a1a1a; }
  .ss-side { display: flex; flex-direction: column; justify-content: center; padding: clamp(24px, 2.8vw, 44px) clamp(24px, 3.4vw, 56px) clamp(24px, 2.8vw, 44px) 0; }
  .ss-facts { margin: 0; border-top: 1px solid rgba(26,26,26,.16); }
  .ss-facts > div { padding: 18px 0 20px; border-bottom: 1px solid rgba(26,26,26,.16); }
  .ss-facts dt { font: 500 10.5px/1.4 Inter, sans-serif; letter-spacing: .2em; text-transform: uppercase; color: #6b5f4d; margin-bottom: 8px; }
  .ss-facts dd { margin: 0; font-family: 'Playfair Display', serif; font-size: clamp(17px, 1.45vw, 23px); line-height: 1.35; color: #1a1a1a; }
  #projects .group .ss-facts { margin: 0 0 16px; }""")
rep("  .ss-text--type .ss-name--big { font-size: clamp(56px, 8.4vw, 150px); line-height: .98; letter-spacing: -.035em; }",
    "  .ss-text--type .ss-name--big { font-size: clamp(48px, 5.6vw, 104px); line-height: .98; letter-spacing: -.035em; overflow-wrap: normal; }")
rep("    .scroll-stack-card.is-type { grid-template-rows: 1fr; }",
    """    .scroll-stack-card.is-type { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
    .scroll-stack-card.is-type .ss-text { grid-row: 1; padding-bottom: 6px; gap: 14px; }
    .scroll-stack-card.is-type .ss-side { grid-row: 2; justify-content: flex-start; padding: 0 20px 20px; }
    .ss-facts > div { padding: 10px 0 11px; }
    .ss-facts dt { margin-bottom: 4px; font-size: 9.5px; }
    .ss-facts dd { font-size: 15px; line-height: 1.3; }
    .ss-foot { gap: 12px; }""")
rep("    .ss-text--type .ss-name--big { font-size: 10.5vw; overflow-wrap: normal; white-space: nowrap; }",
    "    .ss-text--type .ss-name--big { font-size: 10.5vw; overflow-wrap: normal; white-space: nowrap; }")

# ── opening perf (REPORT.md §41): warm both star canvases at build time so the first star at 0.45 s costs no layer promotion ──
rep("    var nextI = 0, active = [], fdirty = false; ctx.setTransform(1, 0, 0, 1, 0, 0);\n",
    "    var nextI = 0, active = [], fdirty = false; ctx.setTransform(1, 0, 0, 1, 0, 0);\n"
    "    ctx.fillStyle = 'rgba(255,255,255,0.004)'; ctx.fillRect(0, 0, 1, 1);     // 预热：静止层冷启动就提升合成层、首次栅格\n"
    "    fctx.fillStyle = 'rgba(255,255,255,0.004)'; fctx.fillRect(0, 0, 1, 1);   // 预热：淡入层同上\n")

# ── console: GSAP warned "target NodeList not found" when no .m1-mask exists yet; same behaviour, no warning ──
rep("    gsap.set(h1.querySelectorAll('.m1-mask'), { clearProps: 'transform' });\n",
    "    var m1m = h1.querySelectorAll('.m1-mask'); if (m1m.length) gsap.set(m1m, { clearProps: 'transform' });\n")

# ── job title (gavin 12-10): AI Engineer at Senatra ──
rep('<p class="v4-lead">I lead agent engineering at Senatra.</p>', '<p class="v4-lead">I\'m an AI Engineer at Senatra.</p>')
rep('Voice &amp; AI Lead Engineer, setting the technical direction for our agents.',
    'AI Engineer, working on agentic systems and full-stack development.')

# ── gavin 12-10 round 2 ──
# 1) Path: two or three lines per entry, facts from content/linkedin.md only
rep('AI Engineer, working on agentic systems and full-stack development.',
    'AI Engineer building agentic systems for aged care. I work across the agent runtime, memory and retrieval, '
    'real-time voice and the backend underneath, and I care most about persistence, observability and recovering cleanly when something fails.')
rep('Built a Twilio + OpenAI Realtime phone agent that answers customer calls, and LangGraph agents in the CRM that cut about 70% of manual quoting.',
    'Started as a full-stack engineer, then moved to applied AI. I built a Twilio + OpenAI Realtime phone agent that answers customer calls, '
    'with its streaming modules in Node.js, and LangGraph agents in the CRM that cut about 70% of the manual work in writing quotes.')
rep('Intern, building Django services and ETL pipelines.',
    'Software engineering intern, December 2024 to March 2025. I worked on the backend: services in Django, '
    'and the ETL pipelines that move data between systems.')
rep('Intern on embedded systems.',
    'Intern from December 2023 to February 2024, on the embedded side: software that runs on the device itself, close to the hardware.')
rep('BSc and Master of Engineering in Software Engineering; our capstone Kineo won a Merit Award at the 2025 Endeavour Exhibition.',
    'BSc and Master of Engineering in Software Engineering. Our capstone, Kineo, a learning pathway designer, won a Merit Award '
    'at the 2025 Endeavour Exhibition; I was Scrum Master and worked across the full stack.')

# 2) Human Harness card: one plain line saying this site came from it
rep("    var LEAD = { 'Human Harness': 'Main project' };",
    "    var LEAD = { 'Human Harness': 'Main project' };\n"
    "    var NOTE = { 'Human Harness': 'The AI that lives in my Human Harness built this site. I gave the notes.' };")
rep("""'<div class="ss-text">' + head + '<div><h3 class="ss-name">' + esc(d.name) + '</h3></div><div class="ss-foot"><p class="ss-desc">' + esc(d.desc) + '</p>' + link + '</div></div>' +""",
    """'<div class="ss-text">' + head + '<div><h3 class="ss-name">' + esc(d.name) + '</h3></div><div class="ss-foot"><p class="ss-desc">' + esc(d.desc) + '</p>' + (NOTE[d.name] ? '<p class="ss-note">' + esc(NOTE[d.name]) + '</p>' : '') + link + '</div></div>' +""")
rep("  .ss-link:hover { text-decoration-color: #1a1a1a; }",
    "  .ss-link:hover { text-decoration-color: #1a1a1a; }\n"
    "  .ss-note { margin: 0; max-width: 34ch; font-family: 'Playfair Display', serif; font-style: italic; font-size: 15px; line-height: 1.45; color: #6b5f4d; }")

# 3) About: drop the mirror self-portrait; text takes the row
i = s.index('<div class="lg:col-span-5 order-2 lg:order-1" vid="33">')
j = s.index('<div class="lg:col-span-7 order-1 lg:order-2', i)
s = s[:i] + s[j:]
rep('<div class="lg:col-span-7 order-1 lg:order-2 space-y-8 text-lg leading-relaxed text-gray-700" vid="37">',
    '<div class="space-y-8 text-lg leading-relaxed text-gray-700" vid="37" style="grid-column:1/-1;max-width:46rem">')

# About: the HH paragraph gets one more sentence (gavin 12-10)
rep('a long-running AI agent that lives on a Mac, with its own memory, senses and helper agents.',
    'a long-running AI agent that lives on a Mac, with its own memory, senses and helper agents. That agent built this website.')

open(out, 'w', encoding='utf-8').write(s)
print('ok', len(s))
