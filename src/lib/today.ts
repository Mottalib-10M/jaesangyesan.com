/** Jour du build à Séoul (AAAA-MM-JJ), figé au build (astro.config.mjs) : identique serveur et navigateur, sinon erreur d'hydratation #418.
 *  Les composants passent au jour réel après hydratation (mini-etat.ts, RECETTE §17.5). Repli à l'exécution pour vitest. */
export const BUILD_TODAY: string = typeof __BUILD_DAY__ !== 'undefined' ? __BUILD_DAY__
  : new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
