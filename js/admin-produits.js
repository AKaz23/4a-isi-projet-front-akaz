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
  document.getElementById("lignes-produits").innerText = "";
  for (const produit of produits) {
    afficherLigneProduit(produit);
  }
}

async function envoyerCreationProduit(evenement) {
  evenement.preventDefault();

  const prixEnEuros = Number(document.getElementById("prix-produit").value);

  const produit = {
    name: document.getElementById("nom-produit").value,
    description: document.getElementById("description-produit").value,
    price_cents: Math.round(prixEnEuros * 100),
    stock_quantity: Number(document.getElementById("stock-produit").value)
  };

  const reponse = await creerProduit(produit);
  document.getElementById("message").innerText = reponse.message + " (id " + reponse.id + ")";

  document.getElementById("formulaire-creation-produit").reset();
  chargerProduits();
}

document.getElementById("formulaire-creation-produit").addEventListener("submit", envoyerCreationProduit);

chargerProduits();
