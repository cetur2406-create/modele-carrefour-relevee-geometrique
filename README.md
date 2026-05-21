# 📐 Modèle Carrefour - Relevée Géométrique

Application web interactive pour analyser et visualiser les carrefours routiers à partir de relevés géométriques.

## 🎯 Fonctionnalités

### 1. **Import de documents**
- Upload de fichiers PDF ou images JPG/PNG
- Glisser-déposer (drag & drop) supporté
- Traitement automatique des documents

### 2. **Saisie manuelle des données**
- Formulaire intuitif pour entrer les branches et distances
- Ajout/suppression dynamique de branches
- Validation en temps réel

### 3. **Analyse automatique**
- Classification du carrefour (3 branches, 4 branches, giratoire, etc.)
- Calcul des distances totales
- Analyse de la géométrie et symétrie

### 4. **Visualisation graphique**
- Rendu en temps réel du schéma du carrefour
- Cotations précises en mètres
- Grille de référence et axes principaux
- Flèches directionnelles colorées

### 5. **Exportation**
- Téléchargement du schéma en PNG
- Impression du document
- Données structurées en JSON

## 🏗️ Architecture

```
modele-carrefour-relevee-geometrique/
├── index.html              # Interface HTML
├── styles.css              # Feuille de styles
├── carrefour-data.js       # Gestion des données
├── carrefour-analyzer.js   # Analyse et classification
├── carrefour-renderer.js   # Rendu graphique
├── app.js                  # Application principale
└── README.md               # Cette documentation
```

## 📦 Modules

### `carrefour-data.js`
- Classe `CarrefourData` : structure des données
- Modèles prédéfinis (Carrefour 28, 20, 11, 08)
- Classifications et constantes

### `carrefour-analyzer.js`
- Classe `CarrefourAnalyzer` : analyse et classification
- Validation des données
- Calcul des statistiques géométriques

### `carrefour-renderer.js`
- Classe `CarrefourRenderer` : rendu Canvas
- Dessin des branches avec cotations
- Export PNG et impression

### `app.js`
- Classe `CarrefourApp` : orchestration de l'application
- Gestion des événements
- Interface utilisateur

## 🚀 Utilisation

### Option 1 : Saisie manuelle
1. Entrez le **nom du carrefour**
2. Sélectionnez le **type** (auto-détection ou manuel)
3. Ajoutez les **branches** avec leurs distances
4. Cliquez sur **"Analyser et générer le schéma"**

### Option 2 : Upload de document
1. Glissez-déposez votre **PDF ou image**
2. Les données sont extraites automatiquement
3. Le schéma est généré

## 📊 Types de carrefours supportés

| Type | Description | Icône |
|------|-------------|-------|
| 3 branches | Carrefour en T | 🔀 |
| 4 branches | Carrefour en Croix | ✖️ |
| Giratoire | Rond-point circulaire | ⭕ |
| 5+ branches | Carrefour complexe | 🔷 |

## 🎨 Spécifications visuelles

### Échelle
- 1 mètre = 20 pixels (ajustable)
- Grille de référence 1m × 1m
- Axes principaux en tiretés

### Cotations
- Lignes de dimension rouges
- Distances en mètres avec décimales
- Flèches directionnelles colorées

### Couleurs
- Routes : gris foncé (#34495e)
- Intersection : selon le type
- Cotations : rouge (#e74c3c)
- Grille : gris clair (#ecf0f1)

## 📈 Données analysées

Pour chaque carrefour, l'application calcule :
- **Classification** : type de carrefour
- **Nombre de branches** : quantité d'accès
- **Distance totale** : somme des distances
- **Distance moyenne** : moyenne par branche
- **Uniformité** : régularité du carrefour
- **Symétrie** : équilibre géométrique

## 💾 Export des données

Les données peuvent être exportées en JSON :

```json
{
  "name": "Carrefour 28",
  "type": "4branches",
  "branchCount": 4,
  "totalDistance": 13.2,
  "branches": [
    {
      "id": 1234567890,
      "number": 1,
      "direction": "N",
      "customName": "Nord",
      "distance": 4.0,
      "angle": "0.0"
    }
  ]
}
```

## 🔧 Configuration

### Ajuster l'échelle
Modifiez la variable dans `carrefour-renderer.js` :
```javascript
this.scaleFactor = 20; // pixels par mètre
```

### Modifier les couleurs
Éditez les variables CSS dans `styles.css` :
```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --accent-color: #e74c3c;
}
```

## 📋 Modèles prédéfinis

### Carrefour 28 (4 branches)
- Nord : 4.0 m
- Est : 3.1 m
- Sud : 3.1 m
- Ouest : 4.0 m

### Carrefour 20 (Giratoire)
- Nord : 8.0 m
- Est : 8.0 m
- Sud : 8.0 m
- Ouest : 8.0 m

### Carrefour 11 (4 branches inégales)
- Nord : 6.0 m
- Est : 12.0 m
- Sud : 9.0 m
- Ouest : 9.0 m

### Carrefour 08 (3 branches)
- Nord : 9.0 m
- Est : 6.0 m
- Ouest : 6.0 m

## 🌐 Compatibilité navigateur

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## 📝 Notes techniques

- **Canvas HTML5** pour le rendu graphique
- **JavaScript Vanilla** (pas de dépendances externes)
- **Responsive Design** pour tous les appareils
- **Drag & Drop API** pour les uploads

## 📄 Licence

© 2026 - Modèle Carrefour | Relevée Géométrique

## 🤝 Contribution

Les contributions sont bienvenues ! Veuillez :
1. Fork le repository
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📧 Support

Pour toute question ou problème, consultez la documentation ou contactez l'équipe de développement.

---

**Version 1.0** | 📅 Mai 2026
