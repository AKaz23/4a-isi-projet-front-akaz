function getUtilisateur() {
  return JSON.parse(localStorage.getItem("utilisateur"));
}

function deconnecter() {
  localStorage.removeItem("utilisateur");
  localStorage.removeItem("panier");
}

function getPanier() {
  const panier = JSON.parse(localStorage.getItem("panier"));
  if (panier) {
    return panier;
  }
  return [];
}

function enregistrerPanier(panier) {
  localStorage.setItem("panier", JSON.stringify(panier));
}

function ajouterAuPanier(nouvelArticle) {
  const panier = getPanier();
  for (const article of panier) {
    if (article.product_id === nouvelArticle.product_id && article.menu_id === nouvelArticle.menu_id) {
      article.quantity = article.quantity + 1;
      enregistrerPanier(panier);
      return;
    }
  }
  nouvelArticle.quantity = 1;
  panier.push(nouvelArticle);
  enregistrerPanier(panier);
}

function afficherUtilisateur() {
  const utilisateur = getUtilisateur();
  if (utilisateur) {
    document.getElementById("utilisateur-connecte").innerText = "Connecté : " + utilisateur.username;
    document.getElementById("lien-panier").hidden = false;
    document.getElementById("lien-reservations").hidden = false;
    document.getElementById("lien-mot-de-passe").hidden = false;
    document.getElementById("lien-deconnexion").hidden = false;
    document.getElementById("lien-inscription").hidden = true;
    document.getElementById("lien-connexion").hidden = true;

    if (utilisateur.role === "admin") {
      document.getElementById("lien-admin").hidden = false;
    }
  }
}

document.getElementById("lien-deconnexion").addEventListener("click", deconnecter);

afficherUtilisateur();
