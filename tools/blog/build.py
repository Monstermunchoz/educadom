#!/usr/bin/env python3
"""Génère le blog statique (blog/*.html), blog/blog.css, sitemap.xml et robots.txt.
Usage : python3 build.py <dossier_du_site>"""
import json, sys, os, html, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from articles import ARTICLES

SITE_URL = "https://educadom.vercel.app"   # À remplacer par le vrai nom de domaine
NOM = "Sophie Houriez"
METIER = "Éducatrice spécialisée libérale"
SECTEUR = "Bagnols-sur-Cèze, Pont-Saint-Esprit, Orange, Nord Vaucluse et Gard rhodanien"
MOIS = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"]

out = sys.argv[1]
os.makedirs(os.path.join(out, "blog"), exist_ok=True)
e = html.escape

def fdate(d):
    y, m, j = map(int, d.split("-"))
    return f"{j} {MOIS[m-1]} {y}"

def words(a):
    return len(re.sub("<[^>]+>", " ", a["corps"] + a["enbref"]).split())

CSS = r""":root{color-scheme:light;--bg:#fff;--ink:#16224a;--mute:#56607f;--sun:#2f4be0;--sunink:#fff;--coral:#b83e24;--tint:#f3f6ff;--line:#e3e8f4;--card:#fff;--brand:#2f4be0;--brand-d:#2338b8;--brand-l:#e9edff;--peach:#ff8a65;--peach-l:#ffe8df;--mint:#d4f2e5;--mint-d:#17704d;--lilac:#ebe6ff;--lilac-d:#5b47c9}
:root[data-theme]{color-scheme:light}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.7 Inter,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:Outfit,system-ui,sans-serif;font-weight:400;line-height:1.12;margin:0 0 .5em}
h1{font-size:clamp(32px,5vw,48px)}h2{font-size:clamp(24px,3vw,30px);margin-top:1.6em}
a{color:inherit}p{margin:0 0 1em}
.wrap{max-width:1240px;margin:0 auto;padding:0 20px}

.btn{font:600 16px Inter,system-ui,sans-serif;border-radius:999px;padding:12px 22px;min-height:44px;background:var(--ink);color:var(--bg);text-decoration:none;display:inline-flex;align-items:center}
.head{background:var(--sun);color:var(--sunink);padding:40px 0 48px}
.head p{font-size:19px;max-width:40em}
.crumbs{font-size:14px;margin-bottom:18px;opacity:.85}.crumbs a{text-decoration:none}.crumbs a:hover{text-decoration:underline}
.meta{font-size:15px;opacity:.85}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:22px;padding:48px 0 70px}
.card{display:flex;flex-direction:column;gap:8px;padding:24px;border:1.5px solid var(--line);border-radius:18px;text-decoration:none;background:var(--card);transition:transform .2s,border-color .2s}
.card:hover{transform:translateY(-3px);border-color:var(--ink)}
.card h2{font-size:22px;margin:0}.card p{color:var(--mute);font-size:15.5px;margin:0}
.cat{font-size:13px;font-weight:600;color:var(--coral)}
.card .more{margin-top:auto;font-weight:600;font-size:15px}
.filters{display:flex;gap:8px;flex-wrap:wrap;padding-top:28px}
.filters button{font:500 15px Inter,system-ui,sans-serif;border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 16px;min-height:40px;cursor:pointer}
.filters button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
article{max-width:740px;margin:0 auto;padding:44px 20px 20px}
.bref{background:var(--tint);border-radius:18px;padding:22px 24px;margin:0 0 28px;font-size:18px}
.bref b{display:block;font-family:Outfit,system-ui,sans-serif;font-weight:400;font-size:20px;margin-bottom:6px}
article ul,article ol{padding-left:1.2em}article li{margin-bottom:6px}
.tarifs{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin:18px 0 22px}
.tarifs div{background:var(--ink);color:var(--bg);border-radius:16px;padding:18px 20px;font-size:15px}
.tarifs div+div{background:var(--card);color:var(--ink);border:1.5px solid var(--line)}
.tarifs b{display:block;font-family:Outfit,system-ui,sans-serif;font-weight:400;font-size:34px;line-height:1.1}
.local{border-left:4px solid var(--coral);padding:4px 0 4px 18px;margin:30px 0;color:var(--mute);font-size:16px}
.faq details{border-top:1px solid var(--line);padding:14px 0}.faq summary{font-weight:600;cursor:pointer}
.faq details p{margin:8px 0 0;color:var(--mute)}
.cta{background:var(--ink);color:var(--bg);border-radius:22px;padding:30px;margin:40px 0 10px;display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.cta h2{margin:0;font-size:26px}.cta p{margin:6px 0 0;opacity:.85;font-size:16px}
.cta .btn{background:var(--sun);color:var(--sunink)}
.related{max-width:740px;margin:0 auto;padding:10px 20px 60px}
.related h2{font-size:24px}.related ul{list-style:none;padding:0;margin:0}.related li{border-top:1px solid var(--line)}.related a{display:block;padding:14px 0;text-decoration:none;font-weight:600}.related a:hover{color:var(--coral)}
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin:0 0 10px}
.plan{border:1.5px solid var(--line);border-radius:22px;padding:28px;background:var(--card)}
.plan.main{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.plan span{font-weight:600}.plan b{display:block;font-family:Outfit,system-ui,sans-serif;font-weight:400;font-size:60px;line-height:1;margin-top:12px}
.plan small{font-size:15px;opacity:.8}.plan ul{margin:18px 0 0;padding-left:1.1em;font-size:16px}
.aides{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;margin-bottom:20px}
.aides div{background:var(--tint);border-radius:16px;padding:18px;font-size:15.5px}.aides b{display:block;margin-bottom:4px}
.upd{font-size:14px;color:var(--mute);margin-top:24px}
footer{background:var(--ink);color:var(--bg);padding:44px 0 28px;font-size:15px}
footer .wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:24px}
footer .by{grid-column:1/-1;border-top:1px solid color-mix(in srgb,var(--bg) 25%,transparent);padding-top:18px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;opacity:.85}
:focus-visible{outline:3px solid var(--coral);outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
h1,h2,h3{font-weight:600;letter-spacing:-.005em}
body{-webkit-font-smoothing:antialiased}
.head{text-align:center}.head .wrap>p,.head p{margin-left:auto;margin-right:auto}
.filters{justify-content:center}
article h1,article>h2{text-align:left}
.cta{text-align:center;justify-content:center;flex-direction:column}
footer{text-align:center}footer .wrap{display:flex;flex-wrap:wrap;justify-content:center;gap:28px 80px}footer .by{flex-basis:100%;justify-content:center;gap:8px 30px}
.plans{text-align:center}.tpage>h2,.tpage .faq h2{text-align:center}.plan ul{text-align:left;display:inline-block}
footer{background:var(--tint);color:var(--ink)}footer .by{border-top-color:var(--line)!important}
.cta{background:#fdf3cf;color:var(--ink)}.cta .btn{background:var(--ink);color:#fff}
.plan.main{background:var(--sun);color:var(--sunink);border-color:var(--sun)}.tarifs div{background:var(--sun);color:var(--sunink)}
/* refonte 2026 : cobalt, pastels, Outfit */
h1,h2,h3{font-weight:600;letter-spacing:-.025em}
.btn{background:var(--brand);color:#fff;transition:background .2s,transform .2s}.btn:hover{background:var(--brand-d);transform:translateY(-2px)}
.head{background:linear-gradient(180deg,var(--tint),#fff);color:var(--ink);padding:56px 0 52px}
.head p{color:var(--mute)}
.card{border:1px solid var(--line);border-radius:22px;text-align:center;align-items:center;padding:28px 24px;box-shadow:0 1px 2px rgba(22,34,74,.04);transition:transform .3s,box-shadow .3s,border-color .3s}
.card:hover{transform:translateY(-4px);border-color:var(--brand-l);box-shadow:0 24px 40px -24px rgba(47,75,224,.35)}
.cat{display:inline-block;background:var(--brand-l);color:var(--brand);border-radius:999px;padding:4px 12px;font-size:12.5px}
.grid .card:nth-child(3n+2) .cat{background:var(--mint);color:var(--mint-d)}.grid .card:nth-child(3n) .cat{background:var(--peach-l);color:var(--coral)}
.card .more{color:var(--brand)}
.filters button{border:1px solid var(--line);transition:background .2s,color .2s}.filters button:hover{border-color:var(--brand);color:var(--brand)}
.filters button[aria-pressed=true]{background:var(--brand);border-color:var(--brand);color:#fff}
.bref{background:var(--brand-l);border-left:0}
.bref b{color:var(--brand);font-weight:600}
.local{border-left-color:var(--peach)}
.cta{background:var(--brand);color:#fff;border-radius:26px}.cta p{opacity:.9}.cta .btn{background:#fff;color:var(--brand)}.cta .btn:hover{background:var(--brand-l)}
.related a:hover{color:var(--brand)}
.plan{border:1px solid var(--line);border-radius:26px}.plan b{font-weight:600;letter-spacing:-.03em}
.plan.main{background:var(--brand);color:#fff;border-color:var(--brand)}
.tarifs div{background:var(--brand);color:#fff;border-radius:18px}.tarifs b{font-weight:600}
.aides div{background:var(--tint);border:1px solid var(--line)}
.aides div:nth-child(3n+1){background:var(--mint);border-color:transparent}.aides div:nth-child(3n+2){background:var(--lilac);border-color:transparent}.aides div:nth-child(3n){background:var(--peach-l);border-color:transparent}
.faq details{border-top:1px solid var(--line)}.faq summary{list-style:none;display:flex;justify-content:space-between;gap:16px}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";color:var(--brand);font-size:22px;line-height:1;transition:transform .3s}.faq details[open] summary::after{transform:rotate(45deg)}
footer{background:var(--tint);color:var(--ink)}footer a{text-decoration:none}footer a:hover{color:var(--brand)}
:focus-visible{outline:3px solid var(--brand)}
/* ---------- En-tête ---------- */
.top{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.82);backdrop-filter:saturate(1.6) blur(14px);-webkit-backdrop-filter:saturate(1.6) blur(14px);transition:box-shadow .3s}
.top.scrolled{box-shadow:0 1px 0 var(--line),0 10px 30px -20px rgba(22,34,74,.35)}
.top .wrap{display:flex;align-items:center;gap:22px;min-height:74px}
.logo{display:flex;align-items:center;gap:12px;text-decoration:none;margin-right:auto;line-height:1.15}
.logo b{display:block;font:600 20px Outfit,sans-serif;letter-spacing:-.02em}
.logo small{display:block;font-size:13px;color:var(--mute)}
.top nav{display:flex;gap:4px;font-weight:500;font-size:15px}
.top nav a{text-decoration:none;padding:9px 13px;border-radius:999px;transition:background .2s,color .2s}
.top nav a:hover{background:var(--sky);color:var(--brand)}
.top .acc .btn{min-height:42px;padding:9px 18px;font-size:15px}
.top nav .mob{display:none}
.burger{display:none;background:var(--sky);color:var(--ink);width:46px;height:46px;padding:0;border-radius:14px;flex-direction:column;gap:5px}
.burger:hover{background:var(--brand-l)!important}
.burger i{display:block;width:20px;height:2px;background:currentColor;border-radius:2px;transition:transform .35s var(--ease),opacity .2s}
.top.open .burger i:nth-child(1){transform:translateY(7px) rotate(45deg)}.top.open .burger i:nth-child(2){opacity:0}.top.open .burger i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
@media(max-width:940px){
 .burger{display:flex}.top .acc{display:none}
 .top .wrap{position:relative}
 .top nav{position:absolute;left:0;right:0;top:100%;height:calc(100vh - 100%);height:calc(100dvh - 100%);flex-direction:column;justify-content:flex-start;gap:4px;background:#fff;padding:22px 20px calc(28px + env(safe-area-inset-bottom));border-top:1px solid var(--line);overflow-y:auto;opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
 .top.open{background:#fff;backdrop-filter:none;-webkit-backdrop-filter:none}
 .top.open nav{opacity:1;visibility:visible}
 .top nav a{padding:16px 6px;font:600 26px Outfit,sans-serif;letter-spacing:-.02em;border-radius:0;border-bottom:1px solid var(--line);opacity:0;transform:translateY(10px);transition:opacity .4s,transform .5s var(--ease),color .2s}
 .top nav a:hover{background:transparent;color:var(--brand)}
 .top.open nav a{opacity:1;transform:none}
 .top.open nav a:nth-child(2){transition-delay:.04s}.top.open nav a:nth-child(3){transition-delay:.08s}.top.open nav a:nth-child(4){transition-delay:.12s}.top.open nav a:nth-child(5){transition-delay:.16s}.top.open nav a:nth-child(6){transition-delay:.2s}.top.open nav a:nth-child(7){transition-delay:.24s}
 body.menu{overflow:hidden}
 .top nav .mob{display:block;background:var(--brand);color:#fff;text-align:center;margin-top:auto;border:0;border-radius:16px;font:600 18px Inter,sans-serif;padding:18px}
 .top nav .mob:hover{background:var(--brand-d);color:#fff}
}
@media(max-width:380px){.logo b{font-size:18px}.logo small{font-size:12px}}


:root{--ease:cubic-bezier(.22,.8,.24,1);--sky:#f3f6ff}
.top .btn.alt{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line);border-radius:999px}
.top .btn.alt:hover{background:#fff;box-shadow:inset 0 0 0 1.5px var(--ink);transform:none}
.burger{border:0;cursor:pointer;align-items:center;justify-content:center}
.top nav a[aria-current]{color:var(--brand)}
.top .wrap{max-width:1200px;padding:0 clamp(18px,4vw,32px)}
.logo .ava{flex:none;width:46px;height:46px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--brand-l)}
.logo{display:flex;align-items:center;gap:12px}
@media(max-width:380px){.logo .ava{width:40px;height:40px}.logo{gap:10px}}
.top nav a{font-size:15px;font-weight:500}
@media(max-width:940px){.top nav a{font:600 26px Outfit,sans-serif}.top nav .mob{font:600 18px Inter,sans-serif}}
@media(min-width:941px){.top nav a[aria-current]{background:var(--brand-l)}}
"""

