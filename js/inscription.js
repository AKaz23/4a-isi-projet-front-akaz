const formulaire = document.getElementById("formulaire-inscription");

async function envoyerInscription(evenement) {
  evenement.preventDefault();

  const nomUtilisateur = document.getElementById("nom-utilisateur").value;
  const compte = await inscrire(nomUtilisateur);

  document.getElementById("nom-cree").innerText = compte.username;
  document.getElementById("mot-de-passe").innerText = compte.generated_password;
  document.getElementById("resultat").hidden = false;
  formulaire.remove();
}

formulaire.addEventListener("submit", envoyerInscription);
