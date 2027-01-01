#!/usr/bin/env python3
"""
Regenerate the BHD multi-brand Tailwind hub artifacts: tw.js + themes/<brand>.css.

The values come from the brand guideline of BHD Group, never from a live site. A site can
still wear an old colour. The guideline is on the Drive (BHD/BHD/01-Brand/Brand-Guidelines)
and in ~/claude/tools/brand-system; each company has its Kit folder.
  bhd, bhd-printing, bhd-designing, bhd-digital : read from scripts/brand/<name>.json (see scripts/brand/__init__.py)
  every other name               : typed in the BRANDS dict below
"p" is the colour of a button. It is primary and step 500. Scales are auto-generated from it by
mixing toward white (50..400) and black (600..950); a brand may override with an
explicit "scale" (cupsbyaa does, hand-tuned) or with some steps in "steps".

Usage:  python3 scripts/build_hub.py [outdir]   (defaults to src/, which deploy.sh ships)
"""
import sys, os, re, json
import brand

def fu(fam):   return "https://fonts.bhd.om/css2?family=%s:wght@400;500;600;700&display=swap" % fam.replace(' ', '+')
def stack(p):  return '%s,ui-sans-serif,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' % p

MIX = {50:0.95,100:0.90,200:0.75,300:0.55,400:0.30,500:0.0,600:-0.12,700:-0.28,800:-0.44,900:-0.58,950:-0.74}
def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def to(rgb): return '#%02x%02x%02x'%rgb
def mix(base,f):
    r,g,b=hx(base); t=(255,255,255) if f>=0 else (0,0,0); k=abs(f)
    return to(tuple(round(c+(tc-c)*k) for c,tc in zip((r,g,b),t)))

def house(name, steps, night, **more):
    """One of our four companies: every value comes from the guideline. night = what changes on a dark page."""
    b = brand.load(name); role = b["role"]; hues = {k:v["value"] for k,v in b["hues"].items()}
    white = "#ffffff"; ground = night["page"]
    faces = lambda part, langs: stack(",".join('"%s"'%f for f in dict.fromkeys(b["font"][l][part] for l in langs)))
    return {"p":role["button"], "on":role["button-text"], "title":b["name"], "logo":b["logo"], "steps":steps, "hues":hues, "role":role,
            "night":{"ink":white, "ink-soft":mix(ground,0.72), "line":mix(ground,0.22), "quiet":mix(ground,0.08), **night},
            "font":faces("text",("en","ar")), "fontAr":faces("text",("ar","en")),
            "head":faces("head",("en","ar")), "headAr":faces("head",("ar","en")),
            "fontUrl":b["fontUrl"], "letters":b["letters"], **more}

