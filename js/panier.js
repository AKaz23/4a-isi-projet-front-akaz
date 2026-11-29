if (!getUtilisateur()) {
  window.location.href = "connexion.html";
}

function afficherPanier() {
  const panier = getPanier();
  const liste = document.getElementById("liste-panier");
  let total = 0;

  for (const article of panier) {
    const prixArticle = article.price_cents * article.quantity;
    const ligne = document.createElement("li");
    ligne.innerText = article.quantity + " x " + article.name + " : " + formaterPrix(prixArticle);
    liste.appendChild(ligne);
    total = total + prixArticle;
  }

  if (panier.length === 0) {
    document.getElementById("total").innerText = "Votre panier est vide.";
  } else {
    document.getElementById("total").innerText = "Total : " + formaterPrix(total);
  }
}

afficherPanier();
