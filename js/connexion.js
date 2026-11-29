async function envoyerConnexion(evenement) {
  evenement.preventDefault();

  const nomUtilisateur = document.getElementById("nom-utilisateur").value;
  const motDePasse = document.getElementById("mot-de-passe").value;
  const utilisateur = await connecter(nomUtilisateur, motDePasse);

  localStorage.setItem("utilisateur", JSON.stringify(utilisateur));
  window.location.href = "index.html";
}

document.getElementById("formulaire-connexion").addEventListener("submit", envoyerConnexion);
