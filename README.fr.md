# Interface arabe pour DeepSeek Harness

[![npm version](https://img.shields.io/npm/v/dsh-arabic-rtl.svg)](https://www.npmjs.com/package/dsh-arabic-rtl)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[English](README.md) | [简体中文](README.zh-CN.md) | Français | [العربية](README.ar.md)

Ajoute l'arabe (`العربية`) à la liste des langues de l'interface Web de DeepSeek Harness, traduit l'interface client intégrée et applique une mise en page de droite à gauche (RTL) lorsque l'arabe est sélectionné.

## Fonctionnalités

- Ajoute `العربية` dans **Settings → General → Language**.
- Traduit 88 espaces de noms de locale client intégrés (5 399 entrées) extraits de DeepSeek Harness 0.3.0-rc.3.
- Applique la mise en page RTL uniquement lorsque l'arabe est la langue active :
  - déplace la barre latérale de navigation à droite ;
  - inverse le panneau de session secondaire (fichiers, terminal, etc.) vers la gauche ;
  - dispose en RTL le composeur, la zone de conversation et la navigation ;
  - ouvre le tiroir latéral des petits écrans depuis la droite.
- Conserve le code, le terminal, les diffs et les résultats de lecture de fichiers de gauche à droite afin de ne pas inverser le contenu technique.
- Laisse les brouillons, le contenu des conversations, les titres de session/espace de travail et les résumés de raisonnement choisir leur propre direction : l'arabe reste en RTL, tandis que le chinois, le français et l'anglais restent en LTR avec une ponctuation correcte.
- Corrige le placement des menus contextuels ancrés en RTL, notamment le sélecteur de modèle et d'effort de réflexion, le menu de langue des paramètres et les sous-menus.
- Rétablit immédiatement la mise en page par défaut de l'hôte lorsqu'une autre langue est sélectionnée. Le plugin reste activé pour que l'arabe reste disponible dans la liste des langues.

## Captures d'écran

### Interface arabe avec la barre latérale à droite

![Interface arabe avec la barre latérale de navigation à droite](assets/screenshot-1.png)

### Sélecteur de langue avec l'arabe sélectionné

![Sélecteur de langue des paramètres avec l'arabe sélectionné](assets/screenshot-2.png)

### Sélecteur de modèle et d'effort de réflexion au-dessus de son déclencheur

![Menu du modèle et de l'effort de réflexion placé au-dessus de son déclencheur en RTL](assets/screenshot-3.png)

## Prérequis

- Un profil Web de DeepSeek Harness disposant du service de locale client.
- Testé avec les versions non alpha de DeepSeek Harness : `0.2.2-rc.4`,
  `0.2.2-rc.5`, `0.3.0-rc.1` à `0.3.0-rc.4`, et `0.4.0-rc.1`.
- Les versions alpha (`0.2.3-alpha.*`, `0.3.0-alpha.1` et `0.4.0-alpha.*`) ne
  sont pas prises en charge ; `engines.dsh` vaut
  `>=0.2.2-rc.4 <0.2.3-0 || >=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`.
- Aucune dépendance d'exécution. Le bundle navigateur est préconstruit.

## Installation

### npm (recommandé)

```bash
dsh plugin --profile web add dsh-arabic-rtl
```

Pour installer explicitement une version tout juste publiée :

```bash
dsh plugin --profile web add dsh-arabic-rtl@0.3.5
```

### Archive GitHub Release

```bash
dsh plugin --profile web add https://github.com/jackeyhooy/dsh-arabic-rtl/releases/download/v0.3.5/dsh-arabic-rtl-0.3.5.tgz
```

### Source GitHub

```bash
dsh plugin --profile web add github:jackeyhooy/dsh-arabic-rtl#v0.3.5
```

Après l'installation, vérifiez que le plugin est activé dans la page **Plugins** et actualisez l'onglet si l'option de langue n'apparaît pas encore.

## Utilisation

1. Ouvrez **Settings → General → Language**.
2. Sélectionnez `العربية`.
3. L'interface passe en arabe et la mise en page devient RTL.

Le choix du chinois, de l'anglais ou d'une autre langue rétablit immédiatement la mise en page normale de l'hôte. Le plugin reste activé, ce qui permet de choisir de nouveau l'arabe à tout moment. Pour retirer l'option arabe et les dictionnaires, désactivez **Arabic interface / 阿拉伯语界面** dans la page **Plugins**.

## Comportement RTL et limites

- Les textes arabes constituent une base de traduction automatique et n'ont pas été entièrement relus par des traducteurs humains. Certaines descriptions longues de paramètres peuvent encore nécessiter une révision.
- Les dictionnaires sont basés sur DeepSeek Harness `0.3.0-rc.3`. Les clés ajoutées
  dans les versions ultérieures, ou présentes uniquement dans les anciennes
  versions candidates `0.2.2`, reviennent à l'anglais.
- Les messages générés par le modèle, le contenu des pièces jointes, la sortie de ligne de commande et les textes privés des plugins tiers ne sont pas traduits.
- `dsh-skill-harbor` fournit ses propres dictionnaires (sans arabe) et choisit
  sa langue à partir de `<html lang>`, et non du service de locale de DSH.
  Lorsque l'arabe est actif, le plugin expose donc `fr` via la propriété
  `document.documentElement.lang` pour qu'il retombe sur le français ; le
  véritable attribut `lang` reste `ar`. Un arabe natif dans Harbor exige
  d'ajouter un dictionnaire arabe à Harbor lui-même. Un court avis dans le
  panneau Harbor explique ce repli lorsque l'arabe est actif.
- Quelques composants tiers qui codent en dur des styles physiques `left`/`right` peuvent encore nécessiter leur propre adaptation RTL.
- Les poignées de redimensionnement de la barre latérale et du panneau droit sont masquées en RTL, car l'hôte calcule les positions de glissement en coordonnées physiques. L'ouverture et la fermeture de la barre latérale restent disponibles, et les largeurs restent enregistrées par l'hôte.
- La préférence de langue est un réglage DSH partagé par le profil.

## Développement

```bash
node scripts/build-client.mjs
```

`client.template.js` contient la logique du plugin et les styles RTL. `i18n/ar.json` contient les dictionnaires arabes. Le script de construction incorpore les dictionnaires dans le fichier généré `client.js` et vérifie que l'identifiant du module client correspond au nom du paquet dans `package.json`.

`npm pack` exécute aussi la construction via le script `prepack`. Utilisez `npm pack --dry-run` pour inspecter la liste des fichiers empaquetés.

## Mainteneurs

- [jackeyhooy](https://github.com/jackeyhooy)

## Contributeurs

- [SKY-FOX007](https://github.com/SKY-FOX007)
- [llysc-ysykr](https://github.com/llysc-ysykr)

## Licence et crédits

Ce projet est publié sous licence MIT ; voir [LICENSE](LICENSE). Les dictionnaires arabes sont dérivés des dictionnaires de locale client intégrés de DeepSeek Harness ; voir [NOTICE.md](NOTICE.md) pour l'attribution en amont.
