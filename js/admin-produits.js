let idProduitModifie = null;

function afficherLigneProduit(produit) {
  const tpl = document.importNode(document.getElementById("tpl-ligne-produit").content, true);

  tpl.querySelector(".nom").innerText = produit.name;
  tpl.querySelector(".prix").innerText = formaterPrix(produit.price_cents);
  tpl.querySelector(".stock").innerText = produit.stock_quantity;
  tpl.querySelector(".disponible").innerText = formaterOuiNon(produit.is_available);
  tpl.querySelector(".actif").innerText = formaterOuiNon(produit.is_active);

  tpl.querySelector(".bouton-modifier").addEventListener("click", function () {
    ouvrirModification(produit);
  });

  const boutonDesactiver = tpl.querySelector(".bouton-desactiver");
  if (produit.is_active) {
    boutonDesactiver.addEventListener("click", function () {
      envoyerDesactivationProduit(produit);
    });
  } else {
    boutonDesactiver.hidden = true;
  }

  document.getElementById("lignes-produits").appendChild(tpl);
}

async function chargerProduits() {
  const produits = await getProduits();

  if (produits.detail) {
    document.getElementById("message").innerText = produits.detail;
    return;
  }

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

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Produit créé (id " + reponse.id + ")";

  document.getElementById("formulaire-creation-produit").reset();
  chargerProduits();
}

function ouvrirModification(produit) {
  idProduitModifie = produit.id;

  document.getElementById("nom-produit-modifie").value = produit.name;
  document.getElementById("description-produit-modifie").value = produit.description;
  document.getElementById("prix-produit-modifie").value = produit.price_cents / 100;
  document.getElementById("stock-produit-modifie").value = produit.stock_quantity;
  document.getElementById("disponible-produit-modifie").checked = produit.is_available;

  document.getElementById("zone-modification").hidden = false;
}

async function envoyerModificationProduit(evenement) {
  evenement.preventDefault();

  const prixEnEuros = Number(document.getElementById("prix-produit-modifie").value);

  const modifications = {
    name: document.getElementById("nom-produit-modifie").value,
    description: document.getElementById("description-produit-modifie").value,
    price_cents: Math.round(prixEnEuros * 100),
    stock_quantity: Number(document.getElementById("stock-produit-modifie").value),
    is_available: document.getElementById("disponible-produit-modifie").checked
  };

  const reponse = await modifierProduit(idProduitModifie, modifications);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Produit modifié (id " + reponse.id + ")";

  document.getElementById("zone-modification").hidden = true;
  chargerProduits();
}

async function envoyerDesactivationProduit(produit) {
  const confirmation = confirm("Désactiver le produit « " + produit.name + " » ?");
  if (!confirmation) {
    return;
  }

  const reponse = await desactiverProduit(produit.id);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Produit désactivé (id " + reponse.id + ")";

  chargerProduits();
}

document.getElementById("formulaire-creation-produit").addEventListener("submit", envoyerCreationProduit);
document.getElementById("formulaire-modification-produit").addEventListener("submit", envoyerModificationProduit);

chargerProduits();
