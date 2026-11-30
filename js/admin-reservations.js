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

  const boutonRecuperee = tpl.querySelector(".bouton-recuperee");
  const boutonNonHonoree = tpl.querySelector(".bouton-non-honoree");
  if (reservation.status === "en_attente") {
    boutonRecuperee.addEventListener("click", function () {
      envoyerStatut(reservation, "recuperee");
    });
    boutonNonHonoree.addEventListener("click", function () {
      envoyerStatut(reservation, "non_honoree");
    });
  } else {
    boutonRecuperee.hidden = true;
    boutonNonHonoree.hidden = true;
  }

  document.getElementById("lignes-reservations").appendChild(tpl);
}

async function envoyerStatut(reservation, statut) {
  const reponse = await changerStatutReservation(reservation.id, statut);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Réservation n°" + reservation.id + " : " + libelleStatut(statut);
  chargerReservations();
}

async function chargerReservations() {
  const reservations = await getToutesLesReservations();

  if (reservations.detail) {
    document.getElementById("message").innerText = reservations.detail;
    return;
  }

  document.getElementById("lignes-reservations").innerText = "";
  for (const reservation of reservations) {
    afficherLigneReservation(reservation);
  }
}

chargerReservations();
