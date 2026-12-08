#!/usr/bin/env python3
"""Refait cuisine/index.html et file/index.html à partir d'index.html.

Les deux écrans privés gardent leur propre en-tête (titre, icônes, manifest, noindex) ;
le corps de page vient d'index.html, sans l'écran d'accueil animé, avec le bloc cuisine (#kt)
et sans les scripts réservés aux clients (lang.js, cat-icons.js, luxe.js).

Utilisation (depuis le dossier du site) :  python3 outils/ecrans.py
Lancé aussi automatiquement par GitHub à chaque changement d'index.html (.github/workflows/ecrans.yml).
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
KT = '<div id="kt">'

def split(html):
    i = html.index('<body>') + len('<body>')
    return html[:i], html[i:]

def body_for_screens(index_body, kt_block):
    lines = index_body.split('\n')
    out = []
    for ln in lines:
        if 'id="splash"' in ln and ln.startswith('<script>'):
            continue                                    # écran d'accueil animé : clients seulement
        if ln.strip() == '<script src="lang.js"></script>':
            continue
        if ln.strip() == '<script src="cat-icons.js"></script><script src="luxe.js"></script>':
            continue
        if ln.strip() == '<div id="ts"></div>':
            out.append(kt_block)
        out.append(ln)
    return '\n'.join(out)

def main():
    index = (ROOT / 'index.html').read_text(encoding='utf-8')
    _, ibody = split(index)
    changed = 0
    for screen in ('cuisine', 'file'):
        p = ROOT / screen / 'index.html'
        cur = p.read_text(encoding='utf-8')
        head, cbody = split(cur)
        m = re.search(r'<div id="kt">.*?\n</div>', cbody, re.S)
        if not m:
            sys.exit(f'{p}: bloc <div id="kt"> introuvable')
        new = head + body_for_screens(ibody, m.group(0))
        if new != cur:
            p.write_text(new, encoding='utf-8')
            changed += 1
            print('mis à jour :', p.relative_to(ROOT))
    if not changed:
        print('déjà à jour')

if __name__ == '__main__':
    main()
