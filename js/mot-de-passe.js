if (!getUtilisateur()) {
  window.location.href = "connexion.html";
}

const formulaire = document.getElementById("formulaire-mot-de-passe");

async function envoyerMotDePasse(evenement) {
  evenement.preventDefault();

  const ancienMotDePasse = document.getElementById("ancien-mot-de-passe").value;
  const nouveauMotDePasse = document.getElementById("nouveau-mot-de-passe").value;
  const reponse = await changerMotDePasse(ancienMotDePasse, nouveauMotDePasse);
  const message = document.getElementById("message");

  if (reponse.detail) {
    message.innerText = reponse.detail;
    message.classList.add("erreur");
    return;
  }

  message.innerText = reponse.message;
  message.classList.remove("erreur");
  formulaire.reset();
}

formulaire.addEventListener("submit", envoyerMotDePasse);
