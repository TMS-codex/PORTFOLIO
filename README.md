# Thomas Cambron — Portfolio

> Étudiant en commerce, en alternance chez Safran Aerosystems jusqu'en août 2026.
> Recherche **alternance de 2 ans** pour le Master Ingénieur d'Affaires (SupDeV — CCI Paris) à partir de septembre 2026.

Portfolio personnel bilingue **FR/EN**, avec mode **clair/sombre**, vue compacte/détaillée des expériences, et tabs sur les compétences.

---

## 📁 Structure des fichiers

```
portfolio/
├── index.html      → Structure HTML (sémantique, bilingue FR/EN)
├── styles.css      → Styles complets (variables thème, animations, responsive)
├── script.js       → Toggles (thème, langue, vue, tabs) + scroll reveal
└── README.md       → Ce fichier
```

**3 fichiers, zéro dépendance, zéro build.** Double-clique sur `index.html`, ça marche.

---

## ✨ Ce qu'il y a dans cette version

### Toggles dynamiques
- **🌗 Mode clair / sombre** — Bouton en haut à droite. Détecte la préférence système au premier chargement, puis mémorise ton choix dans `localStorage`.
- **🇫🇷 / 🇬🇧 FR / EN** — Toggle de langue. Tout le contenu est traduit, le choix est mémorisé.
- **👁️ Vue rapide / détaillée** — Au-dessus des expériences. Vue rapide = résumé d'une ligne. Vue détaillée = bullets, soft skills développés et tags qui se déploient.
- **🏷️ Tabs compétences** — `Tout` / `Hard skills` / `Outils` / `Langues` / `Soft skills`. Les barres de progression se rejouent à chaque changement de tab.

### Sections
1. **Hero** — Présentation, statut, CTAs
2. **À propos** — Texte + carte infos pratiques (localisation, recherche, domaines, langues, permis)
3. **Expériences** — Safran (alternance), EuroCave (alternance 2 ans), BMW (stage)
4. **Formation** — Master Ingénieur d'Affaires (admis), Bachelor SupDeV, BTS MCO, Bac Jacques Monod
5. **Compétences** — Hard skills, outils, langues (CECRL), soft skills — barres de niveau filtrables
6. **À côté du boulot** — Moto, cultures asiatiques, voyage, jeux vidéo & pop culture, savoir-faire
7. **Contact** — Email, téléphone, LinkedIn

---

## ⚠️ À personnaliser AVANT mise en ligne

Dans `index.html`, cherche-remplace les valeurs placeholder :

| À remplacer | Valeur actuelle |
|---|---|
| Lien LinkedIn | `https://linkedin.com` → ton vrai profil (`https://www.linkedin.com/in/...`) |

L'email (`thomascambron18@gmail.com`) et le téléphone (`06 47 23 81 83`) sont déjà bons. Vérifie quand même qu'ils sont corrects avant publication.

---

## 🚀 Mise en ligne sur GitHub Pages

### Méthode simple — Interface web GitHub (5 minutes, zéro ligne de commande)