# primary 500 + font (+ fontUrl only if the family is on fonts.bhd.om). No fontUrl => named only, inherits if absent.
BRANDS = {
  # Each company has one colour (Ali, 1 Jan 2027). bhd-50..950 are the same steps as brand-50..950.
  # A dark page is ink, so the deep blue and the purple stay on walls; the links there are light sky or white.
  "bhd":         house("bhd", {800:"#0c3560"}, {"page":"#0f172a","link":"#4cb5e4","link-visited":"#b2dff4","button":"#0095d9","button-text":"#0f172a"}, alias=True),
  # Step 400 is the sky of the wall. Step 500 and darker are for words on white, and for a button with white words.
  "bhd-printing":house("bhd-printing", {400:"#0095d9",800:"#0d4e6d"},
                       {"page":"#1c1d21","link":"#4cb5e4","link-visited":"#b2dff4","button":"#0095d9","button-text":"#1c1d21"}),
  "bhd-designing":house("bhd-designing", {800:"#075447"}, {"page":"#0f172a","link":"#ffffff","link-visited":"#d9dadd"}),
  # The guideline has no light purple, so a link on a dark page is white.
  "bhd-digital": house("bhd-digital", {800:"#4e3066"}, {"page":"#0f172a","link":"#ffffff","link-visited":"#d9dadd"}),
  "cupsbyaa":    {"p":"#E55E99","font":stack("Inter"),"fontUrl":fu("Inter"),
                  "scale":{50:"#fdeef5",100:"#fbd9e9",200:"#f7b3d3",300:"#f08bbb",400:"#ec74ab",500:"#E55E99",600:"#d83f82",700:"#b82d68",800:"#932454",900:"#771e45",950:"#470f29"}},
  "hosn":        {"p":"#0F3355","font":stack('"Arsenica Arabic"')},          # self-hosted COMMERCIAL font on hosn.om; name only, no fontUrl
  "mithaq":      {"p":"#155340","font":stack('Inter,"IBM Plex Sans Arabic"'),"fontUrl":"https://fonts.bhd.om/css2?family=Inter:wght@400;500;700&family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap"},
  "fencing":     {"p":"#1e8439","font":stack("Cairo"),"fontUrl":fu("Cairo")},
  # paperandpen and cardify still have old values. The SAMA guide files load them, and those files have the
  # same old colours in their own code. Change both together. The guideline says: Paper & Pen #0d1b5e, buttons
  # #1650ee, Source Serif 4 and DM Sans. Cardify #067a98, Nunito.
  "paperandpen": {"p":"#172e50","font":stack('"DM Sans"'),"fontUrl":fu("DM Sans")},
  # arabian.ceo: orange is only for buttons. The main colour is forest, headlines are Fraunces.
  "arabian":     {"p":"#c2410c","role":{"main":"#0f5c46"},"font":stack('"DM Sans","IBM Plex Sans Arabic"'),"head":"Fraunces,Amiri,Georgia,serif",
                  "fontUrl":"https://fonts.bhd.om/css2?family=Fraunces:wght@400&family=DM+Sans:wght@400;700&family=Amiri:wght@400&family=IBM+Plex+Sans+Arabic:wght@400;700&display=swap"},
  "dardasha":    {"p":"#7b52f5","font":stack('Inter,"IBM Plex Sans Arabic"'),"fontUrl":"https://fonts.bhd.om/css2?family=Inter:wght@400;500;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap"},
  "cardify":     {"p":"#2563eb","font":stack('"Plus Jakarta Sans"'),"fontUrl":fu("Plus Jakarta Sans")},
  "reachscreens":{"p":"#1e3a5f","font":stack('"DM Sans"'),"fontUrl":fu("DM Sans")},
  # splitty.om: theme-color #0B72D8, Plus Jakarta Sans (headings pair with Fraunces).
  "splitty":     {"p":"#0B72D8","font":stack('"Plus Jakarta Sans"'),"fontUrl":fu("Plus Jakarta Sans")},
  "almaha":      {"p":"#A6843A","font":stack('"The Year of The Camel"'),"fontUrl":fu("The Year of The Camel"),
                  # Hand-tuned: the ramp runs through the brand's own earth tones
                  # (sand, cream) rather than a flat mix toward white, and 700+
                  # lands on the readable gold used for type on marble.
                  "scale":{50:"#faf7f0",100:"#f2ebda",200:"#e9dfcf",300:"#d9c9a3",400:"#c2a56a",
                           500:"#A6843A",600:"#957633",700:"#79602a",800:"#5f4c22",900:"#4a3b1b",950:"#2a2110"}},
}
def scale_for(b):
    if "scale" in b: return {k:b["scale"][k] for k in sorted(b["scale"])}
    return {**{k:(b["p"] if k==500 else mix(b["p"],MIX[k])) for k in MIX}, **b.get("steps",{})}

# tokens.css names and the role that fills them. It is one table for a light and a dark page.
PLAIN = [("background","page"),("foreground","ink"),("card","page"),("card-foreground","ink"),("popover","page"),("popover-foreground","ink"),
         ("primary","button"),("primary-foreground","button-text"),("secondary","quiet"),("secondary-foreground","ink"),
         ("muted","quiet"),("muted-foreground","ink-soft"),("accent","quiet"),("accent-foreground","ink"),
         ("mono","ink"),("mono-foreground","page"),("border","line"),("input","line"),("ring","link")]

def aspect(logo):
    svg=open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),"src","logos",logo+"-logo-on-light.svg"),encoding="utf-8").read()
    return "/".join(re.search(r'viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"',svg).groups())

