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