1. **Crée le repo**
   - [github.com/new](https://github.com/new)
   - Nom **exact** : `<ton-username>.github.io` (ex : si ton pseudo est `thomascambron`, le repo s'appelle `thomascambron.github.io`)
   - Coche **Public**
   - Coche **Add a README file**
   - Clique **Create repository**

2. **Upload les fichiers**
   - Dans le repo : **Add file** → **Upload files**
   - Glisse-dépose `index.html`, `styles.css`, `script.js`
   - Message de commit : `Initial portfolio upload`
   - Clique **Commit changes**

3. **Active GitHub Pages**
   - Onglet **Settings** → menu de gauche **Pages**
   - Source : **Deploy from a branch** → Branch **main** → Folder **/ (root)** → **Save**

4. **Attends 1-2 minutes** — Ton site sera en ligne sur :
   `https://<ton-username>.github.io/`

### Méthode ligne de commande (Git)

```bash
git init
git add .
git commit -m "Initial portfolio upload"
git branch -M main
git remote add origin https://github.com/<ton-username>/<ton-username>.github.io.git
git push -u origin main
```

Puis active Pages dans Settings → Pages comme à l'étape 3.

### Mises à jour ultérieures

- **Via interface web** : édite directement les fichiers dans GitHub (icône crayon ✏️)
- **Via Git** : `git add . && git commit -m "Update" && git push`

---

## 🌐 Ajouter un domaine personnalisé (optionnel)

Si tu as un domaine (ex : `thomascambron.fr`) :

1. Chez ton registrar, ajoute un **CNAME** : `www` → `<ton-username>.github.io`
2. Pour la racine, ajoute 4 enregistrements **A** :
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Sur GitHub : Settings → Pages → **Custom domain** → entre ton domaine → coche **Enforce HTTPS**

---

## 🎨 Importer dans Figma (pour redesigner)

Figma n'a pas d'import HTML natif. Le plus efficace :

1. **Mets le portfolio en ligne** d'abord (GitHub Pages comme ci-dessus, ou [Netlify Drop](https://app.netlify.com/drop) pour aller vite)
2. **Installe le plugin** [`html.to.design`](https://www.figma.com/community/plugin/1159123024924461424/html-to-design-by-divriots) dans Figma
3. **Lance le plugin** dans un nouveau fichier Figma Design
4. **Colle l'URL** de ton portfolio en ligne
5. Choisis la viewport (Desktop 1440px / Mobile 375px) → **Import**

Tu obtiens des calques entièrement éditables (texte, frames, couleurs, structure).

---

## ✏️ Comment modifier le contenu

| Tu veux changer… | Va dans… |
|---|---|
| Un texte (titre, paragraphe) | `index.html` — cherche le texte en FR ou EN |
| Une couleur | `styles.css` — bloc `:root` (dark) ou `[data-theme="light"]` |
| La police | `index.html` — balise `<link>` Google Fonts + `styles.css` |
| Un toggle | `script.js` — sections numérotées (1 à 6) |
| Le niveau d'une compétence | `index.html` — attribut `style="--w:0.85"` (= 85%) sur le `.skill-item` |
| Une expérience | `index.html` — bloc `<article class="exp-card">` |
| Un soft skill d'expérience | `index.html` — bloc `<div class="exp-soft">` dans la carte |

### Variables de couleurs (dans `styles.css`)

**Mode sombre** (par défaut) :
```css
:root {
  --bg: #0f1419;        /* Fond principal */
  --bg-alt: #161c24;    /* Sections alternées */
  --bg-card: #1c242e;   /* Cartes */
  --text: #ecedee;      /* Texte principal */
  --gold: #e8c97a;      /* Accent doré (chiffres, badges) */
  --terra: #d97757;     /* Accent terracotta (CTAs, hover) */
}
```

**Mode clair** :
```css
[data-theme="light"] {
  --bg: #fcfaf6;
  --bg-alt: #f4eee2;
  --bg-card: #ffffff;
  --text: #1a2230;
  --gold: #b8902f;
  --terra: #b85a3d;
}
```

### Niveaux de compétences (`--w` dans le HTML)

Le niveau d'une compétence est déterminé par la valeur `--w` de 0 à 1 :

| Valeur | Affichage barre | Suggestion label |
|---|---|---|
| `1.0` | 100% rempli | Natif / Expert |
| `0.85 — 0.9` | ~85-90% | Très fort / Avancé |
| `0.7 — 0.8` | ~70-80% | Confirmé / C1 |
| `0.5 — 0.6` | ~50-60% | Intermédiaire / B1-B2 |
| `0.2 — 0.4` | ~20-40% | En apprentissage / A1-A2 |

---

## 🧪 Tester en local

**Méthode rapide :** double-clique sur `index.html` → ça s'ouvre dans le navigateur.

**Avec un mini-serveur** (recommandé si certaines fonctionnalités buguent en `file://`) :

```bash
# Si Python est installé
cd dossier-portfolio
python3 -m http.server 8000
# Puis ouvre http://localhost:8000
```

---

## 📋 Checklist avant publication

- [ ] Lien LinkedIn remplacé par le vrai profil
- [ ] Email vérifié : `thomascambron18@gmail.com`
- [ ] Téléphone vérifié : `06 47 23 81 83`
- [ ] Toggle FR ↔ EN testé sur toutes les sections
- [ ] Toggle Light ↔ Dark testé (sections lisibles dans les deux modes)
- [ ] Toggle Vue rapide ↔ détaillée testé sur les expériences
- [ ] Tabs des compétences testés (Tout / Hard skills / Outils / Langues / Soft skills)
- [ ] Ouvert sur mobile (test responsive < 800px)
- [ ] Demandé à un proche d'ouvrir l'URL pour valider

---

## 🔧 Crédits techniques

- **Polices** : [Fraunces](https://fonts.google.com/specimen/Fraunces) (display) · [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (mono) — Google Fonts
- **Animations** : CSS pur (`@keyframes`, transitions) + `IntersectionObserver` pour le scroll reveal
- **Persistance** : `localStorage` pour mémoriser le thème et la langue
- **Aucune dépendance** : pas de framework, pas de build, juste HTML/CSS/JS natif

---

© 2026 Thomas Cambron — *Étudiant en commerce, ouvert aux opportunités d'alternance.*
