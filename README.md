# 🗂️ O'Kanban – Application de gestion de tâches (Kanban)


Application de gestion de tâches inspirée de **Trello / Kanban** développée dans le cadre de ma formation.

Le projet est une **SPA avec API REST** permettant de gérer :

- des **listes**
- des **cartes**
- des **tags**
- des **utilisateurs authentifiés**

Une fonctionnalité supplémentaire permet d'utiliser **l'IA (Mistral API)** pour **corriger ou traduire le contenu des cartes**.

⚠️ **Le projet fonctionne parfaitement sans Mistral.**  
La clé API est seulement nécessaire pour les fonctionnalités IA.

---

![okanban](okanban2.gif)

---

# 🚀 Fonctionnalités

<details>
<summary>📋 Gestion des tâches</summary>

- création de listes
- création de cartes
- déplacement des cartes (drag & drop)
- gestion des tags
- organisation en colonnes Kanban

</details>

<details>
<summary>🔐 Authentification</summary>

- inscription utilisateur
- connexion
- authentification JWT
- récupération de l'utilisateur connecté (`/auth/me`)

</details>

<details>
<summary>👥 Gestion des rôles</summary>

- rôle `admin`
- rôle `user`
- middleware de protection des routes

</details>

<details>
<summary>🛡️ Sécurité</summary>

- validation des données avec **Joi**
- hash des mots de passe avec **argon2**
- sanitation XSS

</details>

<details>
<summary>🤖 IA (optionnel)</summary>

Les cartes peuvent être améliorées avec **Mistral AI** :

- ✏️ correction grammaticale
- 🌍 traduction
- ✨ amélioration de texte

⚠️ Cette fonctionnalité nécessite une **clé API Mistral**.

</details>

---

# 🧱 Architecture

```
okanban
│
├── api                    # Backend API (Node.js / Express)
│ ├── controllers          # Logique métier des routes
│ ├── middlewares          # Middlewares (auth, validation, sécurité)
│ ├── migrations           # Migrations Sequelize
│ ├── models               # Modèles Sequelize
│ ├── routes               # Routes de l'API
│ ├── tests                # Tests backend
│ ├── utils                # Fonctions utilitaires
│ │
│ ├── app.js               # Point d'entrée de l'application API
│ ├── Dockerfile.api       # Dockerfile pour le backend
│ ├── eslint.config.js     # Configuration ESLint
│ ├── .env.example         # Variables d'environnement exemple
│ └── package.json
│
├── client                 # Frontend SPA (Svelte + Vite)
│ ├── public               # Assets statiques
│ ├── src                  # Code source de l'application
│ │
│ ├── index.html
│ ├── svelte.config.js
│ ├── vite.config.js
│ ├── Dockerfile.cli       # Dockerfile pour le frontend
│ ├── .env.example
│ └── package.json
│
├── Dockerfile.database    # Dockerfile pour PostgreSQL
├── docker-compose.yml     # Orchestration des conteneurs
├── .database.docker.env   # Variables d'environnement base de données
├── .dockerignore
├── package.json           # Scripts globaux du projet
└── README.md
```

---

# 🛠️ Stack technique

<details>
<summary>Backend</summary>

- Node.js
- Express
- Sequelize
- PostgreSQL
- Joi
- JSON Web Token
- Argon2

</details>

<details>
<summary>Frontend</summary>

- Svelte
- Vite
- TailwindCSS
- DaisyUI
- svelte-dnd-action

</details>

<details>
<summary>DevOps</summary>

- Docker
- Docker Compose

</details>

<details>
<summary>AI</summary>

- Mistral API

</details>

---

# ⚙️ Installation

<details>
<summary>1️⃣ Cloner le projet</summary>

```bash
git clone https://github.com/ton-username/okanban-docker.git
cd okanban
```

</details>

---

# 🐳 Lancer le projet avec Docker

<details>
<summary>1️⃣ Variables d'environnement</summary>

Créer un fichier `.env` dans le dossier api :

```env
# Base de données
POSTGRES_USER=okanban
POSTGRES_PASSWORD=okanban
POSTGRES_DB=okanban

# API
PG_URL=postgres://okanban:okanban@db:5432/okanban
JWT_SECRET=secret

# Mistral (optionnel)
MISTRAL_API_KEY=
MISTRAL_MODEL=mistral-small-latest
MISTRAL_BASE_URL=https://api.mistral.ai/v1/chat/completions
```

