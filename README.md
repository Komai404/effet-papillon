# 🦋 Butterfly Theory : mettre le site en ligne

Ce dépôt contient tout le site : le jeu (`index.html`, `data.js`, `music.mp3`…) et son petit serveur (`server.js`), tous à la racine.
Le serveur fait trois choses :

- il affiche le jeu ;
- il demande les questions et les verdicts à l'IA (Claude) avec **ta** clé, qu'il garde secrète ;
- il fait marcher les salons multijoueurs : l'hôte envoie un lien, n'importe qui peut rejoindre, **sans compte**.

Il n'y a **rien à installer** sur ton ordinateur : tout se fait dans le navigateur, en 3 étapes et environ 20 minutes.

---

## Étape 1 : la clé IA GRATUITE (Google Gemini)

Pas de carte bancaire, pas de crédits : juste un compte Google.

1. Va sur **https://aistudio.google.com/apikey** et connecte-toi avec un compte Google.
   ⚠️ Google demande d'avoir 18 ans pour utiliser son API : si besoin, fais-le avec un parent (c'est gratuit).
2. Clique **Create API key** (Créer une clé API), puis copie la clé (elle commence souvent par `AIza`).
3. Sur Render, ouvre ton service, puis **Environment** → **Add Environment Variable** :
   nom **`GEMINI_API_KEY`**, valeur : ta clé. Enregistre (**Save changes**).

L'offre gratuite de Google a une limite d'utilisation par jour, largement assez pour jouer en famille. Si elle est atteinte, le jeu passe en questions de secours jusqu'au lendemain.

**Facultatif : Claude (payant).** Si un jour tu ajoutes des crédits sur https://console.anthropic.com, mets aussi `ANTHROPIC_API_KEY`. Le site utilisera alors Claude en priorité, et Gemini en secours.

## Étape 2 : mettre les fichiers sur GitHub

1. Crée un compte sur **https://github.com**.
2. Clique sur **+** en haut à droite, puis **New repository**. Nom : `effet-papillon`. Laisse « Public » ou choisis « Private ». Clique **Create repository**.
3. Sur la page qui s'ouvre, clique sur le lien **uploading an existing file**.
4. Décompresse le fichier `effet-papillon-site.zip`, puis **glisse tout son contenu** dans la page : `server.js`, `package.json`, `render.yaml`, `README.md`, `.gitignore`, `.env.example` **et le dossier `public`**.
5. Clique **Commit changes**.

Vérifie que le dossier `public` apparaît bien, avec `index.html`, `data.js` et les images.

## Étape 3 : héberger le site sur Render (gratuit)

1. Va sur **https://render.com** et inscris-toi **avec ton compte GitHub**.
2. Clique **New +**, puis **Blueprint**, et choisis ton dépôt `effet-papillon`.
   Render lit le fichier `render.yaml` et prépare tout seul le service.
3. Render te demande la valeur de **ANTHROPIC_API_KEY** : colle ta clé de l'étape 1.
4. Clique **Apply** / **Deploy**. Après 1 à 3 minutes, ton site est en ligne à une adresse du type
   **https://effet-papillon.onrender.com** (l'adresse exacte est affichée en haut de la page du service).

Si l'option Blueprint n'apparaît pas, choisis **New +**, puis **Web Service**, puis ton dépôt, et remplis :
Runtime **Node** · Start Command **`node server.js`** · Instance Type **Free** · dans *Environment*, ajoute `ANTHROPIC_API_KEY` avec ta clé.

✅ Ouvre l'adresse : en bas de l'écran titre, tu dois lire **« IA connectée »**.

---

## Bon à savoir

- **Le site s'endort.** Avec l'offre gratuite de Render, le site se met en veille après 15 minutes sans visite. La première visite suivante prend alors quelques dizaines de secondes. Pendant une partie en ligne, le jeu envoie de petits signaux pour qu'il reste réveillé. Pour qu'il ne dorme jamais, il faut l'offre payante de Render.
- **Les questions ne se répètent pas.** Le serveur garde la liste des sujets déjà tombés et chaque appareil garde aussi la sienne. Avec l'offre gratuite, la liste du serveur repart de zéro quand Render redémarre le site. La liste de chaque appareil, elle, reste.
- **Protection de ton budget.** Par défaut, le serveur accepte au maximum **1 500 appels à l'IA par jour** et 150 par personne toutes les 10 minutes. Tu peux changer ça dans *Environment* avec `MAX_DAILY_AI_CALLS` et `MAX_AI_CALLS_PER_IP`. Une partie de 10 défis à 4 joueurs utilise environ 50 appels.
- **Sans clé**, le site marche quand même, avec une quinzaine de questions de secours.
- **Avoir ta propre adresse** (par exemple `effet-papillon.fr`) : achète le nom chez un registraire (OVH, Gandi…), puis dans Render, va dans **Settings → Custom Domains** et suis les instructions.
- **Modifier le jeu** : remplace le fichier sur GitHub (bouton ✏️ ou *Add file → Upload files*). Render remet le site à jour tout seul en 1 à 2 minutes.

## Tester sur ton ordinateur (facultatif)

Installe Node.js (version 20 ou plus) depuis https://nodejs.org, ouvre un terminal dans ce dossier, puis :

```bash
# Mac / Linux
ANTHROPIC_API_KEY=sk-ant-ta-cle node server.js

# Windows (PowerShell)
$env:ANTHROPIC_API_KEY="sk-ant-ta-cle"; node server.js
```

Ouvre ensuite http://localhost:3000. Pour essayer sans clé, avec une IA de test : `MOCK_AI=1 node server.js`.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `server.js` | le serveur : pages, IA, salons multijoueurs (aucune dépendance) |
| `public/index.html` | le jeu |
| `public/data.js` | les modes, niveaux, thèmes et la règle d'or (partagés par le jeu et le serveur) |
| `public/bfly.webp`, `icon.png`, `thumb.jpg` | le papillon, l'icône et l'image d'aperçu des liens |
| `render.yaml` | la configuration pour Render |
| `.env.example` | les réglages possibles |
