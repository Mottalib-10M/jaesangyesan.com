# jaesangyesan.com — rapport de construction (site n° 19, vague « tous les sites d'abord »)

## État au 2026-11-26, en cours d'écriture (mis à jour à la fin)
- Fait : `_cfg` copié dans `_trame/`, `new-site.py`, node_modules en liens durs, trame coréenne portée depuis le modèle beopgyesan.com (code seulement : ContentPage, HomePage réécrite, MethodPage réécrite, guide-types, minis/_kit, _loi, nav, routes, ui), pages de service ko + en réécrites, paramètres `src/data/params-2026.json`, moteur `src/lib/engine/` (4 fichiers, 13 tests verts), 17 outils `src/lib/minis/`, accueil, pages 상속세, 증여세, 상속세율, 증여세율, 양도소득세, 취득세, 재산세, 종합부동산세, 주식 세금 (ko + en).
- Reste à écrire : 상속포기, 한정승인, 유류분, 재산분할, 양육비, 위자료, 협의이혼 (`src/content/outils/<id>.ts`, modèle : `sangsokse.ts`), puis `bash reports/checks-rapides.sh`, `npm run check:statique`.
- Lecture des sources : `reports/sources/loi.py <법령명> <제N조>` (texte de law.go.kr, cache `reports/sources/cache-*.txt`).