def contrast(a,b):
    lum=lambda h: sum(w*(c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4) for w,c in zip((0.2126,0.7152,0.0722),(v/255 for v in hx(h))))
    x,y=sorted((lum(a),lum(b)),reverse=True); return (x+0.05)/(y+0.05)

def plain(b):
    """The part for a page without Tailwind. The page loads tokens.css, then the theme."""
    day,night=b["role"],{**b["role"],**b["night"]}
    for r in (day,night):
        for words,ground in (("ink","page"),("ink-soft","page"),("link","page"),("link-visited","page"),("button-text","button"),("ink","quiet")):
            assert contrast(r[words],r[ground])>=4.5, "%s: %s on %s is only %.2f to 1"%(b["title"],r[words],r[ground],contrast(r[words],r[ground]))
    names=lambda d: ["  --color-%s:%s;"%kv for kv in d.items()]
    return ["","/* Pages without Tailwind: load tokens.css first, then this file. */",":root, .light {"]+["  --%s:%s;"%kv for kv in b["hues"].items()]+names(day)+[
        "  --font-text:%s;"%b["font"],"  --font-head:%s;"%b["head"],"}",
        ":root:lang(ar) {","  --font-text:%s;"%b["fontAr"],"  --font-head:%s;"%b["headAr"],"}",
        ".dark {"]+names(b["night"])+["}",
        ":root, .light, .dark {"]+["  --%s:var(--color-%s);"%kv for kv in PLAIN]+["}",
        ":root .bhd-base, :root .bhd-cmdk { font-family:var(--font-text); font-feature-settings:%s; }"%b["letters"],
        '/* The logo: <span class="bhd-logo" role="img" aria-label="%s"></span>. Never narrower than 160 px. White on dark, no box. */'%b["title"].replace("&","&amp;"),
        ".bhd-logo { display:inline-block; flex:none; block-size:%dpx; aspect-ratio:%s; background:url(https://design.bhd.om/logos/%s-logo-on-light.svg?v=4) center/contain no-repeat; }"%(30 if b["logo"]=="bhd-group" else 48,aspect(b["logo"]),b["logo"]),
        ".dark .bhd-logo { background-image:url(https://design.bhd.om/logos/%s-logo-white.svg?v=4); }"%b["logo"]]

def main(outdir):
    os.makedirs(os.path.join(outdir,"themes"), exist_ok=True)
    js={}
    for name,b in BRANDS.items():
        sc=scale_for(b); js[name]={"primary":b["p"],"scale":sc}
        colors={**b.get("hues",{}),**b.get("role",{})}
        for k in ("on","font","head","fontUrl","letters"):
            if k in b: js[name][k]=b[k]
        if "alias" in b: js[name]["alias"]=sc
        if colors: js[name]["colors"]=colors
        L=["/* %s brand theme — https://design.bhd.om/themes/%s.css"%(name,name),
           ' * @import "tailwindcss"; @import "https://design.bhd.om/themes/%s.css";'%name,
           " * primary %s */"%b["p"],"@theme {"]
        if "title" in b: L[0]="/* %s: colours and typefaces of the brand guideline. https://design.bhd.om/themes/%s.css"%(b["title"],name)
        for k in sorted(sc):
            L.append("  --color-brand-%d:%s;"%(k,sc[k]))
            if "alias" in b: L.append("  --color-bhd-%d:%s;"%(k,sc[k]))   # bhd back-compat alias
        for kv in colors.items(): L.append("  --color-%s:%s;"%kv)
        L.append("  --color-primary:%s; --color-primary-foreground:%s;"%(b["p"],b.get("on","#ffffff")))
        if "font" in b: L.append("  --font-sans:%s;"%b["font"])
        if "letters" in b: L.append("  --font-sans--font-feature-settings:%s;"%b["letters"])
        if "head" in b: L.append("  --font-head:%s;"%b["head"])
        L.append("}")
        if "night" in b: L+=plain(b)
        open(os.path.join(outdir,"themes","%s.css"%name),"w").write("\n".join(L)+"\n")
    # tw.js
    def js_scale(s): return "{"+",".join("%s:'%s'"%(k if str(k).isalnum() else "'%s'"%k,v) for k,v in s.items())+"}"
    ents=[]
    for name,d in js.items():
        parts=["primary:'%s'"%d['primary']]
        if 'font' in d: parts.append("font:%s"%json.dumps(d['font']))
        if 'fontUrl' in d: parts.append("fontUrl:'%s'"%d['fontUrl'])
        for k in ('on','head','letters'):
            if k in d: parts.append("%s:%s"%(k,json.dumps(d[k])))
        for k in ('alias','colors'):
            if k in d: parts.append("%s:%s"%(k,js_scale(d[k])))
        parts.append("scale:%s"%js_scale(d['scale']))
        ents.append("    %s:{ %s }"%(name if name.isalnum() else "'%s'"%name,", ".join(parts)))
    tw=TWJS.replace("__BRANDS__","{\n"+",\n".join(ents)+"\n  }")
    open(os.path.join(outdir,"tw.js"),"w").write(tw)
    print("wrote tw.js + %d themes to %s"%(len(BRANDS),outdir))

