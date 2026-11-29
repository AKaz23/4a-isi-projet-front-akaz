function afficherLigneMenu(menu) {
  const tpl = document.importNode(document.getElementById("tpl-ligne-menu").content, true);

  tpl.querySelector(".nom").innerText = menu.name;
  tpl.querySelector(".description").innerText = menu.description;
  tpl.querySelector(".prix").innerText = formaterPrix(menu.price_cents);
  tpl.querySelector(".actif").innerText = formaterOuiNon(menu.is_active);

  document.getElementById("lignes-menus").appendChild(tpl);
}

async function chargerMenus() {
  const menus = await getMenus();
  document.getElementById("lignes-menus").innerText = "";
  for (const menu of menus) {
    afficherLigneMenu(menu);
  }
}

async function envoyerCreationMenu(evenement) {
  evenement.preventDefault();

  const prixEnEuros = Number(document.getElementById("prix-menu").value);

  const menu = {
    name: document.getElementById("nom-menu").value,
    description: document.getElementById("description-menu").value,
    price_cents: Math.round(prixEnEuros * 100)
  };

  const reponse = await creerMenu(menu);
  document.getElementById("message").innerText = reponse.message + " (id " + reponse.id + ")";

  document.getElementById("formulaire-creation-menu").reset();
  chargerMenus();
}

document.getElementById("formulaire-creation-menu").addEventListener("submit", envoyerCreationMenu);

chargerMenus();
