async function creerProduit(produit) {
  if (!UTILISER_LE_BACK) {
    const nouveauProduit = {
      id: produitsFictifs.length + 1,
      name: produit.name,
      description: produit.description,
      price_cents: produit.price_cents,
      stock_quantity: produit.stock_quantity,
      is_available: true,
      is_active: true
    };
    produitsFictifs.push(nouveauProduit);
    return nouveauProduit;
  }
  return await appelerApi("/admin/products", {
    method: "POST",
    headers: enTetesConnecte(),
    body: JSON.stringify(produit)
  });
}

async function modifierProduit(id, modifications) {
  if (!UTILISER_LE_BACK) {
    for (const produit of produitsFictifs) {
      if (produit.id === id) {
        Object.assign(produit, modifications);
        return produit;
      }
    }
    return { detail: "Produit introuvable" };
  }
  return await appelerApi("/admin/products/" + id, {
    method: "PATCH",
    headers: enTetesConnecte(),
    body: JSON.stringify(modifications)
  });
}

async function desactiverProduit(id) {
  if (!UTILISER_LE_BACK) {
    for (const produit of produitsFictifs) {
      if (produit.id === id) {
        produit.is_active = false;
        return { id: id, is_active: false };
      }
    }
    return { detail: "Produit introuvable" };
  }
  return await appelerApi("/admin/products/" + id, {
    method: "DELETE",
    headers: enTetesConnecte()
  });
}

async function creerMenu(menu) {
  if (!UTILISER_LE_BACK) {
    const produits = [];
    for (const choix of menu.products) {
      for (const produit of produitsFictifs) {
        if (produit.id === choix.product_id) {
          produits.push({ product_id: produit.id, name: produit.name, quantity: choix.quantity });
        }
      }
    }

    const nouveauMenu = {
      id: menusFictifs.length + 1,
      name: menu.name,
      description: menu.description,
      price_cents: menu.price_cents,
      is_active: true,
      products: produits,
      availability: menu.availability
    };
    menusFictifs.push(nouveauMenu);
    return nouveauMenu;
  }
  return await appelerApi("/admin/menus", {
    method: "POST",
    headers: enTetesConnecte(),
    body: JSON.stringify(menu)
  });
}

async function desactiverMenu(id) {
  if (!UTILISER_LE_BACK) {
    for (const menu of menusFictifs) {
      if (menu.id === id) {
        menu.is_active = false;
        return { id: id, is_active: false };
      }
    }
    return { detail: "Menu introuvable" };
  }
  return await appelerApi("/admin/menus/" + id, {
    method: "DELETE",
    headers: enTetesConnecte()
  });
}

async function ajouterFermeture(date, raison) {
  if (!UTILISER_LE_BACK) {
    const fermeture = { closed_date: date, reason: raison };
    fermeturesFictives.push(fermeture);
    return fermeture;
  }
  return await appelerApi("/admin/closures", {
    method: "POST",
    headers: enTetesConnecte(),
    body: JSON.stringify({ closed_date: date, reason: raison })
  });
}

async function supprimerFermeture(date) {
  if (!UTILISER_LE_BACK) {
    for (let i = 0; i < fermeturesFictives.length; i++) {
      if (fermeturesFictives[i].closed_date === date) {
        fermeturesFictives.splice(i, 1);
        return { closed_date: date, deleted: true };
      }
    }
    return { detail: "Jour de fermeture introuvable" };
  }
  return await appelerApi("/admin/closures/" + date, {
    method: "DELETE",
    headers: enTetesConnecte()
  });
}

const utilisateursFictifs = [
  { id: 1, username: "admin", role: "admin", is_blocked: false },
  { id: 2, username: "marie", role: "user", is_blocked: false },
  { id: 3, username: "lucas", role: "user", is_blocked: false },
  { id: 4, username: "bloque", role: "user", is_blocked: true }
];

async function getUtilisateurs() {
  if (!UTILISER_LE_BACK) {
    return utilisateursFictifs;
  }
  return await appelerApi("/admin/users", {
    headers: enTetesConnecte()
  });
}

async function bloquerUtilisateur(id) {
  if (!UTILISER_LE_BACK) {
    for (const utilisateur of utilisateursFictifs) {
      if (utilisateur.id === id) {
        utilisateur.is_blocked = true;
        return utilisateur;
      }
    }
    return { detail: "Utilisateur introuvable" };
  }
  return await appelerApi("/admin/users/" + id + "/block", {
    method: "PATCH",
    headers: enTetesConnecte(),
    body: JSON.stringify({ is_blocked: true })
  });
}

async function debloquerUtilisateur(id) {
  if (!UTILISER_LE_BACK) {
    for (const utilisateur of utilisateursFictifs) {
      if (utilisateur.id === id) {
        utilisateur.is_blocked = false;
        return utilisateur;
      }
    }
    return { detail: "Utilisateur introuvable" };
  }
  return await appelerApi("/admin/users/" + id + "/block", {
    method: "PATCH",
    headers: enTetesConnecte(),
    body: JSON.stringify({ is_blocked: false })
  });
}

const reservationsAdminFictives = [
  {
    id: 3,
    user_id: 2,
    username: "marie",
    pickup_date: "2026-12-04",
    status: "en_attente",
    items: [
      { product_id: 1, menu_id: null, quantity: 2, unit_price_cents: 350, item_name_snapshot: "Sandwich jambon" }
    ]
  },
  {
    id: 2,
    user_id: 3,
    username: "lucas",
    pickup_date: "2026-11-20",
    status: "recuperee",
    items: [
      { product_id: null, menu_id: 1, quantity: 1, unit_price_cents: 450, item_name_snapshot: "Menu midi" }
    ]
  },
  {
    id: 1,
    user_id: 3,
    username: "lucas",
    pickup_date: "2026-11-13",
    status: "non_honoree",
    items: [
      { product_id: 3, menu_id: null, quantity: 2, unit_price_cents: 120, item_name_snapshot: "Cookie" }
    ]
  }
];

async function getToutesLesReservations() {
  if (!UTILISER_LE_BACK) {
    return reservationsAdminFictives;
  }
  return await appelerApi("/admin/reservations", {
    headers: enTetesConnecte()
  });
}

async function changerStatutReservation(id, statut) {
  if (!UTILISER_LE_BACK) {
    for (const reservation of reservationsAdminFictives) {
      if (reservation.id === id) {
        reservation.status = statut;
        return reservation;
      }
    }
    return { detail: "Réservation introuvable" };
  }
  return await appelerApi("/admin/reservations/" + id + "/status", {
    method: "PATCH",
    headers: enTetesConnecte(),
    body: JSON.stringify({ status: statut })
  });
}