FONTS = '''<link rel="preload" href="{pre}fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{pre}fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232f4be0'/%3E%3Ctext x='32' y='44' font-family='Georgia,serif' font-size='34' text-anchor='middle' fill='white'%3ESH%3C/text%3E%3C/svg%3E">
<style>@font-face{{font-family:Outfit;src:url({pre}fonts/outfit.woff2) format("woff2");font-weight:500 700;font-display:swap}}@font-face{{font-family:Inter;src:url({pre}fonts/inter.woff2) format("woff2");font-weight:100 900;font-display:swap}}</style>'''

import hashlib
CSSV=hashlib.md5(CSS.encode()).hexdigest()[:8]

def header(cur, pre="../", here=""):
    cu=lambda x:' aria-current="page"' if x else ''
    return f'''<header class="top"><div class="wrap">
<a class="logo" href="{pre}index.html#accueil"><img class="ava" src="{pre}img/sophie-avatar.webp" width="46" height="46" alt=""><span><b>{NOM}</b><small>{METIER}</small></span></a>
<nav aria-label="Navigation principale" id="mnav"><a href="{pre}index.html#accompagnements">Accompagnements</a><a href="{pre}index.html#qui">Qui suis-je</a><a href="{pre}tarifs.html"{cu(here=="tarifs")}>Tarifs</a><a href="{pre}blog/index.html"{cu(cur)}>Blog</a><a href="{pre}index.html#faq">Questions</a><a href="{pre}index.html#contact">Contact</a><a class="mob" href="{pre}index.html#client">Espace client</a></nav>
<div class="acc"><a class="btn alt" href="{pre}index.html#client">Espace client</a></div>
<button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Ouvrir le menu"><i></i><i></i><i></i></button>
</div></header>'''

