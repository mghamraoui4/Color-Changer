# Interactive Color Changer

Page simple en HTML/CSS/JavaScript : un bouton change la couleur d'une boîte à chaque clic.

## Structure

```
.
├── index.html
├── style.css
└── script.js
```

## Utilisation

Ouvrir `index.html` dans un navigateur, puis cliquer sur « Change Color ».

## Fonctionnement

- `DOMContentLoaded` : le script attend le chargement du DOM.
- `getRandomColor()` : génère un nombre aléatoire entre 0 et 0xFFFFFF, le convertit en hexadécimal et le complète à 6 caractères avec `padStart`.
- Au clic sur `#change-color-btn`, le `backgroundColor` de `#color-box` prend la couleur générée.
