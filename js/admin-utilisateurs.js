function compterNonHonorees(utilisateur, reservations) {
  let nombre = 0;
  for (const reservation of reservations) {
    if (reservation.user_id === utilisateur.id && reservation.status === "non_honoree") {
      nombre = nombre + 1;
    }
  }
  return nombre;
}

function afficherLigneUtilisateur(utilisateur, nonHonorees) {
  const tpl = document.importNode(document.getElementById("tpl-ligne-utilisateur").content, true);

  tpl.querySelector(".nom-utilisateur").innerText = utilisateur.username;
  tpl.querySelector(".role").innerText = utilisateur.role;
  tpl.querySelector(".bloque").innerText = formaterOuiNon(utilisateur.is_blocked);
  tpl.querySelector(".non-honorees").innerText = nonHonorees;

  const boutonBloquer = tpl.querySelector(".bouton-bloquer");
  if (utilisateur.role === "user" && !utilisateur.is_blocked) {
    boutonBloquer.addEventListener("click", function () {
      envoyerBlocageUtilisateur(utilisateur);
    });
  } else {
    boutonBloquer.hidden = true;
  }

  const boutonDebloquer = tpl.querySelector(".bouton-debloquer");
  if (utilisateur.is_blocked) {
    boutonDebloquer.addEventListener("click", function () {
      envoyerDeblocageUtilisateur(utilisateur);
    });
  } else {
    boutonDebloquer.hidden = true;
  }

  document.getElementById("lignes-utilisateurs").appendChild(tpl);
}

async function chargerUtilisateurs() {
  const utilisateurs = await getUtilisateurs();
  const reservations = await getToutesLesReservations();

  if (utilisateurs.detail) {
    document.getElementById("message").innerText = utilisateurs.detail;
    return;
  }

  if (reservations.detail) {
    document.getElementById("message").innerText = reservations.detail;
    return;
  }

  document.getElementById("lignes-utilisateurs").innerText = "";
  for (const utilisateur of utilisateurs) {
    afficherLigneUtilisateur(utilisateur, compterNonHonorees(utilisateur, reservations));
  }
}

async function envoyerBlocageUtilisateur(utilisateur) {
  const confirmation = confirm("Bloquer le compte « " + utilisateur.username + " » ?");
  if (!confirmation) {
    return;
  }

  const reponse = await bloquerUtilisateur(utilisateur.id);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Utilisateur bloqué (id " + reponse.id + ")";

  chargerUtilisateurs();
}

async function envoyerDeblocageUtilisateur(utilisateur) {
  const reponse = await debloquerUtilisateur(utilisateur.id);

  if (reponse.detail) {
    document.getElementById("message").innerText = reponse.detail;
    return;
  }

  document.getElementById("message").innerText = "Utilisateur débloqué (id " + reponse.id + ")";

  chargerUtilisateurs();
}

chargerUtilisateurs();
