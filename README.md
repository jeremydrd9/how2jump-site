# how2jump.com

Site statique Astro de l'app How2Jump (anglais). Rien n'est publié tant que ce dépôt n'est pas poussé sur GitHub.

- `npm run dev` : aperçu local. `npm run build` : contrôle qualité des guides puis construction dans `dist/`.
- `src/lib/dunk.ts` : formules de l'outil et des pages par taille (allonge estimée depuis ANSUR II, cercle à 10 pieds, marge de 6 pouces).
- `src/components/DunkCalc.astro` : l'outil « Can I dunk? ».
- `src/pages/dunk/[height].astro` : pages générées, une par taille de `HEIGHTS`.
- `src/content/guides/*.md` : guides. Chaque chiffre vient d'une source lue, listée dans l'en-tête.
- `scripts/check-content.mjs` : sources dans une liste fermée, promesses interdites, pas de tiret long, 900 mots et 3 liens internes minimum.
- `STRATEGIE-SEO.md` : le plan (demande mesurée, familles de pages, 20 guides, rythme).

Pas encore fait : pages légales (elles restent sur how2dunk.bsrlabs.xyz), mesure d'audience, branchement du domaine.
