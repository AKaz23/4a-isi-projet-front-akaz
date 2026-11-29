async function creerProduit(produit) {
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

  return {
    id: nouveauProduit.id,
    message: "Produit créé"
  };
}

async function modifierProduit(id, modifications) {
  for (const produit of produitsFictifs) {
    if (produit.id === id) {
      Object.assign(produit, modifications);
    }
  }

  return {
    id: id,
    message: "Produit modifié"
  };
}

async function desactiverProduit(id) {
  for (const produit of produitsFictifs) {
    if (produit.id === id) {
      produit.is_active = false;
    }
  }

  return {
    id: id,
    is_active: false
  };
}

async function creerMenu(menu) {
  const nouveauMenu = {
    id: menusFictifs.length + 1,
    name: menu.name,
    description: menu.description,
    price_cents: menu.price_cents,
    is_active: true,
    products: [],
    availability: []
  };
  menusFictifs.push(nouveauMenu);

  return {
    id: nouveauMenu.id,
    message: "Menu créé"
  };
}

async function desactiverMenu(id) {
  for (const menu of menusFictifs) {
    if (menu.id === id) {
      menu.is_active = false;
    }
  }

  return {
    id: id,
    is_active: false
  };
}

async function ajouterFermeture(date, raison) {
  fermeturesFictives.push({
    closed_date: date,
    reason: raison
  });

  return {
    closed_date: date,
    message: "Jour de fermeture ajouté"
  };
}

async function supprimerFermeture(date) {
  for (let i = 0; i < fermeturesFictives.length; i++) {
    if (fermeturesFictives[i].closed_date === date) {
      fermeturesFictives.splice(i, 1);
    }
  }

  return {
    closed_date: date,
    message: "Jour de fermeture supprimé"
  };
}
