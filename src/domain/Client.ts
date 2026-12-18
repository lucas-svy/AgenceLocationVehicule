import { DonneesInvalides } from "./errors";

const FORMAT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class Client {
  id: number | null;
  nom: string;
  prenom: string;
  email: string;

  constructor({ id = null, nom, prenom, email }: { id?: number | null; nom: string; prenom: string; email: string }) {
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

export default Client;
