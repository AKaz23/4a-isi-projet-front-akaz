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

function envoyerReservation(evenement) {
  evenement.preventDefault();

  const date = champDate.value;
  document.getElementById("message-reservation").innerText = "Retrait prévu le " + nomDuJour(date) + " " + formaterDate(date);
}

document.getElementById("formulaire-reservation").addEventListener("submit", envoyerReservation);

afficherPanier();
