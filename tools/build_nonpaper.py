#!/usr/bin/env python3
"""Build nonpaper.html from nonpaper/nonpaper.md.

Usage:  python3 tools/build_nonpaper.py
Needs:  pip install markdown

The markdown file is the source of truth. Edit it, then run this script.
Hypothesis numbers (H1-H19) link to their pages in the atlas; research
problems (R1-R25) link to the atlas's research problems page.
"""
import re, html, datetime, pathlib
import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "nonpaper" / "nonpaper.md"
OUT = ROOT / "nonpaper.html"

VERSION = "0.4"
DATE = "7 December 2026"

md_text = SRC.read_text(encoding="utf-8")
conv = markdown.Markdown(extensions=["tables", "toc", "sane_lists"],
                         extension_configs={"toc": {"permalink": False, "toc_depth": "2-3"}})
body = conv.convert(md_text)
toc_tokens = conv.toc_tokens

# Link hypothesis and research-problem numbers to the atlas, outside headings and existing links.
def link_refs(fragment):
    out, pos = [], 0
    for m in re.finditer(r"(<a\b.*?</a>|<h[1-3][^>]*>.*?</h[1-3]>|<[^>]+>)", fragment, flags=re.S):
        text = fragment[pos:m.start()]
        text = re.sub(r"\b(H(2[0-2]|1[0-9]|[1-9]))\b", r'<a class="ref" href="index.html#h-\1">\1</a>', text)
        text = re.sub(r"\b(R(2[0-8]|1[0-9]|[1-9]))\b", r'<a class="ref" href="index.html#problems">\1</a>', text)
        out.append(text); out.append(m.group(0)); pos = m.end()
    out.append(fragment[pos:])
    return "".join(out)
body = link_refs(body)

# Wrap tables so they scroll on small screens.
body = body.replace("<table>", '<div class="tw"><table>').replace("</table>", "</table></div>")

def toc_html(tokens, depth=0):
    if not tokens:
        return ""
    items = []
    for t in tokens:
        kids = toc_html(t.get("children", []), depth + 1) if depth == 0 else ""
        items.append(f'<li><a href="#{t["id"]}">{t["name"]}</a>{kids}</li>')
    return f'<ol class="toc d{depth}">' + "".join(items) + "</ol>"

toc = toc_html(toc_tokens)

