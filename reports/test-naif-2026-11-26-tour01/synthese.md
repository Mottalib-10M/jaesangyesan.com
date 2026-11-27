# Synthèse — tour 1 (2026-11-27), jaesangyesan.com

Version testée : `11f46a8` (code capturé par le passage navigateur du 26/11 à 23 h 51, sortie 0 ; seuls des fichiers de `reports/` ont été commités depuis).
Consigne de l'éditeur : un seul tour, aucune correction après le tour. Chaque ligne porte donc « non retenu pour ce tour » avec la raison ; « à corriger » signale ce qui devrait l'être au prochain passage.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 — 박지영, 45 ans (상속세) | 8 | 6 | 7 |
| 2 — 김민준, 24 ans (증여세) | 8 | 7 | 7 |
| 3 — 이영수, 61 ans (양도세 + confidentialité) | 8 | 7 | 8 |
| **Moyenne** | **8,0** | **6,7** | **7,3** |

Seuil : aucune note sous 6 (tenu), chaque moyenne ≥ 7 (Facilité 6,7 : non tenu). **Tour non validé.**

## Difficultés et décisions

| # | Difficulté (testeurs) | Décision |
|---|---|---|
| 1 | La date clé (돌아가신 날, 받은 날) est rangée dans le repli « 다른 항목 바꾸기 (선택, 예시 값 입력됨) » : sans l'ouvrir, la date limite affichée vient de la date d'exemple, pas de la sienne (T1, T2) | non retenu pour ce tour (consigne : aucune correction) ; à corriger en premier : sortir la date du repli, juste sous les champs principaux, sur 상속세 et 증여세 |
| 2 | Date d'exemple de 증여세 (2026-09-15) déjà passée : la date limite affichée (2026-12-31) n'est pas celle d'un don reçu ce mois-ci (T2) | non retenu pour ce tour ; à corriger : date du jour par défaut, ou mention « 받은 날 기준 » sous la date limite |
| 3 | Libellé du repli « 선택, 예시 값 입력됨 » : compris comme « facultatif, ne pas toucher », fait rater date et frais (T1, T2, T3) | non retenu pour ce tour ; à corriger : libellé qui dit ce qu'il y a dedans et pourquoi l'ouvrir |
| 4 | Le résultat à 0원 ne dit pas s'il faut quand même déclarer (T1) | non retenu pour ce tour ; à corriger après lecture de la source officielle (obligation de déclaration et absence de 가산세 à impôt nul) : aucun texte fiscal ajouté sans source lue |
| 5 | 장례비 : le champ affiche 0, mais 500만 sont déduits sans explication (8억 4,500만 au lieu de 8억 5,000만) (T1) | non retenu pour ce tour ; à corriger : ligne « 장례비 (증빙 없이 인정되는 최소 금액) » dans le détail, aide sous le champ |
| 6 | Jargon du détail du résultat (과세가액, 일괄공제, 과세표준, 산출세액, « 12억 원 초과분, 14.3% ») ; pourquoi 244만 n'est expliqué qu'après (T1, T2, T3) | non retenu pour ce tour ; à corriger : une phrase en clair sous le gros chiffre, intitulés reformulés |
| 7 | Page de confidentialité : commence par GDPR, France, sigles (DPO, IP, CNIL) ; la réponse (« 어떤 서버로도 전송되지 않으며 ») n'arrive qu'au point 2 ; IP et « 미국 » inquiètent ; pas de recours coréen (T3, T2) | non retenu pour ce tour ; à corriger : résumé de deux lignes en tête, phrase disant que les montants ne sont pas dans les journaux d'hébergement ; recours coréen à vérifier sur source officielle avant ajout |
| 8 | « 산 가격 » puis « 실제로 산 기간 » : 산 = acheté ou habité (T3) | non retenu pour ce tour ; à corriger : « 샀던 가격 », « 실제로 살았던 기간 (거주 기간) » |
| 9 | Montants à taper en zéros, pas de lecture « = 14억 원 » sous le champ (T3) | non retenu pour ce tour ; à corriger : lecture en 억/만 sous chaque montant |
| 10 | Accueil : la carte « 먼저 볼 것 » donne des règles (« 말일부터 6개월 ») et un petit lien « 계산하러 가기 » ; FAQ utile tout en bas (T1) | non retenu pour ce tour ; à corriger : vrai bouton, phrase « 날짜를 넣으면 정확한 날짜를 알려 드립니다 » |
| 11 | Pas d'étape suivante après le résultat (où et comment déclarer, 홈택스) (T1, T2) | non retenu pour ce tour ; à corriger après lecture de la source officielle |
| 12 | Résultat de 증여세 invisible au premier écran ; champ 혼인·출산 au premier plan (T2) | non retenu pour ce tour ; à corriger : champ 혼인·출산 dans le repli |
| 13 | « 배우자 » vu depuis l'enfant (T1) ; cas du 보증금 payé par les parents (T2) ; lien « 나눠 주면 » hors sujet pour un don unique (T2) | non retenu pour ce tour ; secondaires, à revoir avec le lot |
| 14 | Confiance : éditeur français (Radif Partners, CNIL) (T2, T3) | non retenu pour ce tour ; propre à l'éditeur, pas un défaut du site ; présentation en une phrase à envisager |

## Limites du tour
- Testeur 3 n'a ouvert que ses captures (12, 13) et l'accueil, pas les 03 à 11 : son avis porte sur son parcours.
- Aucun testeur n'a vu les réponses ouvertes des FAQ (captures « -replis » coupées à 3 écrans).
