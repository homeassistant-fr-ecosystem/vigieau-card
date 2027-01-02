# Vigieau Card

<!-- ha-marketplace:exclude-start -->
[![HACS](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/homeassistant-fr-ecosystem/vigieau-card)
[![Version](https://img.shields.io/badge/version-1.0.1-blue.svg)](https://github.com/homeassistant-fr-ecosystem/vigieau-card/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/homeassistant-fr-ecosystem/vigieau-card/blob/main/LICENSE)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2024.8%2B-blue.svg)](https://www.home-assistant.io/)
<!-- ha-marketplace:exclude-end -->

Une carte Lovelace personnalisée pour Home Assistant affichant les données de restriction d'eau (sécheresse) françaises de l'intégration [kamaradclimber/vigieau](https://github.com/kamaradclimber/vigieau).

<p align="center">
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=homeassistant-fr-ecosystem&repository=vigieau-card&category=plugin">
    <img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Add to Home Assistant" />
  </a>
</p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a <a href="https://github.com/homeassistant-fr-ecosystem/vigieau-card">star on GitHub ⭐</a><br>

![Vigieau Card](logo.png)

## Aperçu

La carte affiche le niveau d'alerte actuel (avec code couleur), la liste des restrictions par catégorie d'usage, et une barre de progression du niveau d'alerte. Elle s'intègre nativement à l'éditeur d'interface de Home Assistant.

## Fonctionnalités

- 🚨 **Niveau d'alerte** : affichage coloré du niveau actuel (vert / jaune / orange / rouge) avec son numéro sur l'échelle 0 à 4
- 💧 **Grille de restrictions** : toutes les catégories d'usage avec bordures colorées
- 🔢 **Compteur de restrictions actives** : nombre de catégories d'usage en restriction parmi les entités configurées (indépendant du niveau d'alerte global)
- 📊 **Barre de progression** : niveau d'alerte sur une échelle 0 à 4
- 👆 **Actions au clic et au clavier** : ouvre la fenêtre « Plus d'infos » de Home Assistant (clic ou Entrée/Espace)
- 📱 **Responsive** : fonctionne sur mobile et desktop
- 🇫🇷🇬🇧 **Traductions** : français et anglais intégrés
- ⚙️ **Éditeur UI** : configuration visuelle complète dans Home Assistant
- 📐 **Taille compacte** : affichage réduit pour les petits tableaux de bord
- 🔍 **Filtre** : masque les catégories sans restriction active

## Captures d'écran

| Thème clair | Thème sombre |
|:---:|:---:|
| <img src="https://raw.githubusercontent.com/homeassistant-fr-ecosystem/vigieau-card/main/screenshots/vigieau-card.light.png" alt="Vigieau Card - thème clair" width="400"> | <img src="https://raw.githubusercontent.com/homeassistant-fr-ecosystem/vigieau-card/main/screenshots/vigieau-card.dark.png" alt="Vigieau Card - thème sombre" width="400"> |

## Prérequis

- Home Assistant 2024.8 ou plus récent
- L'intégration [vigieau](https://github.com/kamaradclimber/vigieau) installée et configurée pour votre commune, avec au moins une entité créée (niveau d'alerte ou restrictions)

## Installation

### HACS (recommandé)

Cliquez sur le bouton ci-dessus pour ajouter le dépôt, puis :

1. Dans HACS, allez dans **Frontend**
2. Cliquez sur le menu (trois points) en haut à droite
3. Sélectionnez **Dépôts personnalisés**
4. Ajoutez l'URL de ce dépôt et choisissez la catégorie **Lovelace**
5. Cliquez sur **Installer**
6. Rafraîchissez votre navigateur

### Installation manuelle

1. Construisez la carte :
   ```bash
   cd vigieau-card
   npm install
   npm run build
   ```
2. Copiez `dist/vigieau-card.js` dans le dossier `www/` de votre configuration Home Assistant, par exemple `<config>/www/community/vigieau-card/`
3. Ajoutez la carte aux ressources Lovelace :

```yaml
url: /local/community/vigieau-card/vigieau-card.js
type: module
```

4. Videz le cache de votre navigateur et rafraîchissez la page.

## Ajout au tableau de bord

### Éditeur visuel UI (recommandé)

1. Allez sur votre tableau de bord
2. Cliquez sur le menu ⋮ → « Modifier le tableau de bord »
3. Cliquez sur **+ AJOUTER UNE CARTE**
4. Descendez dans la section « Personnalisé » et sélectionnez **Vigieau Card**
5. Remplissez la configuration :
   - **Code ville / slug** (optionnel) : code INSEE ou slug de la ville (ex. `35322` ou `thorigne_fouillard`). Génère automatiquement les entités si elles ne sont pas saisies.
   - **Entité niveau d'alerte** : sélectionnez le sensor de niveau d'alerte (ex. `sensor.alert_level_in_thorigne_fouillard`)
   - **Entité niveau numérique** (optionnel) : sélectionnez le sensor numérique (ex. `sensor.alert_level_numeric_thorigne_fouillard`)
   - **Entités de restrictions** : sélectionnez un ou plusieurs sensors de restrictions (ex. `sensor.alimentation_des_fontaines_restrictions_thorigne_fouillard`)
   - Options d'affichage selon vos besoins
6. Cliquez sur **ENREGISTRER**

## Configuration

### Configuration de base

```yaml
type: custom:vigieau-card
alert_level_entity: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard
restriction_entities:
  - sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_vegetable_garden_watering_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_lawn_watering_restrictions_in_thorigne_fouillard
show_alert_level: true
show_restrictions: true
show_progress: false
```

### Configuration complète (avec toutes les options)

```yaml
type: custom:vigieau-card
city_code: 35322
alert_level_entity: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard
alert_level_numeric_entity: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard_numeric
restriction_entities:
  - sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_vegetable_garden_watering_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_pelouses_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_lavage_des_vehicules_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_piscines_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_voiries_trottoirs_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_toitures_facades_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_plans_deau_restrictions_in_thorigne_fouillard
  - binary_sensor.outdoor_vigieau_thorigne_fouillard_aep_fountain_supply_allowed_in_thorigne_fouillard
  - binary_sensor.outdoor_vigieau_thorigne_fouillard_aep_lawn_watering_allowed_in_thorigne_fouillard
show_alert_level: true
show_restrictions: true
show_progress: false
compact: false
hide_no_restriction: false
```

### Référence des options

| Nom | Type | Défaut | Éditable en UI | Description |
|-----|------|--------|:---:|-------------|
| `type` | string | **Requis** | Non | `custom:vigieau-card` |
| `city_code` | string | — | Oui | Code INSEE ou slug de la ville (génère automatiquement les entity IDs) |
| `alert_level_entity` | string | — | Oui | Entity ID du sensor de niveau d'alerte |
| `alert_level_numeric_entity` | string | — | Oui | Entity ID du sensor de niveau numérique 0-4 (optionnel) |
| `restriction_entities` | string[] | — | Oui | Liste des Entity ID des sensors de restrictions |
| `show_alert_level` | boolean | `true` | Oui | Affiche la bannière de niveau d'alerte |
| `show_restrictions` | boolean | `true` | Oui | Affiche la grille des restrictions par catégorie |
| `show_progress` | boolean | `false` | Oui | Affiche la barre de progression numérique (0-4) |
| `compact` | boolean | `false` | Oui | Affiche la carte en taille compacte (padding réduit) |
| `hide_no_restriction` | boolean | `false` | Oui | Masque les catégories sans restriction active (niveau « aucune restriction » / « vigilance ») |
| `sort` | string | `severity` | Oui | Tri des restrictions : `config` (ordre de config), `alpha` (alphabétique), `severity` (par sévérité) |

### Entités requises

La carte utilise les entités créées par l'intégration [kamaradclimber/vigieau](https://github.com/kamaradclimber/vigieau) pour votre commune. Sélectionnez-les explicitement dans l'éditeur de carte :

- **Niveau d'alerte** : `sensor.outdoor_vigieau_{ville}_aep_alert_level_in_{ville}` (ex. `sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard`)
- **Niveau numérique** : `sensor.outdoor_vigieau_{ville}_aep_alert_level_in_{ville}_numeric` (optionnel)
- **Restrictions par catégorie (sensors)** : `sensor.vigieau_aep_{categorie}_restrictions_in_{ville}`
- **Restrictions par catégorie (binary sensors)** : `binary_sensor.outdoor_vigieau_{ville}_aep_{categorie}_allowed_in_{ville}`

Catégories supportées :
`fountain_supply`, `lawn_watering`, `pool_draining_and_filling`, `vegetable_garden_watering`,
`vehicle_washing`, `animal_use`, `canal_water_withdrawal`, `golf_course_watering`,
`market_gardening_and_crops`, `pond_filling_draining`, `river_navigation`, `river_works`,
`road_and_pavement_watering`, `roof_and_facade_washing`, `specific_restriction`,
`tree_and_plant_watering`, `watercraft_washing`.

Ces entités sont créées automatiquement par l'intégration vigieau pour votre commune. Vous les trouverez dans **Paramètres** → **Appareils et services** → **Entités**.

### Exemples d'utilisation

#### Ville unique (Thorigne-Fouillard)

```yaml
type: custom:vigieau-card
alert_level_entity: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard
restriction_entities:
  - sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_vegetable_garden_watering_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_lawn_watering_restrictions_in_thorigne_fouillard
show_alert_level: true
show_restrictions: true
show_progress: false
```

#### Vue compacte (niveau d'alerte seulement)

```yaml
type: custom:vigieau-card
alert_level_entity: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard
show_restrictions: false
show_progress: false
compact: true
```

#### Vue complète (avec niveau numérique et horodatage)

```yaml
type: custom:vigieau-card
alert_level_entity: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard
alert_level_numeric_entity: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard_numeric
restriction_entities:
  - sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_vegetable_garden_watering_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_pelouses_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_lavage_des_vehicules_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_piscines_restrictions_in_thorigne_fouillard
show_alert_level: true
show_restrictions: true
show_progress: true
```

#### Filtrer uniquement les restrictions actives

```yaml
type: custom:vigieau-card
alert_level_entity: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard
restriction_entities:
  - sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_vegetable_garden_watering_restrictions_in_thorigne_fouillard
  - sensor.vigieau_aep_pelouses_restrictions_in_thorigne_fouillard
hide_no_restriction: true
```

## Comment ça marche

La carte écoute les changements d'état des entités que vous configurez dans l'éditeur UI ou en YAML. À chaque mise à jour d'une entité de niveau d'alerte ou de restriction, la carte se réaffiche automatiquement :

- Si une entité est **indisponible** ou a un **état inconnu**, la carte affiche une couleur grise pour cette catégorie en attendant le retour du service vigieau.
- Si un `entity ID` configuré n'existe pas dans Home Assistant, la carte affiche un état visuel d'erreur (icône et texte grisés) pour vous signaler le problème.
- Le bouton de rafraîchissement (icône circulaire) de la carte permet de relancer la lecture des états après avoir corrigé la configuration.

## Dépannage

### La carte est vide ou affiche « Veuillez configurer les entités »

Vérifiez qu'au moins une entité est configurée (niveau d'alerte ou restrictions). Si vous utilisez le `city_code`, assurez-vous que les entités correspondantes existent dans Home Assistant.

### Une entité affiche « Entité indisponible » ou « État inconnu »

L'entité existe mais n'a pas d'état valide pour le moment. Cela peut arriver si le service vigieau est temporairement indisponible ou si l'intégration n'a pas encore récupéré les données. La carte affiche une couleur grise dans ce cas.

### Une entité affiche « Entité introuvable »

L'entity ID configuré n'existe pas dans Home Assistant. Vérifiez l'orthographe de l'entity ID dans l'éditeur de carte et assurez-vous que l'intégration vigieau a créé l'entité. Vous pouvez utiliser le bouton de rafraîchissement (icône circulaire) de la carte pour relancer la lecture des états après avoir corrigé la configuration.

### Une restriction ne s'affiche pas

Vérifiez que l'entity ID est correct et que l'entité existe dans **Paramètres** → **Appareils et services** → **Entités**. Si vous utilisez `hide_no_restriction: true`, les catégories au niveau « aucune restriction » ou « vigilance » sont masquées.

### Une entité affiche « Entité introuvable » avec un fond grisé

L'entity ID configuré n'existe pas dans Home Assistant. La carte l'affiche maintenant avec un état visuel d'erreur (icône et texte grisés) au lieu de la masquer, pour vous signaler le problème. Vérifiez l'orthographe de l'entity ID dans l'éditeur de carte et assurez-vous que l'intégration vigieau a créé l'entité. Vous pouvez utiliser le bouton de rafraîchissement (icône circulaire) de la carte pour relancer la lecture des états après avoir corrigé la configuration.

### La carte ne se met pas à jour

Vérifiez que l'entité configurée change bien d'état dans Home Assistant. La carte réagit aux changements d'état des entités configurées.

## Traductions

Les textes de la carte suivent la langue de Home Assistant. Actuellement supportés :

| Langue | Code |
|--------|------|
| Français | `fr` |
| Anglais | `en` |

Contributions pour d'autres langues bienvenues !

## Développement

```bash
# Installer les dépendances
npm install

# Construire la carte
npm run build

# Linter
npm run lint

# Vérifier les types TypeScript
npm run typecheck

# Exécuter les tests
npm test

# Reconstruire à la volée pendant le développement
npm run watch
```

### Release

1. Bump `version` dans `package.json` et exécuter `npm install` pour que `package-lock.json` suive
2. Ajouter une section `## <version> - <date>` en tête de [CHANGELOG.md](./CHANGELOG.md)
3. Merger sur `main`, puis lancer le workflow **Release** manuellement

## Crédits

Les données de restriction d'eau proviennent de l'intégration [vigieau](https://github.com/kamaradclimber/vigieau) de kamaradclimber. Ce projet n'est pas affilié à ni endorsed par cette intégration.

## Licence

[MIT](https://github.com/homeassistant-fr-ecosystem/vigieau-card/blob/main/LICENSE)

## Support

Et n'hésitez pas à mettre une ⭐ sur le dépôt !
