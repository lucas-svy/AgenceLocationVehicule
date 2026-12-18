import { DonneesInvalides } from "./errors";

class Prix {
  montant: number;

  constructor(montantEuros: number) {
    if (!Number.isFinite(montantEuros) || montantEuros <= 0) {
      throw new DonneesInvalides("Le montant doit être un nombre fini et strictement positif.");
    }

    const montantCentimes = montantEuros * 100;
    const montantArrondi = Math.round(montantCentimes); 
    const tolerance = Number.EPSILON * Math.max(1, Math.abs(montantCentimes)) * 4;

    if (!Number.isSafeInteger(montantArrondi) || Math.abs(montantCentimes - montantArrondi) > tolerance) {
      throw new DonneesInvalides("Le montant ne peut pas contenir de fraction de centime.");
    }
    this.montant = montantArrondi;
  }

  estUnNombre(): boolean {
    return Number.isSafeInteger(this.montant);
  }

  estPositif(): boolean {
    return this.montant > 0;
  }

  avecRemise(remiseEnPourcentage: number): Prix {
    return new Prix(Math.round(this.montant * (1 - remiseEnPourcentage / 100)) / 100);
  }
}

export default Prix;
