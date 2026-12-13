# Hadrien Gayap

[Portfolio bilingue](https://gth-ai.github.io/hadriengayap.github.io/) consacré à la recherche en intelligence artificielle et en bioinformatique, aux projets logiciels et au parcours de Hadrien Gayap.

GitHub Pages publie la racine de la branche `main`. Le site repose sur des fichiers statiques, sans compilation ni service tiers pour les polices.

## Aperçu local

Depuis la racine du dépôt, lancer la commande suivante et ouvrir [l’aperçu](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Mise à jour

- `index.html` présente le profil, une sélection de publications et les projets.
- `research.html` contient le catalogue par ordre chronologique décroissant. Pour ajouter une entrée, reprendre un élément `article` dans `#publications-container` et renseigner `data-year`, `data-type` (`journal`, `conference` ou `workshop`) et, le cas échéant, `data-format`. Le décompte et les années se mettent à jour automatiquement.
- `about.html` regroupe le parcours et le formulaire de contact. Le formulaire ouvre un brouillon dans l’application de courriel du visiteur avec `mailto:`.
- Le texte français est directement dans le HTML. Ajouter la traduction sur le même élément avec `data-en`, ou avec `data-en-label`, `data-en-placeholder` et `data-en-content` pour les attributs. Les titres scientifiques restent dans la langue d’origine.
- `i18n.js` gère la langue et le thème. `script.js` gère la navigation, les filtres, le formulaire et le motif du portrait. `styles.css` définit les deux thèmes et les mises en page. Actualiser les paramètres de version des fichiers modifiés dans les trois pages.
- `assets/` contient le portrait, les illustrations, les icônes et les polices Manrope et DM Sans. Leurs licences OFL sont dans `assets/fonts/`.

## Vérifications avant publication

Tester les trois pages en français et en anglais sur mobile et ordinateur. Vérifier les liens, le menu au clavier, les filtres combinés, leur réinitialisation, les rubriques du parcours et le lien vers le formulaire de contact.
