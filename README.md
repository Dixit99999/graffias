# Graffias — Site Officiel (`graffias.fr`)

Site vitrine officiel de **Graffias** (création de sites web clés en main et d'outils métier simples pour les artisans et professionnels du terrain, basé à Rodez en Aveyron).

Architecture **100 % statique ultra-légère** (`index.html` + `config.js`), sans étape de compilation (*zéro build*), déployable instantanément sur **Vercel** ou **GitHub Pages**.

---

## Comment personnaliser les textes et les liens de démo ?

Tout se passe dans un seul fichier : **`config.js`**.

1. Ouvrez `config.js` dans votre éditeur (ou directement depuis l'interface web de GitHub).
2. Modifiez les textes souhaités :
   - **`hero`** : badge, titre principal, sous-titre et boutons d'action.
   - **`offersSection`** : cartes d'offres, arguments à puces et tarifs.
   - **`demosSection.items`** : liste de vos démonstrations interactives (titre, badge, description, URL `url`, nom de domaine affiché `domainLabel` et type d'aperçu `previewType` : `"vitrine"`, `"devis"`, `"avis"` ou `"generic"`).
   - **`contact`** : numéro WhatsApp/SMS/téléphone, adresse email (`contact@graffias.fr`) et URL d'envoi automatique du formulaire (`formEndpoint`).
   - **`legal`** : mentions légales et informations d'entreprise.
3. Enregistrez : le site est immédiatement à jour !

---

## Activer la réception directe du formulaire par email (une fois `contact@graffias.fr` actif)

Dès que votre boîte mail `contact@graffias.fr` reçoit ses emails :
- Dans `config.js`, remplacez `formEndpoint: ""` par :
  ```js
  formEndpoint: "https://formsubmit.co/ajax/contact@graffias.fr",
  ```
  *(Lors du tout premier test sur le formulaire, FormSubmit vous enverra un email de confirmation unique à cliquer sur `contact@graffias.fr`. Vous pouvez aussi utiliser une clé gratuite [Web3Forms](https://web3forms.com) avec `formEndpoint: "https://api.web3forms.com/submit"`).*

---

## Mettre en ligne ses modifications sur GitHub

Depuis le dossier du projet dans un terminal :

```powershell
git add .
git commit -m "Mise à jour des textes / démos"
git push
```

---

## Relier votre nom de domaine `graffias.fr`

### Option A — Via Vercel (Recommandé, SSL automatique ultra-rapide)
1. Sur [vercel.com](https://vercel.com), cliquez sur **Add New... → Project** et importez le dépôt GitHub `Dixit99999/graffias` (Framework Preset : *Other*, Build Command : vide).
2. Allez dans **Settings → Domains** et ajoutez `graffias.fr` (et `www.graffias.fr`).
3. Chez votre bureau d'enregistrement (OVH, Cloudflare, etc.), renseignez les enregistrements DNS indiqués par Vercel :
   - Type `A` pour `@` → `76.76.21.21`
   - Type `CNAME` pour `www` → `cname.vercel-dns.com`

### Option B — Via GitHub Pages (Gratuit directement sur GitHub)
1. Dans le dépôt GitHub → **Settings → Pages**, choisissez **Deploy from a branch** → `main` / `/ (root)`.
2. Renseignez `graffias.fr` dans **Custom domain** et cochez **Enforce HTTPS**.