⚠️ Si `MISTRAL_API_KEY` est vide, les fonctionnalités IA seront désactivées.

Créer un fichier `.env` dans le dossier client :

```
VITE_API_URL=http://localhost:3000
```

</details>

---

<details>
<summary>2️⃣ Lancer les conteneurs</summary>

```bash
docker compose up --build -d
```

</details>

---

<details>
<summary>3️⃣ Accéder à l'application</summary>

Frontend :

```
http://localhost:4173
```

API :

```
http://localhost:3000
```

</details>

---

# 🗄️ Initialiser la base de données

<details>
<summary>Exécuter les migrations et seeds</summary>

```bash
docker exec -it okanban-api sh
npm run db:create
npm run db:seed
exit
```

</details>

---

# 👤 Comptes de test

| username | password | role |
|--------|--------|------|
| Alice | Passw0rd | admin |
| Bob | Passw0rd | user |

---

# 🌍 Déploiement sur un serveur (optionnel)

<details>
<summary>🚀 Déployer l'application sur un serveur distant</summary>

L'application peut être déployée sur un serveur distant grâce à **Docker et Docker Hub**.

### 1️⃣ Construire les images Docker

Depuis la racine du projet :

```bash
docker compose build
```

Lister les images :

```bash
docker images
```

### 2️⃣ Se connecter à Docker Hub

Créer un compte sur :

```
https://hub.docker.com
```

Puis se connecter :

```bash
docker login
```

---

### 3️⃣ Tagger les images

Remplacer `username` par votre identifiant Docker Hub.

```bash
docker tag okanban-docker-api username/okanban-api
docker tag okanban-docker-client username/okanban-cli
```

---

### 4️⃣ Envoyer les images sur Docker Hub

```bash
docker push username/okanban-api
docker push username/okanban-cli
```

---

### 5️⃣ Se connecter au serveur

```bash
ssh user@server-ip
```

---

### 6️⃣ Installer Docker sur le serveur

```bash
sudo apt update
sudo apt install docker.io docker-compose-plugin
```

---

### 7️⃣ Récupérer les images

```bash
docker pull username/okanban-api
docker pull username/okanban-cli
```

---

### 8️⃣ Créer un `docker-compose.yml` sur le serveur

```yaml
services:

  api:
    image: username/okanban-api
    ports:
      - "3000:3000"
    depends_on:
      - db

  client:
    image: username/okanban-cli
    ports:
      - "4173:4173"
    depends_on:
      - api

  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: okanban
      POSTGRES_PASSWORD: okanban
      POSTGRES_DB: okanban
```

---

### 9️⃣ Lancer l'application

```bash
docker compose up -d
```

L'application sera accessible via :

```
http://server-ip:4173
```

</details>

---

# 🤖 Configuration de Mistral (optionnel)

<details>
<summary>Activer les fonctionnalités IA</summary>

1️⃣ Créer un compte :

```
https://console.mistral.ai
```

2️⃣ Générer une clé API

3️⃣ Ajouter dans `.env` :

```env
MISTRAL_API_KEY=sk-xxxxxxxxxxxx
```

4️⃣ Relancer Docker :

```bash
docker compose down
docker compose up --build
```

</details>

---

# 📡 Exemple d'utilisation de l'API

<details>
<summary>Connexion</summary>

```http
POST /auth/login
```

```json
{
  "username": "Alice",
  "password": "Passw0rd"
}
```

</details>

---

<details>
<summary>Utilisateur connecté</summary>

```http
GET /auth/me
```

</details>

---

<details>
<summary>IA – correction de texte</summary>

```http
POST /spellcheck
```

</details>

---

# 🔐 Sécurité implémentée

- hash des mots de passe (`argon2`)
- authentification JWT
- validation des données (`Joi`)
- sanitation XSS
- gestion des rôles

---

# 📦 Docker

Le projet utilise **Docker Compose** pour lancer :

- une base PostgreSQL
- l'API Node.js
- le client Svelte

```
services:
- db
- api
- client
```

---

# 🎯 Objectif du projet

Ce projet a été réalisé pour :

- pratiquer le développement **fullstack**
- implémenter une **API sécurisée**
- comprendre **Docker et Docker Compose**
- intégrer une **API d'IA dans une application**

---

# 📜 Licence

Auteur **Charly Lamena**

Projet pédagogique.