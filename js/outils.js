const nomsJours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

function formaterPrix(centimes) {
  return (centimes / 100).toFixed(2) + " €";
}

function formaterDate(date) {
  const morceaux = date.split("-");
  return morceaux[2] + "/" + morceaux[1] + "/" + morceaux[0];
}

function dateDuJour() {
  const aujourdhui = new Date();
  const annee = aujourdhui.getFullYear();
  const mois = String(aujourdhui.getMonth() + 1).padStart(2, "0");
  const jour = String(aujourdhui.getDate()).padStart(2, "0");
  return annee + "-" + mois + "-" + jour;
}

function numeroDuJour(date) {
  return new Date(date + "T00:00").getDay();
}

function nomDuJour(date) {
  return nomsJours[numeroDuJour(date)];
}
