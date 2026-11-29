# 4a-isi-projet-front

Front-end de l'application **Pol-Eat-Heck** : consultation des produits et des menus de la semaine, et réservation à l'avance. Le paiement se fait sur place, au retrait.

HTML, CSS et JavaScript, sans framework.

## Collaborateurs

| Nom | GitHub | Partie |
|---|---|---|
| Zyad M'Hanniha | `AKaz23` | Front-end |
| Zaki | `zakii218` | Front-end (administration) |
| Rayan Sid | `kyp022` | Back-end |
| Ralph Younes | `RalphYounes` | Base de données |

Enseignant : `esirem-chassel`

## Dépôts du projet

- Front-end : https://github.com/AKaz23/4a-isi-projet-front-akaz
- Back-end : https://github.com/kyp022/4a-isi-projet-back
- Base de données : https://github.com/RalphYounes/4a-isi-projet-db

## Pages

| Page | Rôle | Accès |
|---|---|---|
| `index.html` | liste des produits, bouton « Ajouter » | tout le monde |
| `menus.html` | menus, composition, jours et périodes de disponibilité | tout le monde |
| `inscription.html` | création de compte, mot de passe généré affiché une fois | visiteur |
| `connexion.html` | connexion, compte bloqué, session expirée | visiteur |
| `mot-de-passe.html` | changement de mot de passe | connecté |
| `panier.html` | panier, quantités, date de retrait, réservation | connecté |
| `reservations.html` | réservations passées avec leur statut | connecté |
| `admin*.html` | produits, menus, jours de fermeture, utilisateurs | administrateur |

## Fichiers JavaScript

```
js/api.js            seul point de contact avec le back
js/api-admin.js      appels au back pour l'administration
js/session.js        utilisateur connecté et panier (localStorage)
js/outils.js         mise en forme des prix, dates, jours et statuts
js/produits.js       page des produits
js/menus.js          page des menus
js/inscription.js    page d'inscription
js/connexion.js      page de connexion
js/mot-de-passe.js   page du mot de passe
js/panier.js         page du panier
js/reservations.js   page des réservations
js/admin*.js         pages d'administration
```

## Lancer le projet

1. Lancer le back (voir son dépôt) avec `fastapi dev main.py` : il répond sur `http://127.0.0.1:8000`.
2. Ouvrir ce dossier dans VS Code et lancer l'extension **Live Server** : le site s'ouvre sur `http://127.0.0.1:5500`.

Sans back, mettre `UTILISER_LE_BACK = false` en haut de `js/api.js` : le site utilise alors des données fictives.

## Échanges avec le back

- Toutes les requêtes passent par la fonction `appelerApi` de `js/api.js`.
- Après la connexion, le token est envoyé dans le header `Authorization: Bearer <token>`.
- En cas d'erreur, le back renvoie `{ "detail": "..." }`, et le front affiche ce message. Si le back ne répond pas, le front affiche « Le serveur ne répond pas ».
- Si le token n'est plus valide, l'utilisateur est déconnecté et renvoyé vers la connexion.

## Schémas des échanges

### Architecture

```mermaid
flowchart LR
    subgraph Navigateur
        Pages["Pages HTML"] --> Scripts["Scripts des pages"]
        Scripts --> Session["js/session.js"]
        Session --> Stockage[("localStorage")]
        Scripts --> Api["js/api.js"]
    end
    Api -- "requêtes HTTP + JSON" --> Back["Back FastAPI"]
    Back --> Bdd[("SQLite")]
```

### Connexion puis réservation

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant F as Front
    participant B as Back
    participant D as SQLite
    U->>F: nom et mot de passe
    F->>B: POST /api/login
    B->>D: cherche l'utilisateur
    D-->>B: utilisateur et hash du mot de passe
    B-->>F: id, username, role, is_blocked, token
    F->>F: garde l'utilisateur dans localStorage
    U->>F: ajoute des articles et choisit une date
    F->>B: GET /api/closures et GET /api/menus
    B-->>F: jours de fermeture et menus
    F->>F: vérifie la fermeture et la disponibilité des menus
    F->>B: POST /api/reservations avec Authorization Bearer token
    B->>D: enregistre la réservation
    B-->>F: 201, réservation en_attente
    F-->>U: confirmation et panier vidé
```

### Gestion des erreurs

```mermaid
flowchart TD
    A["appelerApi"] --> B{"Le back répond ?"}
    B -- non --> C["detail : le serveur ne répond pas"]
    B -- oui --> D{"Code 401 et utilisateur connecté ?"}
    D -- oui --> E["Déconnexion puis page de connexion"]
    D -- non --> F["Réponse JSON"]
    F --> G{"Contient detail ?"}
    G -- oui --> H["Message d'erreur en rouge"]
    G -- non --> I["Affichage normal"]
    C --> H
```

## Conventions communes

| Donnée | Règle |
|---|---|
| Prix | entiers en centimes (`price_cents: 350` = 3,50 €) |
| Dates | `AAAA-MM-JJ` |
| `weekday` | 0 = dimanche … 6 = samedi |
| `role` | `user` ou `admin` |
| `status` | `en_attente`, `recuperee`, `annulee`, `non_honoree` |
