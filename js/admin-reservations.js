function afficherLigneReservation(reservation) {
  const tpl = document.importNode(document.getElementById("tpl-ligne-reservation").content, true);

  const textes = [];
  let total = 0;
  for (const article of reservation.items) {
    textes.push(article.quantity + " x " + article.item_name_snapshot);
    total = total + article.unit_price_cents * article.quantity;
  }

  tpl.querySelector(".numero").innerText = reservation.id;
  tpl.querySelector(".client").innerText = reservation.username;
  tpl.querySelector(".date").innerText = formaterDate(reservation.pickup_date);
  tpl.querySelector(".articles").innerText = textes.join(", ");
  tpl.querySelector(".total").innerText = formaterPrix(total);
  tpl.querySelector(".statut").innerText = libelleStatut(reservation.status);

  document.getElementById("lignes-reservations").appendChild(tpl);
}

async function chargerReservations() {
  const reservations = await getToutesLesReservations();
  document.getElementById("lignes-reservations").innerText = "";
  for (const reservation of reservations) {
    afficherLigneReservation(reservation);
  }
}

chargerReservations();