page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>South Asia's Three Trajectories: A Non-Paper · Siyāsat and Samāj</title>
<meta name="description" content="A non-paper, in progress: India, Pakistan and Bangladesh from one colonial inheritance to three trajectories, with institutions compared, the Great Game then and now, futures beyond breakup, twenty-two competing hypotheses, scenarios and a research agenda.">
<meta name="author" content="Asim D. Bakhshi">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=GFS+Didot&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%237A2E22'/%3E%3Ctext x='16' y='23' font-family='Georgia,serif' font-size='19' text-anchor='middle' fill='%23F7F6F3'%3ES%3C/text%3E%3C/svg%3E">
<script>try{{const t=localStorage.getItem("siyasatTheme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}}catch(_){{}}</script>
<style>
:root{{--bg:#EDEBE6;--surface:#F7F6F3;--fg:#22211F;--muted:#64605A;--rule:#D3CEC5;--accent:#7A2E22;--ochre:#97661A;
  --display:"GFS Didot","Didot","Bodoni 72",Georgia,serif;--body:"Literata",Georgia,"Times New Roman",serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;color-scheme:light}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--bg:#161413;--surface:#1F1C1B;--fg:#E2E0DB;--muted:#9C978F;--rule:#363230;--accent:#E59A86;--ochre:#D9A85A;color-scheme:dark}}}}
:root[data-theme="dark"]{{--bg:#161413;--surface:#1F1C1B;--fg:#E2E0DB;--muted:#9C978F;--rule:#363230;--accent:#E59A86;--ochre:#D9A85A;color-scheme:dark}}
*{{box-sizing:border-box}}
html{{scroll-padding-top:24px}}
body{{margin:0;background:var(--bg);color:var(--fg);font:17px/1.65 var(--body);padding:0 max(16px,env(safe-area-inset-left))}}
a{{color:inherit;text-decoration:underline;text-decoration-color:var(--rule);text-underline-offset:3px}}
a:hover{{color:var(--accent);text-decoration-color:var(--accent)}}
a.ref{{font:500 .8em var(--mono);text-decoration-style:dotted}}
.shell{{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:270px minmax(0,1fr);gap:0 56px}}
nav.side{{position:sticky;top:0;height:100dvh;overflow-y:auto;padding:28px 16px 40px 0;border-right:1px solid var(--rule);font-size:14px;line-height:1.4}}
nav.side .brand{{font:400 22px/1.15 var(--display);text-decoration:none;display:block;margin-bottom:6px}}
nav.side .lab{{font:500 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin:18px 0 8px}}
nav.side .links a{{display:block;padding:3px 0}}
ol.toc{{list-style:none;margin:0;padding:0}}
ol.toc.d0>li{{margin:6px 0}}
ol.toc.d0>li>a{{text-decoration:none}}
ol.toc.d1{{margin:3px 0 6px 10px;padding-left:10px;border-left:1px solid var(--rule)}}
ol.toc.d1 a{{color:var(--muted);text-decoration:none;font-size:13px}}
ol.toc a.on{{color:var(--accent)}}
main{{padding:28px 0 80px;max-width:760px;min-width:0}}
.top{{display:flex;justify-content:flex-end;gap:8px}}
.btn{{font:500 12px var(--mono);padding:5px 10px;border:1px solid var(--rule);border-radius:999px;background:var(--surface);color:var(--fg);cursor:pointer;text-decoration:none}}
.btn:hover{{border-color:var(--accent);color:var(--accent)}}
header.np{{margin:18px 0 34px;padding-bottom:26px;border-bottom:1px solid var(--rule)}}
.stamp{{display:inline-block;font:500 11.5px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--accent);border:1.5px solid var(--accent);padding:4px 10px;border-radius:3px;transform:rotate(-1.5deg)}}
header.np h1{{font:400 clamp(34px,5.5vw,52px)/1.08 var(--display);margin:18px 0 10px;text-wrap:balance}}
header.np .sub{{font:italic 19px/1.4 var(--body);color:var(--muted);margin:0 0 14px}}
.meta{{font:13px/1.6 var(--mono);color:var(--muted)}}
.note{{background:var(--surface);border:1px solid var(--rule);border-left:3px solid var(--ochre);border-radius:4px;padding:14px 18px;margin:22px 0;font-size:15.5px}}
.note p{{margin:6px 0}}
h2{{font:400 32px/1.15 var(--display);margin:64px 0 14px;padding-top:20px;border-top:1px solid var(--rule);text-wrap:balance}}
header.np + h2{{border-top:0;padding-top:0;margin-top:8px}}
h3{{font:400 23px/1.2 var(--display);margin:34px 0 8px}}
p{{margin:0 0 14px}}
ul,ol{{padding-left:22px}} li{{margin:4px 0}}
.tw{{overflow-x:auto;margin:16px 0 22px}}
table{{border-collapse:collapse;width:100%;font-size:14.5px;line-height:1.45}}
th,td{{text-align:left;vertical-align:top;padding:8px 10px 8px 0;border-bottom:1px solid var(--rule)}}
th{{font:500 10.5px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);border-bottom:1.5px solid var(--fg)}}
footer{{margin-top:70px;padding-top:18px;border-top:1px solid var(--rule);font-size:14px;color:var(--muted)}}
@media (max-width:900px){{.shell{{grid-template-columns:minmax(0,1fr)}} nav.side{{position:static;height:auto;border-right:0;border-bottom:1px solid var(--rule);padding-right:0}} ol.toc.d1{{display:none}}}}
@media print{{
  body{{background:#fff;color:#000;font-size:11pt}} nav.side,.top{{display:none}} .shell{{display:block}} main{{max-width:none;padding:0}}
  h2{{break-before:page;border-top:0;margin-top:0}} h2:first-of-type{{break-before:auto}} a{{text-decoration:none}} a.ref{{font-family:inherit}}
  .tw{{overflow:visible}} tr{{break-inside:avoid}} .stamp{{transform:none}}
}}
</style>
</head>
<body>
<div class="shell">
<nav class="side" aria-label="Contents">
  <a class="brand" href="#top">South Asia's Three Trajectories</a>
  <div class="meta">Non-paper · v{VERSION}</div>
  <div class="lab">Companions</div>
  <div class="links"><a href="index.html">The atlas: Siyāsat and Samāj</a><a href="index.html#hypotheses">The twenty-two hypotheses</a><a href="index.html#big">The Big Picture</a></div>
  <div class="lab">Contents</div>
  {toc}
</nav>
<main id="top">
  <div class="top"><button class="btn" onclick="window.print()">Print or save as PDF</button><button class="btn" id="theme" type="button">Dark</button></div>
  <header class="np">
    <span class="stamp">Non-paper · work in progress</span>
    <h1>South Asia's Three Trajectories</h1>
    <p class="sub">One colonial inheritance, three states, twenty-two hypotheses about where they are going</p>
    <div class="meta">Asim D. Bakhshi · Version {VERSION} · {DATE} · Companion to the atlas <a href="index.html">Siyāsat and Samāj: Politics and Society in the Subcontinent</a></div>
    <div class="note">
      <p><b>What a non-paper is.</b> In diplomatic usage, a non-paper is an informal text circulated to explore ideas without committing its author or anyone else to them. This one is offered in that spirit. Its verdicts are provisional judgements made in December 2026, its sources are partly cited from memory and marked for checking, and it will change as the signposts it names move.</p>
      <p><b>How to respond.</b> Disagreements, corrections and missing sources are welcome as issues on the <a href="https://github.com/aasem/subcont-pol-atlas/issues">project's GitHub page</a>. Hypothesis numbers such as H17 link to the atlas, where each hypothesis has its own page with the entries that bear on it.</p>
    </div>
  </header>
  {body}
  <footer>
    <p>© 2026 Asim D. Bakhshi. Text licensed under <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0</a>. Drafted with Claude, Anthropic's AI model. Built from <code>nonpaper/nonpaper.md</code> on {datetime.date.today().isoformat()}.</p>
  </footer>
</main>
</div>
<script>
const MOON="Dark",SUN="Light",sys=matchMedia("(prefers-color-scheme: dark)");
const isDark=()=>{{const t=document.documentElement.getAttribute("data-theme");return t?t==="dark":sys.matches}};
const tb=document.getElementById("theme");const draw=()=>tb.textContent=isDark()?SUN:MOON;draw();
tb.onclick=()=>{{const t=isDark()?"light":"dark";document.documentElement.setAttribute("data-theme",t);try{{localStorage.setItem("siyasatTheme",t)}}catch(_){{}};draw()}};
const links=[...document.querySelectorAll("ol.toc a")],heads=links.map(a=>document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
const spy=()=>{{let cur=null;for(const h of heads){{if(h.getBoundingClientRect().top<120)cur=h}}links.forEach(a=>a.classList.toggle("on",cur&&a.getAttribute("href")==="#"+cur.id))}};
addEventListener("scroll",spy,{{passive:true}});spy();
</script>
</body>
</html>
"""
OUT.write_text(page, encoding="utf-8")
print(f"Wrote {OUT} ({len(page):,} bytes)")
