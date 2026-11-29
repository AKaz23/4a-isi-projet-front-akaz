if (window.location.search === "?session=expiree") {
  document.getElementById("message").innerText = "Votre session a expiré, reconnectez-vous.";
}

async function envoyerConnexion(evenement) {
  evenement.preventDefault();

  const nomUtilisateur = document.getElementById("nom-utilisateur").value;
  const motDePasse = document.getElementById("mot-de-passe").value;
  const utilisateur = await connecter(nomUtilisateur, motDePasse);

  if (utilisateur.detail) {
    document.getElementById("message").innerText = utilisateur.detail;
    return;
  }

  if (utilisateur.is_blocked) {
    document.getElementById("message").innerText = "Votre compte est bloqué.";
    return;
  }

  localStorage.setItem("utilisateur", JSON.stringify(utilisateur));
  window.location.href = "index.html";
}

document.getElementById("formulaire-connexion").addEventListener("submit", envoyerConnexion);
