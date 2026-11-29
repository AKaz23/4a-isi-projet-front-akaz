function afficherMenu(menu) {
  const tpl = document.importNode(document.getElementById("tpl-menu").content, true);

  tpl.querySelector(".nom").innerText = menu.name;
  tpl.querySelector(".description").innerText = menu.description;
  tpl.querySelector(".prix").innerText = formaterPrix(menu.price_cents);

  const composition = tpl.querySelector(".composition");
  for (const produit of menu.products) {
    const ligne = document.createElement("li");
    ligne.innerText = produit.quantity + " x " + produit.name;
    composition.appendChild(ligne);
  }

  const textes = [];
  for (const disponibilite of menu.availability) {
    if (disponibilite.start_date) {
      textes.push("du " + formaterDate(disponibilite.start_date) + " au " + formaterDate(disponibilite.end_date));
    } else {
      textes.push(nomsJours[disponibilite.weekday]);
    }
  }
  tpl.querySelector(".jours").innerText = "Disponible : " + textes.join(", ");

  const bouton = tpl.querySelector(".bouton-ajouter");
  if (getUtilisateur()) {
    bouton.hidden = false;
  }
  bouton.addEventListener("click", function () {
    ajouterAuPanier({
      product_id: null,
      menu_id: menu.id,
      name: menu.name,
      price_cents: menu.price_cents
    });
    bouton.innerText = "Ajouté !";
  });

  document.getElementById("liste-menus").appendChild(tpl);
}

async function chargerMenus() {
  const menus = await getMenus();

  if (menus.detail) {
    document.getElementById("message").innerText = menus.detail;
    return;
  }
  for (const menu of menus) {
    if (menu.is_active) {
      afficherMenu(menu);
    }
  }
}

chargerMenus();