TWJS=r'''/*!
 * BHD-Group Tailwind drop-in  -  https://design.bhd.om/tw.js
 * One tag = Tailwind v4 + a brand theme. Pick the brand with data-brand:
 *   <script src="https://design.bhd.om/tw.js" data-brand="cupsbyaa"></script>   (default bhd)
 * bhd = BHD Group, bhd-printing = BHD Printing & Designing, bhd-designing = BHD Designing, bhd-digital = BHD Digital & Technology.
 * Exposes per brand: bg-primary/text-primary/ring-primary, bg-brand-50..950, font-sans (bhd also bg-bhd-*).
 * These four also have font-head and the colours by name: bg-wall text-wall-head, text-link, border-line, bg-quiet.
 * PROTOTYPES/internal only (runtime compile). Production: build with themes/<brand>.css.
 */
(function () {
  var BRANDS = __BRANDS__;
  var me = document.currentScript;
  var name = (me && me.dataset.brand) ? me.dataset.brand.toLowerCase() : 'bhd';
  var b = BRANDS[name] || BRANDS.bhd;
  var head = document.head || document.getElementsByTagName('head')[0];
  if (b.fontUrl && !document.querySelector('link[data-bhd-fonts="'+name+'"]')) {
    var f = document.createElement('link');
    f.rel='stylesheet'; f.setAttribute('data-bhd-fonts',name); f.href=b.fontUrl; head.appendChild(f);
  }
  if (!document.querySelector('style[data-bhd-theme]')) {
    var L=['@theme {'], k;
    for (k in b.scale) L.push('  --color-brand-'+k+':'+b.scale[k]+';');
    for (k in b.alias) L.push('  --color-bhd-'+k+':'+b.alias[k]+';');
    for (k in b.colors) L.push('  --color-'+k+':'+b.colors[k]+';');
    L.push('  --color-primary:'+b.primary+';'); L.push('  --color-primary-foreground:'+(b.on||'#ffffff')+';');
    if (b.font) L.push('  --font-sans:'+b.font+';');
    if (b.letters) L.push('  --font-sans--font-feature-settings:'+b.letters+';');
    if (b.head) L.push('  --font-head:'+b.head+';');
    L.push('}');
    var t=document.createElement('style');
    t.type='text/tailwindcss'; t.setAttribute('data-bhd-theme',name); t.textContent=L.join('\n'); head.appendChild(t);
  }
  if (!document.querySelector('script[data-bhd-tw-engine]')) {
    var s=document.createElement('script');
    s.src='https://design.bhd.om/tailwind-browser.js'; s.setAttribute('data-bhd-tw-engine',''); head.appendChild(s);
  }
})();
'''

if __name__=="__main__":
    # Default to src/, the directory deploy.sh treats as the single source
    # of truth for the webroot. Writing anywhere else is what got the hub
    # deleted: rsync --delete correctly removes what src/ does not contain.
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    main(sys.argv[1] if len(sys.argv)>1 else os.path.join(here, "src"))
