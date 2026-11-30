const nomsJours = ["", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

const libellesStatuts = {
  en_attente: "En attente",
  recuperee: "Récupérée",
  annulee: "Annulée",
  non_honoree: "Non honorée"
};

function libelleStatut(statut) {
  if (libellesStatuts[statut]) {
    return libellesStatuts[statut];
  }
  return statut;
}

function formaterPrix(centimes) {
  return (centimes / 100).toFixed(2) + " €";
}

function formaterDate(date) {
  const morceaux = date.split("-");
  return morceaux[2] + "/" + morceaux[1] + "/" + morceaux[0];
}

function formaterDisponibilites(disponibilites) {
  const textes = [];
  for (const disponibilite of disponibilites) {
    if (disponibilite.start_date) {
      textes.push("du " + formaterDate(disponibilite.start_date) + " au " + formaterDate(disponibilite.end_date));
    } else {
      textes.push(nomsJours[disponibilite.weekday]);
    }
  }
  return textes.join(", ");
}

function dateDuJour() {
  const aujourdhui = new Date();
  const annee = aujourdhui.getFullYear();
  const mois = String(aujourdhui.getMonth() + 1).padStart(2, "0");
  const jour = String(aujourdhui.getDate()).padStart(2, "0");
  return annee + "-" + mois + "-" + jour;
}

function numeroDuJour(date) {
  const numero = new Date(date + "T00:00").getDay();
  if (numero === 0) {
    return 7;
  }
  return numero;
}

function nomDuJour(date) {
  return nomsJours[numeroDuJour(date)];
}
