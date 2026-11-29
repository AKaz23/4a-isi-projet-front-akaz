function verifierAdmin() {
  const utilisateur = getUtilisateur();
  if (!utilisateur || utilisateur.role !== "admin") {
    window.location.href = "index.html";
  }
}

verifierAdmin();
