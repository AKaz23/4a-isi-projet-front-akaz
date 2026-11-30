function afficherLigneMenu(menu) {
  const tpl = document.importNode(document.getElementById("tpl-ligne-menu").content, true);

  tpl.querySelector(".nom").innerText = menu.name;
  tpl.querySelector(".description").innerText = menu.description;
  tpl.querySelector(".prix").innerText = formaterPrix(menu.price_cents);
  tpl.querySelector(".actif").innerText = formaterOuiNon(menu.is_active);

  const textes = [];
  for (const produit of menu.products) {
    textes.push(produit.quantity + " x " + produit.name);
  }
  tpl.querySelector(".composition").innerText = textes.join(", ");
  tpl.querySelector(".disponibilite").innerText = formaterDisponibilites(menu.availability);

  const boutonDesactiver = tpl.querySelector(".bouton-desactiver");
  if (menu.is_active) {
    boutonDesactiver.addEventListener("click", function () {
      envoyerDesactivationMenu(menu);
    });
  } else {
    boutonDesactiver.hidden = true;
  }

  document.getElementById("lignes-menus").appendChild(tpl);
}

async function chargerMenus() {
  const menus = await getMenus();

  if (menus.detail) {
    document.getElementById("message").innerText = menus.detail;
    return;
  }

  document.getElementById("lignes-menus").innerText = "";
  for (const menu of menus) {
    afficherLigneMenu(menu);
  }
}

async function afficherChoixProduits() {
  const produits = await getProduits();
  const zone = document.getElementById("choix-produits");

  if (produits.detail) {
    return;
  }

  for (const produit of produits) {
    if (produit.is_active) {
      const ligne = document.createElement("label");
      ligne.innerText = produit.name + " ";

      const quantite = document.createElement("input");
      quantite.type = "number";
      quantite.min = "0";
      quantite.defaultValue = "0";
      quantite.dataset.produit = produit.id;

      ligne.appendChild(quantite);
      zone.appendChild(ligne);
    }
  }
}

function afficherChoixJours() {
  const ordreJours = [1, 2, 3, 4, 5, 6, 0];
  const zone = document.getElementById("choix-jours");

  for (const numero of ordreJours) {
    const ligne = document.createElement("label");
    ligne.innerText = " " + nomsJours[numero];

    const caseJour = document.createElement("input");
    caseJour.type = "checkbox";
    caseJour.value = numero;

    ligne.prepend(caseJour);
    zone.appendChild(ligne);
  }
}

async function envoyerCreationMenu(evenement) {
  evenement.preventDefault();

  const prixEnEuros = Number(document.getElementById("prix-menu").value);

  const produitsDuMenu = [];
  for (const champ of document.querySelectorAll("#choix-produits input")) {
    const quantite = Number(champ.value);
    if (quantite > 0) {
      produitsDuMenu.push({ product_id: Number(champ.dataset.produit), quantity: quantite });
    }
  }

  const disponibilites = [];
  for (const caseJour of document.querySelectorAll("#choix-jours input:checked")) {
    disponibilites.push({ weekday: Number(caseJour.value) });
  }
  const debut = document.getElementById("debut-menu").value;
  const fin = document.getElementById("fin-menu").value;
  if (debut && fin) {
    disponibilites.push({ start_date: debut, end_date: fin });
  }

  const menu = {
    name: document.getElementById("nom-menu").value,
    description: document.getElementById("description-menu").value,
    price_cents: Math.round(prixEnEuros * 100),
    products: produitsDuMenu,
    availability: disponibilites
  };

  const reponse = await creerMenu(menu);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Menu créé (id " + reponse.id + ")";

  document.getElementById("formulaire-creation-menu").reset();
  chargerMenus();
}

async function envoyerDesactivationMenu(menu) {
  const confirmation = confirm("Désactiver le menu « " + menu.name + " » ?");
  if (!confirmation) {
    return;
  }

  const reponse = await desactiverMenu(menu.id);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Menu désactivé (id " + reponse.id + ")";

  chargerMenus();
}

document.getElementById("formulaire-creation-menu").addEventListener("submit", envoyerCreationMenu);

chargerMenus();
afficherChoixProduits();
afficherChoixJours();
