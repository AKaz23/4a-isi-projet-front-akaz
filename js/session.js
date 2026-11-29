function getUtilisateur() {
  return JSON.parse(localStorage.getItem("utilisateur"));
}

function deconnecter() {
  localStorage.removeItem("utilisateur");
}

function afficherUtilisateur() {
  const utilisateur = getUtilisateur();
  if (utilisateur) {
    document.getElementById("utilisateur-connecte").innerText = "Connecté : " + utilisateur.username;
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
