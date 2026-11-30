const ADRESSE_API = "http://127.0.0.1:8000/api";
const UTILISER_LE_BACK = true;

function enTetesConnecte() {
  return {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + getUtilisateur().token
  };
}

async function appelerApi(chemin, options) {
  try {
    const reponse = await fetch(ADRESSE_API + chemin, options);
    if (reponse.status === 401 && getUtilisateur()) {
      localStorage.removeItem("utilisateur");
      window.location.href = "connexion.html?session=expiree";
    }
    const donnees = await reponse.json();
    if (Array.isArray(donnees.detail)) {
      donnees.detail = "Données invalides.";
    }
    return donnees;
  } catch (erreur) {
    return { detail: "Le serveur ne répond pas. Réessayez plus tard." };
  }
}

const produitsFictifs = [
  {
    id: 1,
    name: "Sandwich jambon",
    description: "Pain frais, jambon, beurre",
    price_cents: 350,
    stock_quantity: 10,
    is_available: true,
    is_active: true
  },
  {
    id: 2,
    name: "Salade César",
    description: "Salade, poulet, parmesan",
    price_cents: 500,
    stock_quantity: 4,
    is_available: true,
    is_active: true
  },
  {
    id: 3,
    name: "Cookie",
    description: "Pépites de chocolat",
    price_cents: 120,
    stock_quantity: 0,
    is_available: true,
    is_active: true
  },
  {
    id: 4,
    name: "Soupe du jour",
    description: "Légumes de saison",
    price_cents: 400,
    stock_quantity: 6,
    is_available: false,
    is_active: true
  },
  {
    id: 5,
    name: "Ancien wrap",
    description: "Plus vendu",
    price_cents: 450,
    stock_quantity: 5,
    is_available: true,
    is_active: false
  }
];

async function getProduits() {
  if (!UTILISER_LE_BACK) {
    return produitsFictifs;
  }
  return await appelerApi("/products");
}

const menusFictifs = [
  {
    id: 1,
    name: "Menu midi",
    description: "Formule complète du midi",
    price_cents: 450,
    is_active: true,
    products: [
      { product_id: 1, name: "Sandwich jambon", quantity: 1 },
      { product_id: 3, name: "Cookie", quantity: 1 }
    ],
    availability: [
      { weekday: 1 },
      { weekday: 2 },
      { weekday: 3 },
      { weekday: 4 },
      { weekday: 5 }
    ]
  },
  {
    id: 2,
    name: "Menu léger",
    description: "Formule légère et fraîche",
    price_cents: 600,
    is_active: true,
    products: [
      { product_id: 2, name: "Salade César", quantity: 1 },
      { product_id: 3, name: "Cookie", quantity: 2 }
    ],
    availability: [
      { weekday: 3 },
      { weekday: 5 }
    ]
  },
  {
    id: 3,
    name: "Ancien menu",
    description: "Plus proposé",
    price_cents: 500,
    is_active: false,
    products: [
      { product_id: 5, name: "Ancien wrap", quantity: 1 }
    ],
    availability: [
      { weekday: 1 }
    ]
  },
  {
    id: 4,
    name: "Menu de Noël",
    description: "Spécial fêtes",
    price_cents: 900,
    is_active: true,
    products: [
      { product_id: 2, name: "Salade César", quantity: 1 },
      { product_id: 3, name: "Cookie", quantity: 2 }
    ],
    availability: [
      { start_date: "2026-12-20", end_date: "2026-12-24" }
    ]
  }
];

async function getMenus() {
  if (!UTILISER_LE_BACK) {
    return menusFictifs;
  }
  return await appelerApi("/menus");
}

const fermeturesFictives = [
  { closed_date: "2026-12-25", reason: "Noël" },
  { closed_date: "2027-01-01", reason: "Jour de l'an" }
];

async function getFermetures() {
  if (!UTILISER_LE_BACK) {
    return fermeturesFictives;
  }
  return await appelerApi("/closures");
}

async function inscrire(nomUtilisateur) {
  if (!UTILISER_LE_BACK) {
    return {
      id: 10,
      username: nomUtilisateur,
      generated_password: "aB9x#kL2pQ",
      role: "user"
    };
  }
  return await appelerApi("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: nomUtilisateur })
  });
}

async function connecter(nomUtilisateur, motDePasse) {
  if (!UTILISER_LE_BACK) {
    let role = "user";
    if (nomUtilisateur === "admin") {
      role = "admin";
    }

    return {
      id: 10,
      username: nomUtilisateur,
      role: role,
      is_blocked: nomUtilisateur === "bloque",
      token: "jeton-fictif"
    };
  }
  return await appelerApi("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: nomUtilisateur, password: motDePasse })
  });
}

async function changerMotDePasse(ancienMotDePasse, nouveauMotDePasse) {
  if (!UTILISER_LE_BACK) {
    return {
      message: "Mot de passe mis à jour"
    };
  }
  return await appelerApi("/users/password", {
    method: "PATCH",
    headers: enTetesConnecte(),
    body: JSON.stringify({ old_password: ancienMotDePasse, new_password: nouveauMotDePasse })
  });
}

async function reserver(dateRetrait, articles) {
  if (!UTILISER_LE_BACK) {
    return {
      id: 1,
      user_id: 10,
      pickup_date: dateRetrait,
      status: "en_attente",
      created_at: new Date().toISOString(),
      items: articles
    };
  }
  return await appelerApi("/reservations", {
    method: "POST",
    headers: enTetesConnecte(),
    body: JSON.stringify({ pickup_date: dateRetrait, items: articles })
  });
}

const reservationsFictives = [
  {
    id: 3,
    user_id: 10,
    pickup_date: "2026-12-04",
    status: "en_attente",
    items: [
      { product_id: 1, menu_id: null, quantity: 2, unit_price_cents: 350, item_name_snapshot: "Sandwich jambon" },
      { product_id: null, menu_id: 1, quantity: 1, unit_price_cents: 450, item_name_snapshot: "Menu midi" }
    ]
  },
  {
    id: 2,
    user_id: 10,
    pickup_date: "2026-11-20",
    status: "recuperee",
    items: [
      { product_id: 2, menu_id: null, quantity: 1, unit_price_cents: 500, item_name_snapshot: "Salade César" }
    ]
  },
  {
    id: 1,
    user_id: 10,
    pickup_date: "2026-11-13",
    status: "non_honoree",
    items: [
      { product_id: 3, menu_id: null, quantity: 2, unit_price_cents: 120, item_name_snapshot: "Cookie" }
    ]
  }
];

async function getReservations() {
  if (!UTILISER_LE_BACK) {
    return reservationsFictives;
  }
  return await appelerApi("/reservations", {
    headers: enTetesConnecte()
  });
}
