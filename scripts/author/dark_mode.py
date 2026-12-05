"""Dark mode for the Color collection: new dark-only primitives + a Dark alias for every semantic color.
Writes src/tokens/tokens.json ($extensions.modes.dark on each semantic color) and prints a contrast report
for every fg/bg pair named in the contracts, light vs dark. Figma gets the same values (Color collection, mode Dark).
Rule: paint/* (crayon colors) never change with the theme.
"""
import json, os, glob
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
p = os.path.join(ROOT, 'src/tokens/tokens.json'); t = json.load(open(p)); P = t['primitive']['color']

NEW_PRIMITIVES = {  # dark steps for the sparse hues (bg 900, readable fg 300/400)
    'green': {'300': '#6FD3B8', '900': '#0B2A22'}, 'red': {'300': '#F59AA4', '900': '#3A1218'}, 'amber': {'300': '#F2CC6B', '900': '#33260A'},
    'lime': {'900': '#252A12'}, 'sky': {'400': '#6FB8EC', '900': '#0E2436'}, 'peach': {'400': '#F08F7A', '900': '#3A1D17'},
}
for hue, steps in NEW_PRIMITIVES.items():
    for s, v in steps.items():
        P[hue][s] = {'$type': 'color', '$value': v, '$extensions': {'figma': {'variable': f'{hue}/{s}', 'collection': 'Primitives', 'scopes': []}, 'css': f'--primitive-{hue}-{s}', 'darkOnly': True}}
    P[hue] = dict(sorted(P[hue].items(), key=lambda kv: (kv[0].isdigit() is False, int(kv[0]) if kv[0].isdigit() else 0)))

DARK = {
 'bg/canvas': 'neutral/950', 'bg/surface': 'neutral/900', 'bg/surface-raised': 'neutral/800', 'bg/sunken': 'neutral/800', 'bg/brand': 'blue/700', 'bg/brand-subtle': 'blue/800', 'bg/inverse': 'neutral/50', 'bg/overlay': 'neutral/950',
 'brand/accent': 'blue/400',
 'text/primary': 'neutral/50', 'text/secondary': 'neutral/400', 'text/tertiary': 'neutral/500', 'text/disabled': 'neutral/600', 'text/brand': 'blue/300', 'text/brand-display': 'blue/300', 'text/on-brand': 'neutral/0', 'text/on-inverse': 'neutral/900', 'text/on-inverse-subtle': 'neutral/600',
 'border/default': 'neutral/700', 'border/strong': 'neutral/500', 'border/brand': 'blue/400', 'border/focus': 'blue/300', 'border/selected': 'pink/500',
 'action/primary/bg': 'blue/600', 'action/primary/bg-pressed': 'blue/700', 'action/primary/fg': 'neutral/0',
 'action/on-brand/bg': 'neutral/50', 'action/on-brand/bg-pressed': 'neutral/300', 'action/on-brand/fg': 'neutral/900',  # dark: the black brand button turns white so it stays visible on dark canvas and on blue
 'action/secondary/bg': 'neutral/900', 'action/secondary/bg-pressed': 'blue/800', 'action/secondary/fg': 'neutral/50', 'action/secondary/border': 'blue/400',
 'action/disabled/bg': 'neutral/800', 'action/disabled/fg': 'neutral/500',
 'action/tertiary/bg': 'blue/800', 'action/tertiary/bg-pressed': 'blue/700', 'action/tertiary/fg': 'neutral/50',
 'action/secondary-inverse/bg': 'neutral/0', 'action/secondary-inverse/bg-pressed': 'blue/100', 'action/secondary-inverse/fg': 'neutral/900',
 'action/tertiary-inverse/bg-pressed': 'blue/800', 'action/tertiary-inverse/fg': 'neutral/0',
 'action/overlay/bg': 'alpha/dark-60', 'action/overlay/bg-pressed': 'alpha/dark-80', 'action/overlay/fg': 'neutral/0',
 'action/tool/bg': 'pink/800', 'action/tool/bg-selected': 'pink/700', 'action/tool/fg': 'pink/100',
 'control/track-on': 'blue/600', 'control/track-off': 'neutral/600', 'control/thumb': 'neutral/0',
 'selection/bg': 'pink/700', 'selection/fg': 'neutral/0',
 'feedback/success/bg': 'green/900', 'feedback/success/fg': 'green/300', 'feedback/success/border': 'green/500',
 'feedback/error/bg': 'red/900', 'feedback/error/fg': 'red/300', 'feedback/error/border': 'red/500',
 'feedback/warning/bg': 'amber/900', 'feedback/warning/fg': 'amber/300', 'reward/star': 'amber/500',
 'accent/violet/bg': 'violet/900', 'accent/violet/strong': 'violet/600', 'accent/violet/fg': 'violet/300',
 'accent/pink/bg': 'pink/900', 'accent/pink/strong': 'pink/600', 'accent/pink/fg': 'pink/300',
 'accent/lime/bg': 'lime/900', 'accent/lime/strong': 'lime/700', 'accent/lime/fg': 'lime/300',
 'accent/sky/bg': 'sky/900', 'accent/sky/strong': 'sky/400', 'accent/sky/fg': 'sky/200',
 'accent/peach/bg': 'peach/900', 'accent/peach/strong': 'peach/400', 'accent/peach/fg': 'peach/200',
 'accent/cream/bg': 'cream/900', 'accent/cream/strong': 'cream/700', 'accent/cream/fg': 'cream/200',
}

