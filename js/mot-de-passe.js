if (!getUtilisateur()) {
  window.location.href = "connexion.html";
}

const formulaire = document.getElementById("formulaire-mot-de-passe");

async function envoyerMotDePasse(evenement) {
  evenement.preventDefault();

  const ancienMotDePasse = document.getElementById("ancien-mot-de-passe").value;
  const nouveauMotDePasse = document.getElementById("nouveau-mot-de-passe").value;
  const reponse = await changerMotDePasse(ancienMotDePasse, nouveauMotDePasse);

  document.getElementById("message").innerText = reponse.message;
  formulaire.reset();
}

formulaire.addEventListener("submit", envoyerMotDePasse);
