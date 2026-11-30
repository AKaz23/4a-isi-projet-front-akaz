function afficherProduit(produit) {
  const tpl = document.importNode(document.getElementById("tpl-produit").content, true);

  tpl.querySelector(".nom").innerText = produit.name;
  tpl.querySelector(".description").innerText = produit.description;
  tpl.querySelector(".prix").innerText = formaterPrix(produit.price_cents);

  const texteStock = tpl.querySelector(".stock");
  if (!produit.is_available) {
    texteStock.innerText = "Indisponible";
    texteStock.classList.add("epuise");
  } else if (produit.stock_quantity > 0) {
    texteStock.innerText = "En stock : " + produit.stock_quantity;
  } else {
    texteStock.innerText = "Épuisé";
    texteStock.classList.add("epuise");
  }

  const bouton = tpl.querySelector(".bouton-ajouter");
  if (getUtilisateur() && produit.is_available && produit.stock_quantity > 0) {
    bouton.hidden = false;
  }
  bouton.addEventListener("click", function () {
    ajouterAuPanier({
      product_id: produit.id,
      menu_id: null,
      name: produit.name,
      price_cents: produit.price_cents
    });
    bouton.innerText = "Ajouté !";
  });

  document.getElementById("liste-produits").appendChild(tpl);
}

async function chargerProduits() {
  const produits = await getProduits();

  if (produits.detail) {
    document.getElementById("message").innerText = produits.detail;
    return;
  }

  for (const produit of produits) {
    if (produit.is_active) {
      afficherProduit(produit);
    }
  }
}

chargerProduits();
