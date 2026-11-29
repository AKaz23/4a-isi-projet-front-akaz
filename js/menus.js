function afficherMenu(menu) {
  const tpl = document.importNode(document.getElementById("tpl-menu").content, true);

  tpl.querySelector(".nom").innerText = menu.name;
  tpl.querySelector(".description").innerText = menu.description;
  tpl.querySelector(".prix").innerText = (menu.price_cents / 100).toFixed(2) + " €";

  document.getElementById("liste-menus").appendChild(tpl);
}

async function chargerMenus() {
  const menus = await getMenus();
  for (const menu of menus) {
    if (menu.is_active) {
      afficherMenu(menu);
    }
  }
}

chargerMenus();