def sem(name):
    n = t['color']
    for k in name.split('/'): n = n[k]
    return n
def prim(ref):
    h, s = ref.split('/'); return P[h][s]['$value']
def light_hex(name):
    v = sem(name)['$value']; parts = v.strip('{}').split('.')[2:]; return prim('/'.join(parts))
def dark_hex(name): return prim(DARK[name])

# every semantic color must have a dark value
def walk(d, pre=''):
    for k, v in d.items():
        if isinstance(v, dict) and '$value' in v: yield pre + k
        elif isinstance(v, dict): yield from walk(v, pre + k + '/')
names = list(walk(t['color']))
missing = [n for n in names if n not in DARK]
assert not missing, missing
for n in names:
    s = sem(n); s.setdefault('$extensions', {})['modes'] = {'dark': '{primitive.color.' + DARK[n].replace('/', '.') + '}'}
    s['$extensions']['resolvedDark'] = dark_hex(n)
json.dump(t, open(p, 'w'), indent=2, ensure_ascii=False); open(p, 'a').write('\n')

# contrast report for all contract pairs
def lum(h):
    h = h.lstrip('#')[:6]; c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]; return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def ratio(a, b):
    x, y = sorted([lum(a), lum(b)], reverse=True); return round((x + 0.05) / (y + 0.05), 2)
pairs = set()
for f in glob.glob(os.path.join(ROOT, 'ai/contracts/*.json')):
    for c in json.load(open(f)).get('accessibility', {}).get('contrast', []):
        a, _, b = c['pair'].partition(' on ')
        b = b.split(' (')[0]
        if '/' in a and '/' in b and not a.startswith('action/secondary/border vs'): pairs.add((a.strip(), b.strip()))
bad = []
for a, b in sorted(pairs):
    try: lh = ratio(light_hex(a), light_hex(b)) if a in names and b in names else None
    except Exception: lh = None
    if a not in names or b not in names: continue
    d = ratio(dark_hex(a), dark_hex(b)); need = 4.5 if lh and lh >= 4.5 else 3 if lh and lh >= 3 else 0
    print(f"{a:34} on {b:28} light {lh:5}  dark {d:5} {'FAIL' if d < need else ''}")
    if d < need: bad.append((a, b, d, need))
print('FAILS:', bad)
