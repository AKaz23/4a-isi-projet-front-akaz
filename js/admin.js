function verifierAdmin() {
  const utilisateur = getUtilisateur();
  if (!utilisateur || utilisateur.role !== "admin") {
    window.location.href = "index.html";
  }
}

function formaterOuiNon(valeur) {
  if (valeur) {
    return "Oui";
  }
  return "Non";
}

verifierAdmin();
