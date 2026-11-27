# Synthèse — tour 2 (2026-11-27), jaesangyesan.com

Version testée : `49e8938` (correctif D de la factory porté ; passage navigateur + captures sous verrou, sortie 0, 0 erreur JS). Commits suivants : `reports/` seulement.
Consigne du brief : un seul tour, aucune correction après le tour. « non retenu pour ce tour » = à reprendre au prochain passage.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 — 박지영, 45 ans (상속세) | 8 | 6 | 7 |
| 2 — 김민준, 24 ans (증여세) | 8 | 8 | 8 |
| 3 — 이영수, 61 ans (양도세 + confidentialité) | 8 | 7 | 8 |
| **Moyenne** | **8,0** | **7,0** | **7,7** |

Tour 1 (26/11) : 8,0 / 6,7 / 7,3. Aucune note sous 6, chaque moyenne ≥ 7.

## Difficultés et décisions

| # | Difficulté (testeurs) | Décision |
|---|---|---|
| 1 | Impôt à 0 : « 이 계산기가 판단하지 않습니다 » laisse ouverte la question « faut-il déclarer ? » (T1) | non retenu pour ce tour : aucune source lue ne tranche l'obligation de déclarer à impôt nul ; à lire (상증법 시행령, guide 국세청) avant d'écrire quoi que ce soit |
| 2 | Repli « 계산에 쓰는 다른 항목 바꾸기 (예시 값) » : « 예시 값 » fait croire que ce n'est pas pour soi ; épargne (T1), 필요경비 (T3) ratés (T1, T2, T3) | non retenu pour ce tour (libellé de la trame) ; à corriger : sortir 금융재산 et 필요경비 du repli, libellé de repli propre au site |
| 3 | Boutons Oui/Non sans état pressé (« 예시: 예 ») : on ne sait pas si l'exemple compte (배우자 T1, 조정대상지역 T3) | non retenu pour ce tour (comportement voulu de la trame : rien d'enfoncé avant le choix du lecteur) ; défaut de factory noté |
| 4 | Pas de « comment déclarer » concret : 홈택스 absent, « 관할 », « 예정신고 » administratifs, « 판 달 » ambigu (contrat ou 잔금) (T2, T3) | non retenu pour ce tour : 홈택스 et la date de cession (소득세법 §98) non lus ; à lire puis réécrire l'étape suivante |
| 5 | Lien « 나눠 주면 얼마나 줄어드는지 보기 » sous un don déjà reçu : laisse croire qu'on peut encore étaler (T2) | non retenu pour ce tour ; à corriger : libellé « 다음에 또 받을 계획이라면 » |
| 6 | Page 양도세 vide : chiffres d'exemple en noir sans mention « 예: » (le choix 1채 n'est pas fait) ; 증여세 : 970만 d'exemple pris pour le sien (T2, T3) | non retenu pour ce tour ; à corriger : mention d'exemple aussi en attente de choix |
| 7 | Page de confidentialité : l'encadré rassure, mais GDPR, France, IP, « 미국에서 처리 », « (no cookies) » et « 공유 링크 » (absent des outils) inquiètent ensuite (T3) | non retenu pour ce tour ; à corriger : préciser que les journaux d'hébergement ne contiennent pas les montants, « 쿠키 없음 », retirer la phrase sur le lien de partage (vérifiée : aucun outil n'en produit) |
| 8 | Accueil : « 계산하러 가기 » est un petit lien ; délais en règle (« 말일부터 6개월 ») ; 한정승인 / 유류분 sans explication (T1) | non retenu pour ce tour ; à corriger : vrai bouton, exemple de date |
| 9 | Délai dépassé non chiffré ; rien sur le 전세 / prêt familial (T2) | non retenu pour ce tour : contenu fiscal sans source lue |
| 10 | 조정대상지역 demandé alors qu'avec 15 ans d'habitation il ne change rien (T3) | non retenu pour ce tour ; à corriger : `showIf` selon la durée d'habitation (règle déjà dans le moteur) |
| 11 | Détail du résultat encore technique (공제 한도, 과세표준), ~3 écrans entre le dernier champ et le chiffre (T1) | non retenu pour ce tour ; à corriger : détail replié sous la phrase « pourquoi » |
| 12 | Éditeur français, nom anglais (T3) ; texte de page visible sous le menu ouvert (T2) | non retenu pour ce tour ; propre à l'éditeur / capture du menu (dispositif) |

## Ce que le correctif D a réglé (vu par les testeurs)
- Date du décès / du don hors du repli, avec « 신고 마지막 날은 이 날짜로 정해집니다 » ; date du don = aujourd'hui : date limite juste (T1, T2).
- Phrase « 세금이 0원인 이유 … » et 장례비 500만 affiché : comprises (T1).
- Étape suivante sous chaque résultat (T1, T2, T3), 126 jugé concret.
- Confidentialité : l'encadré du haut répond à la question du senior (T3).

## Limites du tour
- Aucun testeur n'a vu les FAQ ouvertes.
- Date limite du 증여세 affichée au 2027-02-28, un dimanche : report au jour ouvré des délais fiscaux non appliqué (source non lue) ; aucun testeur ne l'a relevé.
