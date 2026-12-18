const { DonneesInvalides } = require("./errors");

const FORMAT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class Client {
  constructor({ id = null, nom, prenom, email }) {
    if (typeof nom !== "string" || nom.trim().length === 0) {
      throw new DonneesInvalides("Le nom du client est obligatoire.");
    }

    if (typeof prenom !== "string" || prenom.trim().length === 0) {
      throw new DonneesInvalides("Le prénom du client est obligatoire.");
    }

    if (typeof email !== "string" || !FORMAT_EMAIL.test(email)) {
      throw new DonneesInvalides("L'email du client doit être valide.");
    }

    this.id = id;
    this.nom = nom.trim();
    this.prenom = prenom.trim();
    this.email = email.trim().toLowerCase();
  }
}

module.exports = Client;
