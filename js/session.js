function getUtilisateur() {
  return JSON.parse(localStorage.getItem("utilisateur"));
}

function afficherUtilisateur() {
  const utilisateur = getUtilisateur();
  if (utilisateur) {
    document.getElementById("utilisateur-connecte").innerText = "Connecté : " + utilisateur.username;
  }
}

afficherUtilisateur();
