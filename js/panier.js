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
  for (const fermeture of fermetures) {
    if (fermeture.closed_date === date) {
      return true;
    }
  }
  return false;
}

async function envoyerReservation(evenement) {
  evenement.preventDefault();

  const date = champDate.value;

  if (await estFerme(date)) {
    afficherMessage("Nous sommes fermés le " + formaterDate(date) + ".", true);
    return;
  }

  afficherMessage("Retrait prévu le " + nomDuJour(date) + " " + formaterDate(date), false);
}

document.getElementById("formulaire-reservation").addEventListener("submit", envoyerReservation);

afficherPanier();
