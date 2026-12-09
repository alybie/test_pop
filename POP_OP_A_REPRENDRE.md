# Pop’Op — points à reprendre

Fichier de suivi pour les prochaines sessions de développement.

## Interface principale — XP et pièces
- [ ] Séparer visuellement les deux progressions :
  - **XP du profil joueur** : afficher le niveau du profil et sa barre dans l’en-tête principal.
  - **XP du Pop’Op** : conserver son niveau dans le bouton/encadré violet qui affiche son nom (`Nv. …` au-dessus du nom).
- [ ] Réafficher le solde de **pièces** dans l’en-tête, à côté de la progression du profil, avec une petite icône et `save.coins`.
- [ ] Ne pas modifier le fonctionnement économique ni les gains/dépenses de pièces : il s’agit uniquement de rétablir leur affichage.
- [ ] Garder une présentation compacte et harmonieuse, sans ajouter une deuxième barre de progression.

## Sommeil — réveil conditionné par l’énergie
- [ ] Corriger le comportement de l’action **Dormir** : le Pop’Op ne doit pas se réveiller automatiquement si sa jauge d’énergie n’est pas encore à 100 %.
- [ ] Le réveil doit être déclenché lorsque l’énergie atteint son maximum.
- [ ] Vérifier ce qui provoque actuellement le réveil (durée fixe, minuterie, état `sleeping`, mise à jour de la jauge) avant de modifier le code.
- [ ] Vérifier aussi les cas limites : énergie déjà pleine au début du sommeil, énergie qui atteint 100 %, et sortie/rechargement de la page pendant le sommeil.

## Contexte technique
- Projet : `E:\Auto-entrepreneur_MDesygn\popop_new`
- Interface : `src\components\popop\Game.tsx`
- Moteur : `src\lib\popop-engine.ts`
- La progression du profil existe déjà (`save.profileXp`, `profileLevel`, `levelFromProfileXp`).
- La progression du compagnon reste basée sur `save.xp` et `level`.
- Le solde de pièces existe déjà dans `save.coins`.
- Les changements d’affichage XP/pièces sont à faire sans toucher aux règles de progression ou à l’économie.

## État au moment de la note
- Le niveau du Pop’Op a été placé au-dessus de son nom dans le bouton violet.
- L’import de `levelFromProfileXp` a été ajouté et le build est passé.
- La barre de l’en-tête affiche encore l’ancien niveau (`level`) et l’ancienne progression (`xpInLevel`) : la bascule vers le profil reste à faire.
- Le solde de pièces n’est pas encore réaffiché dans l’en-tête.
