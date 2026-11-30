if (!getUtilisateur()) {
  window.location.href = "connexion.html";
}

function afficherPanier() {
  const panier = getPanier();
  const liste = document.getElementById("liste-panier");
  liste.innerText = "";
  let total = 0;

  for (const article of panier) {
    const prixArticle = article.price_cents * article.quantity;
    const ligne = document.createElement("li");
    ligne.innerText = article.quantity + " x " + article.name + " : " + formaterPrix(prixArticle);

    const boutonMoins = document.createElement("button");
    boutonMoins.innerText = "-";
    boutonMoins.addEventListener("click", function () {
      if (article.quantity > 1) {
        article.quantity = article.quantity - 1;
        enregistrerPanier(panier);
        afficherPanier();
      }
    });
    ligne.appendChild(boutonMoins);

    const boutonPlus = document.createElement("button");
    boutonPlus.innerText = "+";
    boutonPlus.addEventListener("click", function () {
      article.quantity = article.quantity + 1;
      enregistrerPanier(panier);
      afficherPanier();
    });
    ligne.appendChild(boutonPlus);

    const boutonRetirer = document.createElement("button");
    boutonRetirer.innerText = "Retirer";
    boutonRetirer.addEventListener("click", function () {
      panier.splice(panier.indexOf(article), 1);
      enregistrerPanier(panier);
      afficherPanier();
    });
    ligne.appendChild(boutonRetirer);

    liste.appendChild(ligne);
    total = total + prixArticle;
  }

  if (panier.length === 0) {
    document.getElementById("total").innerText = "Votre panier est vide.";
    document.getElementById("zone-reservation").hidden = true;
  } else {
    document.getElementById("total").innerText = "Total : " + formaterPrix(total);
    document.getElementById("zone-reservation").hidden = false;
  }
}

const champDate = document.getElementById("date-retrait");
champDate.min = dateDuJour();

function afficherMessage(texte, erreur) {
  const message = document.getElementById("message-reservation");
  message.innerText = texte;
  if (erreur) {
    message.classList.add("erreur");
  } else {
    message.classList.remove("erreur");
  }
}

async function estFerme(date) {
  const fermetures = await getFermetures();

  if (fermetures.detail) {
    return false;
  }

  for (const fermeture of fermetures) {
    if (fermeture.closed_date === date) {
      return true;
    }
  }
  return false;
}

function menuDisponible(menu, date) {
  for (const disponibilite of menu.availability) {
    if (disponibilite.start_date) {
      if (date >= disponibilite.start_date && date <= disponibilite.end_date) {
        return true;
      }
    } else if (disponibilite.weekday === numeroDuJour(date)) {
      return true;
    }
  }
  return false;
}

async function trouverMenuIndisponible(date) {
  const menus = await getMenus();

  if (menus.detail) {
    return null;
  }

  for (const article of getPanier()) {
    for (const menu of menus) {
      if (menu.id === article.menu_id && !menuDisponible(menu, date)) {
        return menu.name;
      }
    }
  }
  return null;
}

async function envoyerReservation(evenement) {
  evenement.preventDefault();

  const date = champDate.value;

  if (await estFerme(date)) {
    afficherMessage("Nous sommes fermés le " + formaterDate(date) + ".", true);
    return;
  }

  const menuIndisponible = await trouverMenuIndisponible(date);
  if (menuIndisponible) {
    afficherMessage(menuIndisponible + " n'est pas proposé le " + nomDuJour(date) + " " + formaterDate(date) + ".", true);
    return;
  }

  const articlesAReserver = [];
  for (const article of getPanier()) {
    articlesAReserver.push({
      product_id: article.product_id,
      menu_id: article.menu_id,
      quantity: article.quantity
    });
  }

  const reservation = await reserver(date, articlesAReserver);

  if (reservation.detail) {
    afficherMessage(reservation.detail, true);
    return;
  }

  enregistrerPanier([]);
  afficherPanier();
  afficherMessage("Réservation n°" + reservation.id + " enregistrée pour le " + nomDuJour(date) + " " + formaterDate(date) + ". Paiement sur place au retrait.", false);
}

document.getElementById("formulaire-reservation").addEventListener("submit", envoyerReservation);

afficherPanier();
