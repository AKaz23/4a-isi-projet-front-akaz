function afficherLigneFermeture(fermeture) {
  const tpl = document.importNode(document.getElementById("tpl-ligne-fermeture").content, true);

  tpl.querySelector(".date").innerText = formaterDate(fermeture.closed_date);
  tpl.querySelector(".raison").innerText = fermeture.reason;

  tpl.querySelector(".bouton-supprimer").addEventListener("click", function () {
    envoyerSuppressionFermeture(fermeture.closed_date);
  });

  document.getElementById("lignes-fermetures").appendChild(tpl);
}

async function chargerFermetures() {
  const fermetures = await getFermetures();

  if (fermetures.detail) {
    document.getElementById("message").innerText = fermetures.detail;
    return;
  }

  document.getElementById("lignes-fermetures").innerText = "";
  for (const fermeture of fermetures) {
    afficherLigneFermeture(fermeture);
  }
}

async function envoyerAjoutFermeture(evenement) {
  evenement.preventDefault();

  const date = document.getElementById("date-fermeture").value;
  const raison = document.getElementById("raison-fermeture").value;

  const reponse = await ajouterFermeture(date, raison);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Jour de fermeture ajouté (" + formaterDate(reponse.closed_date) + ")";

  document.getElementById("formulaire-ajout-fermeture").reset();
  chargerFermetures();
}

async function envoyerSuppressionFermeture(date) {
  const reponse = await supprimerFermeture(date);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Jour de fermeture supprimé (" + formaterDate(reponse.closed_date) + ")";

  chargerFermetures();
}

document.getElementById("formulaire-ajout-fermeture").addEventListener("submit", envoyerAjoutFermeture);

chargerFermetures();
