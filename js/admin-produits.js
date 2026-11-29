function afficherLigneProduit(produit) {
  const tpl = document.importNode(document.getElementById("tpl-ligne-produit").content, true);

  tpl.querySelector(".nom").innerText = produit.name;
  tpl.querySelector(".prix").innerText = formaterPrix(produit.price_cents);
  tpl.querySelector(".stock").innerText = produit.stock_quantity;
  tpl.querySelector(".disponible").innerText = formaterOuiNon(produit.is_available);
  tpl.querySelector(".actif").innerText = formaterOuiNon(produit.is_active);

  document.getElementById("lignes-produits").appendChild(tpl);
}

async function chargerProduits() {
  const produits = await getProduits();
  for (const produit of produits) {
    afficherLigneProduit(produit);
  }
}

chargerProduits();
