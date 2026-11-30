if (!getUtilisateur()) {
  window.location.href = "connexion.html";
}

function afficherReservation(reservation) {
  const tpl = document.importNode(document.getElementById("tpl-reservation").content, true);

  tpl.querySelector(".numero").innerText = "Réservation n°" + reservation.id;
  tpl.querySelector(".date").innerText = "Retrait le " + nomDuJour(reservation.pickup_date) + " " + formaterDate(reservation.pickup_date);
  tpl.querySelector(".statut").innerText = "Statut : " + libelleStatut(reservation.status);

  const articles = tpl.querySelector(".articles");
  let total = 0;
  for (const article of reservation.items) {
    const ligne = document.createElement("li");
    ligne.innerText = article.quantity + " x " + article.item_name_snapshot;
    articles.appendChild(ligne);
    total = total + article.unit_price_cents * article.quantity;
  }
  tpl.querySelector(".total").innerText = "Total : " + formaterPrix(total);

  document.getElementById("liste-reservations").appendChild(tpl);
}

async function chargerReservations() {
  const reservations = await getReservations();

  if (reservations.detail) {
    document.getElementById("message").innerText = reservations.detail;
    return;
  }

  if (reservations.length === 0) {
    document.getElementById("aucune-reservation").hidden = false;
  }

  for (const reservation of reservations) {
    afficherReservation(reservation);
  }
}

if (getUtilisateur()) {
  chargerReservations();
}
