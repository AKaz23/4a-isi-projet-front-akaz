const nomsJours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

function formaterPrix(centimes) {
  return (centimes / 100).toFixed(2) + " €";
}