def footer(pre='../'): return f'''<footer><div class="wrap">
<div><b>{NOM}</b><br>{METIER}, diplômée d'État<br>{SECTEUR}</div>
<div><b>Le site</b><br><a href="{pre}index.html#accueil">Accueil</a><br><a href="{pre}tarifs.html">Tarifs</a><br><a href="{pre}blog/index.html">Blog</a><br><a href="{pre}index.html#contact">Faire une demande</a></div>
<div><b>Accès</b><br><a href="{pre}index.html#client">Espace client</a><br><a href="{pre}index.html#mentions">Mentions légales</a><br><a href="{pre}index.html#pro">Tableau de bord de Sophie (provisoire)</a></div>
<div class="by"><span>© 2026 {NOM}</span><span>Créé par <b>404 Agency</b></span></div>
</div></footer>'''

def page(title, desc, path, body, ld, cur=False, search="", pre="../", here=""):
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="claude:search" content="{e(search or desc)}">
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{SITE_URL}/{path}">
<meta property="og:type" content="{'article' if path.count('/')>0 and not path.endswith('blog/') else 'website'}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{SITE_URL}/{path}">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Sophie Houriez, éducatrice spécialisée">
<meta property="og:image" content="{SITE_URL}/img/sophie-760.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="geo.region" content="FR-30"><meta name="geo.placename" content="Bagnols-sur-Cèze">
{FONTS.format(pre=pre)}
<link rel="stylesheet" href="{pre}blog/blog.css?v={CSSV}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
{header(cur, pre, here)}
{body}
{footer(pre)}
<script>{{const t=document.querySelector('.top'),b=t.querySelector('.burger');const set=o=>{{t.classList.toggle('open',o);document.body.classList.toggle('menu',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')}};b.addEventListener('click',()=>set(!t.classList.contains('open')));t.querySelectorAll('#mnav a').forEach(a=>a.addEventListener('click',()=>set(false)));const f=()=>t.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',f,{{passive:true}});f()}}</script>
</body>
</html>'''

AUTHOR = {"@type": "Person", "name": NOM, "jobTitle": "Éducatrice spécialisée diplômée d'État", "url": SITE_URL + "/"}

LOCAL = f'<p class="local">{NOM} est éducatrice spécialisée libérale à Bagnols-sur-Cèze. Elle intervient à domicile à Bagnols-sur-Cèze, Pont-Saint-Esprit, Orange, dans le Nord Vaucluse et le Gard rhodanien. <a href="../index.html#contact">Faire une demande</a>.</p>'

arts = sorted(ARTICLES, key=lambda a: a["date"], reverse=True)

for i, a in enumerate(arts):
    path = f"blog/{a['slug']}.html"
    faq = "".join(f"<details><summary>{e(q)}</summary><p>{e(r)}</p></details>" for q, r in a["faq"])
    rel = [x for x in arts if x is not a and x["cat"] == a["cat"]][:2]
    rel += [x for x in arts if x is not a and x not in rel][:3 - len(rel)]
    mins = max(3, round(words(a) / 200))
    body = f'''<section class="head"><div class="wrap" style="max-width:780px">
<nav class="crumbs" aria-label="Fil d'Ariane"><a href="../index.html#accueil">Accueil</a> › <a href="index.html">Blog</a> › {e(a["cat"])}</nav>
<h1>{e(a["titre"])}</h1>
<p class="meta">Par {NOM}, {METIER.lower()} · {fdate(a["date"])} · {mins} min de lecture</p>
</div></section>
<article>
<div class="bref"><b>En bref</b>{e(a["enbref"])}</div>
{a["corps"]}
{LOCAL}
<section class="faq"><h2>Questions fréquentes</h2>{faq}</section>
<div class="cta"><div><h2>Parlons de votre situation</h2><p>Premier échange gratuit. Réponse sous 48 heures.</p></div><a class="btn" href="../index.html#contact">Faire une demande</a></div>
<p class="upd">Article publié le {fdate(a["date"])}. Les montants et règles cités sont ceux en vigueur à cette date (sources : <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F14202" rel="noopener">service-public.gouv.fr</a>, <a href="https://www.impots.gouv.fr/particulier/emploi-domicile" rel="noopener">impots.gouv.fr</a>, <a href="https://www.monparcourshandicap.gouv.fr/" rel="noopener">monparcourshandicap.gouv.fr</a>).</p>
</article>
<nav class="related" aria-label="À lire aussi"><h2>À lire aussi</h2><ul>{"".join(f'<li><a href="{x["slug"]}.html">{e(x["titre"])}</a></li>' for x in rel)}</ul></nav>'''
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BlogPosting", "headline": a["titre"], "description": a["desc"], "datePublished": a["date"], "dateModified": a["date"],
         "inLanguage": "fr-FR", "image": SITE_URL + "/img/sophie-760.webp", "author": AUTHOR, "publisher": AUTHOR, "mainEntityOfPage": f"{SITE_URL}/{path}",
         "about": a["cat"], "abstract": a["enbref"], "wordCount": words(a)},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in a["faq"]]},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Accueil", "item": SITE_URL + "/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE_URL + "/blog/"},
            {"@type": "ListItem", "position": 3, "name": a["titre"], "item": f"{SITE_URL}/{path}"}]}]}
    open(os.path.join(out, path), "w").write(page(f'{a["titre"]} | {NOM}', a["desc"], path, body, ld,
        search=f'Article de blog : {a["titre"]}. Page de lecture avec un encadré « En bref », des intertitres, une FAQ et un appel à faire une demande, aux couleurs jaune soleil et bleu nuit.'))

cats = []
for a in arts:
    if a["cat"] not in cats: cats.append(a["cat"])
cards = "".join(f'''<a class="card" href="{a["slug"]}.html" data-cat="{e(a["cat"])}"><span class="cat">{e(a["cat"])}</span><h2>{e(a["titre"])}</h2><p>{e(a["desc"])}</p><span class="more">Lire l'article →</span></a>''' for a in arts)
body = f'''<section class="head"><div class="wrap">
<nav class="crumbs" aria-label="Fil d'Ariane"><a href="../index.html#accueil">Accueil</a> › Blog</nav>
<h1>Le blog : handicap, autonomie et démarches</h1>
<p>Des réponses claires aux questions que se posent les personnes en situation de handicap et leurs proches : aides, CESU, MDPH, autonomie à domicile. Par {NOM}, {METIER.lower()} dans le Gard rhodanien.</p>
</div></section>
<div class="wrap"><div class="filters" role="group" aria-label="Filtrer par thème"><button aria-pressed="true" data-f="">Tous</button>{"".join(f'<button aria-pressed="false" data-f="{e(c)}">{e(c)}</button>' for c in cats)}</div>
<div class="grid">{cards}</div></div>
<script>{{const b=[...document.querySelectorAll('.filters button')],c=[...document.querySelectorAll('.card')];b.forEach(x=>x.addEventListener('click',()=>{{b.forEach(y=>y.setAttribute('aria-pressed',y===x));c.forEach(k=>k.hidden=x.dataset.f&&k.dataset.cat!==x.dataset.f)}}))}}</script>'''
ld = {"@context": "https://schema.org", "@type": "Blog", "name": f"Blog de {NOM}", "inLanguage": "fr-FR", "image": SITE_URL + "/img/sophie-760.webp", "author": AUTHOR, "url": SITE_URL + "/blog/",
      "blogPost": [{"@type": "BlogPosting", "headline": a["titre"], "url": f'{SITE_URL}/blog/{a["slug"]}.html', "datePublished": a["date"]} for a in arts]}
open(os.path.join(out, "blog/index.html"), "w").write(page(f"Blog : handicap, autonomie et démarches | {NOM}",
    "Conseils d'une éducatrice spécialisée libérale du Gard rhodanien : aides PCH et AEEH, CESU, dossier MDPH, autonomie des adultes handicapés, répit des aidants.",
    "blog/", body, ld, cur=True, search="Page d'accueil du blog d'une éducatrice spécialisée : liste d'articles en cartes, filtrables par thème (tarifs et aides, démarches, accompagnement, familles)."))
open(os.path.join(out, "blog/blog.css"), "w").write(CSS)

urls = [("", "2026-12-15"), ("blog/", arts[0]["date"])] + [(f'blog/{a["slug"]}.html', a["date"]) for a in arts]
open(os.path.join(out, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join(f"  <url><loc>{SITE_URL}/{u}</loc><lastmod>{d}</lastmod></url>\n" for u, d in urls) + "</urlset>\n")
open(os.path.join(out, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE_URL}/sitemap.xml\n")

# ---- Page Tarifs ----
TFAQ = [("Pourquoi le tarif CESU est-il plus bas ?","En CESU, vous êtes l'employeur : vous versez un salaire de 40 € de l'heure et l'Urssaf prélève en plus les cotisations sociales. En libéral, les 50 € de l'heure comprennent déjà les cotisations, l'assurance et les frais de l'éducatrice."),
("Quel mode de règlement est le plus avantageux ?","Cela dépend de votre situation : impôts, aides perçues, nombre d'heures. Le CESU ouvre droit au crédit d'impôt de 50 %, le libéral est plus simple à gérer. Le choix se fait ensemble lors du premier échange."),
("Les frais de déplacement sont-ils inclus ?","Oui, dans le secteur habituel : Bagnols-sur-Cèze, Pont-Saint-Esprit, Orange, Nord Vaucluse et Gard rhodanien. Au-delà, une participation peut être demandée, toujours annoncée à l'avance."),
("Le premier rendez-vous est-il payant ?","Le premier échange téléphonique est gratuit et sans engagement. Le rendez-vous de rencontre à domicile est facturé comme une heure d'accompagnement."),
("Y a-t-il un engagement de durée ?","Non. Vous pouvez adapter le nombre d'heures ou arrêter l'accompagnement à tout moment.")]
tf = "".join(f"<details><summary>{e(q)}</summary><p>{e(r)}</p></details>" for q, r in TFAQ)
body = f'''<section class="head"><div class="wrap" style="max-width:900px">
<nav class="crumbs" aria-label="Fil d'Ariane"><a href="index.html#accueil">Accueil</a> › Tarifs</nav>
<h1>Tarifs de l'accompagnement éducatif à domicile</h1>
<p>Deux façons de régler, au choix, sans engagement de durée. Le premier échange téléphonique est gratuit.</p>
</div></section>
<article style="max-width:900px" class="tpage">
<div class="plans">
 <div class="plan main"><span>Accompagnement en libéral</span><b>50 €</b><small>de l'heure</small>
  <ul><li>Facture mensuelle dans votre espace client</li><li>Règlement par virement ou chèque</li><li>Cotisations, assurance et frais compris</li><li>Aucune démarche de votre côté</li></ul></div>
 <div class="plan"><span>Chèque emploi service (CESU)</span><b>40 €</b><small>de l'heure, salaire net</small>
  <ul><li>Vous déclarez les heures sur cesu.urssaf.fr</li><li>Cotisations sociales en plus, prélevées par l'Urssaf</li><li>Crédit d'impôt de 50 % des dépenses</li><li>Relevé d'heures fourni chaque mois</li></ul></div>
</div>
<h2>Ce qui est compris</h2>
<ul><li>La préparation des séances et des outils adaptés.</li><li>Les déplacements dans le secteur : Bagnols-sur-Cèze, Pont-Saint-Esprit, Orange, Nord Vaucluse et Gard rhodanien.</li><li>Les échanges avec la famille, le curateur ou les autres professionnels.</li><li>L'espace client : rendez-vous, messages, factures et relevés d'heures.</li></ul>
<h2>Les aides qui réduisent le reste à charge</h2>
<div class="aides">
 <div><b>Crédit d'impôt 50 %</b>Sur les heures payées en CESU, dans la limite de 12 000 € de dépenses par an, jusqu'à 20 000 € avec une carte d'invalidité à 80 %. Avec l'avance immédiate CESU+, vous ne payez que la moitié.</div>
 <div><b>PCH aide humaine</b>Attribuée par la MDPH, elle peut financer une partie des heures, selon des tarifs horaires nationaux.</div>
 <div><b>AEEH et compléments</b>Pour les jeunes de moins de 20 ans, elle compense les dépenses liées au handicap.</div>
 <div><b>Mutuelles et CESU préfinancés</b>Certains employeurs, mutuelles ou collectivités financent des titres CESU.</div>
</div>
<p>Pour aller plus loin : <a href="blog/payer-educatrice-specialisee-cesu.html">payer en CESU, mode d'emploi</a> et <a href="blog/financer-accompagnement-pch-aeeh.html">financer l'accompagnement avec la PCH et l'AEEH</a>.</p>
<section class="faq"><h2>Questions sur les tarifs</h2>{tf}</section>
<div class="cta"><div><h2>Un devis adapté à votre situation</h2><p>Remplissez le questionnaire : vous recevez une proposition sous 48 heures.</p></div><a class="btn" href="index.html#contact">Faire une demande</a></div>
</article>'''
ld = {"@context": "https://schema.org", "@graph": [
  {"@type": "ProfessionalService", "name": f"{NOM}, éducatrice spécialisée libérale", "url": SITE_URL + "/", "areaServed": ["Bagnols-sur-Cèze","Pont-Saint-Esprit","Orange","Nord Vaucluse","Gard rhodanien"],
   "makesOffer": [{"@type": "Offer", "name": "Accompagnement éducatif en libéral", "price": "50", "priceCurrency": "EUR", "unitText": "heure"},
                  {"@type": "Offer", "name": "Accompagnement éducatif en CESU (salaire net)", "price": "40", "priceCurrency": "EUR", "unitText": "heure"}]},
  {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in TFAQ]}]}
open(os.path.join(out, "tarifs.html"), "w").write(page(f"Tarifs : éducatrice spécialisée à domicile, 50 €/h ou 40 €/h en CESU | {NOM}",
  "Tarifs de Sophie Houriez, éducatrice spécialisée libérale à Bagnols-sur-Cèze : 50 € de l'heure en libéral, 40 € de l'heure en CESU, crédit d'impôt et aides PCH, AEEH.",
  "tarifs.html", body, ld, pre="", here="tarifs",
  search="Page tarifs d'une éducatrice spécialisée : deux formules côte à côte (libéral et CESU), ce qui est compris, les aides financières et une FAQ, aux couleurs jaune soleil et bleu nuit."))
urls.insert(1, ("tarifs.html", "2026-12-15"))
open(os.path.join(out, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join(f"  <url><loc>{SITE_URL}/{u}</loc><lastmod>{d}</lastmod></url>\n" for u, d in urls) + "</urlset>\n")
print(len(arts), "articles et la page tarifs générés")
