"""Writes ai/contracts/<slug>.json for every component in contracts_data.py.

Facts come from the sources, not from memory:
- Figma node id, component key and variant count: ai/components.json (exported from Figma)
- tokens bound in Figma: FIGMA_BOUND below (read from the file with the Figma MCP, 2026-12-02)
- contrast ratios: computed from src/tokens/tokens.json
Run: python3 scripts/author/build_contracts.py
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from contracts_data import C

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
R = lambda p: json.load(open(os.path.join(ROOT, p)))
components = {c['name']: c for c in R('ai/components.json')['components']}
tokens = R('src/tokens/tokens.json')

FIGMA_BOUND = {
 "Icon Button": "action/disabled/*,action/on-brand/*,action/overlay/*,action/primary/*,action/secondary-inverse/*,action/secondary/*,action/tertiary-inverse/*,action/tertiary/*,radius/full,size/control-lg,size/control-md",
 "Input": "bg/sunken,bg/surface,border/default,border/focus,border/strong,feedback/error/border,feedback/error/fg,radius/lg,size/control-lg,space/0,space/2,space/4,text/disabled,text/primary,text/secondary,text/tertiary",
 "Chip": "bg/sunken,bg/surface,border/default,border/selected,radius/full,selection/bg,selection/fg,size/control-lg,size/control-md,space/0,space/2,space/4,space/5,text/disabled,text/primary",
 "Answer Option": "bg/brand-subtle,bg/sunken,bg/surface,border/brand,border/default,border/selected,feedback/error/bg,feedback/error/border,feedback/error/fg,feedback/success/bg,feedback/success/border,feedback/success/fg,radius/full,radius/lg,selection/bg,selection/fg,size/control-lg,space/2,space/3,text/brand,text/disabled,text/primary",
 "Toggle": "control/thumb,control/track-off,control/track-on,radius/full",
 "Tag": "accent/lime/bg,accent/lime/fg,accent/peach/bg,accent/peach/fg,accent/pink/bg,accent/pink/fg,accent/sky/bg,accent/sky/fg,accent/violet/bg,accent/violet/fg,bg/brand-subtle,bg/inverse,bg/sunken,feedback/error/bg,feedback/error/fg,feedback/success/bg,feedback/success/fg,feedback/warning/bg,feedback/warning/fg,radius/full,space/0,space/1,space/2,space/3,text/brand,text/on-inverse,text/secondary",
 "Tab Item": "bg/surface-raised,radius/full,size/control-md,space/0,space/4,text/primary,text/secondary",
 "Tabs": "bg/sunken,bg/surface-raised,radius/full,size/control-md,space/0,space/4",
 "Progress Bar": "bg/sunken,brand/accent,radius/full,space/2,text/primary,text/secondary",
 "List Row": "bg/surface,control/track-on,radius/full,radius/lg,space/3,space/4,text/primary",
 "Top Bar": "action/on-brand/bg,action/tertiary/bg,bg/canvas,radius/full,size/control-md,space/2,space/3,space/5,text/primary",
 "Nav Item": "brand/accent,space/1,text/on-inverse,text/on-inverse-subtle",
 "Bottom Nav": "action/primary/bg,bg/inverse,radius/full,size/control-lg,space/1,space/4",
 "Lesson Card": "accent/violet/bg,accent/violet/fg,accent/violet/strong,bg/brand-subtle,bg/sunken,feedback/success/bg,radius/full,radius/lg,radius/xl,space/0,space/1,space/2,space/3,text/secondary",
 "Dialog": "accent/pink/bg,accent/sky/bg,action/primary/bg,action/secondary/bg,action/secondary/border,bg/surface-raised,radius/2xl,radius/full,size/control-lg,space/0,space/2,space/3,space/4,space/6,space/8,text/primary,text/secondary",
 "Chat Bubble": "accent/lime/strong,accent/pink/bg,accent/pink/fg,bg/surface,border/default,radius/full,space/1,space/2,space/3,space/4,text/brand,text/primary,text/tertiary",
 "Tool Button": "action/tool/bg,action/tool/bg-selected,action/tool/fg,bg/surface-raised,border/selected,radius/lg,space/1,text/disabled",
 "Color Swatch": "border/default,border/focus,paint/purple,radius/full",
 "Timer": "bg/surface,border/selected,feedback/error/bg,feedback/error/border,feedback/error/fg,feedback/warning/bg,feedback/warning/fg,radius/full,reward/star,space/0,space/2,space/3,text/primary",
 "Lesson Picker": "action/secondary/bg,action/secondary/border,bg/brand-subtle,bg/surface-raised,radius/full,radius/lg,radius/xl,size/control-md,space/1,space/2,space/3,space/4,text/primary,text/secondary",
 "Menu Item": "bg/brand-subtle,radius/lg,space/3,space/4,text/brand,text/primary,text/secondary,text/tertiary",
 "Tool Dock": "action/tool/bg,action/tool/bg-selected,bg/sunken,bg/surface-raised,border/focus,border/selected,radius/full,radius/lg,radius/xl,space/1,space/2,space/3",
 "Search Bar": "action/tertiary/bg,bg/sunken,border/focus,radius/full,size/control-lg,size/control-md,space/0,space/2,space/6,text/primary,text/tertiary",
 "Day Pill": "accent/pink/strong,bg/brand,bg/sunken,bg/surface,border/default,radius/full,space/1,text/brand,text/on-brand,text/primary,text/secondary,text/tertiary",
 "Vocabulary Card": "accent/pink/bg,accent/pink/fg,action/primary/bg,action/secondary/bg,action/secondary/border,action/tertiary/bg,radius/full,radius/xl,size/control-md,space/0,space/2,space/4,space/6,text/primary,text/secondary",
 "Avatar": "accent/lime/fg,accent/lime/strong,accent/violet/strong,bg/surface,feedback/success/border,radius/full",
 "Empty State": "accent/pink/strong,accent/sky/bg,action/on-brand/bg,action/primary/bg,bg/brand,bg/canvas,radius/2xl,radius/full,size/control-lg,space/0,space/2,space/4,space/6,space/8,text/on-brand,text/primary,text/secondary",
 "Practice Canvas": "accent/cream/bg,action/tool/bg,bg/surface,border/selected,brand/accent,radius/full,radius/lg,radius/xl,space/0,space/1,space/2,space/3,text/primary,text/tertiary",
 "Streak Card": "accent/sky/bg,accent/sky/fg,accent/violet/bg,action/on-brand/bg,feedback/warning/bg,radius/full,radius/xl,size/control-md,space/0,space/1,space/2,space/3,space/5,text/primary,text/secondary",
}

# ---- color resolution for contrast
def node(path):
    cur = tokens
    for k in path:
        cur = cur[k]
    return cur
def resolve(name):
    """'action/primary/fg' (semantic) or 'neutral/950' (primitive) -> hex"""
    parts = name.split('/')
    try:
        t = node(['color'] + parts)
    except KeyError:
        t = node(['primitive', 'color'] + parts)
    v = t['$value']
    if isinstance(v, str) and v.startswith('{'):
        return resolve('/'.join(v.strip('{}').split('.')[2:]))
    return v
def lum(h):
    h = h.lstrip('#')[:6]
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def ratio(fg, bg):
    a, b = sorted([lum(resolve(fg)), lum(resolve(bg))], reverse=True)
    return round((a + 0.05) / (b + 0.05), 2)
def verdict(r):
    return 'AAA' if r >= 7 else 'AA text' if r >= 4.5 else 'AA large / non-text' if r >= 3 else 'Fails - fix before shipping'

def build(name, d):
    comp = components[name]
    ex = lambda e: {k: v for k, v in zip(['caption', 'example', 'path', 'set', 'replace', 'expect'], e) if v is not None}
    out = {
        "$contract": "doooodle.component-contract/1",
        "component": name,
        "status": "Approved",
        "version": d.get("version", "1.0.0"),
        "updated": d.get("updated", "2026-12-05"),
        "figma": {"file": "Nv6JODgBtGSMimdioqHIWN", "componentSet": name, "nodeId": comp['figma']['nodeId'], "componentKey": comp['figma']['componentKey'],
                  "variantCount": comp['figma'].get('variantCount', 1), "boundTokens": FIGMA_BOUND.get(name, '').split(',') if FIGMA_BOUND.get(name) else []},
        "code": {"import": f"import {{ {d['code'][0].split(' ')[0]} }} from '@doooodle/design-system'", "export": d['code'][0], "source": d['code'][1]},
        "appliesTo": "Doooodle iOS app (393 × 852), kids 4-10 and parent areas. Light mode.",
        "overview": {"summary": d['summary'], "principle": d['principle'], "whyItMatters": d['why'], "useWhen": d['useWhen'],
                     "notFor": [{"need": a, "use": b} for a, b in d['notFor']]},
        "anatomy": [{"part": p, "required": r, "description": s, "tokens": t} for p, r, s, t in d['anatomy']],
        "props": d['props'],
        "figmaProps": {k: ({"type": v['type'], "options": v['options']} if v.get('options') else {"type": v['type']}) for k, v in comp['props'].items()},
        "variantAxis": d['axis'],
        "variants": [{"name": n, "figma": f, "description": s, "useWhen": u, "avoid": a} for n, f, s, u, a in d['variants']],
        "states": [{"name": n, "figma": f, "behavior": b} for n, f, b in d['states']],
        "tokens": [{"role": r, "tokens": t} for r, t in d['tokens']],
        "layout": d['layout'],
        "content": d['content'],
        "accessibility": {"role": d['a11y']['role'],
                          "contrast": [{"pair": f"{fg} on {bg}", "ratio": ratio(fg, bg), "result": verdict(ratio(fg, bg))} for fg, bg in d['a11y']['pairs']],
                          "rules": ["Tap targets ≥ 48×48 (kid-facing controls 56)."] + d['a11y']['rules']},
        "rules": [{"id": i, "severity": s, "rule": r, "enforcedBy": e} for i, s, r, e in d['rules']],
        "examples": {"do": [ex(e) for e in d['examples']['do']], "dont": [ex(e) for e in d['examples']['dont']]},
        "ai": d['ai'],
        "migration": {"replaces": d.get('replaces', [])},
        "gaps": d.get('gaps', []),
        "changelog": d.get('changelog', []) + [{"version": "1.0.0", "date": "2026-12-05", "changes": "Approved by Demi Mai."}, {"version": "1.0.0-rc", "date": "2026-12-02", "changes": "First contract, written from the Figma component, its description, the React code and design-system.md. Examples point into the golden examples; dont examples are checked by lintScreen in CI."}],
    }
    return out

os.makedirs(os.path.join(ROOT, 'ai/contracts'), exist_ok=True)
for name, d in C.items():
    c = build(name, d)
    with open(os.path.join(ROOT, 'ai/contracts', d['slug'] + '.json'), 'w') as f:
        json.dump(c, f, indent=2, ensure_ascii=False)
        f.write('\n')
print(f"wrote {len(C)} contracts")
