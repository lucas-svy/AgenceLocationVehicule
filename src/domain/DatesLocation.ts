import { DonneesInvalides } from "./errors";

const UN_JOUR_MS = 24 * 60 * 60 * 1000;

function estJourEntier(date: Date): boolean {
  return date instanceof Date && !isNaN(date.getTime())
    && date.getUTCHours() === 0 && date.getUTCMinutes() === 0
    && date.getUTCSeconds() === 0 && date.getUTCMilliseconds() === 0;
}

// Période de location en jours entiers [dateDebut, dateFin[ :
// du 10 au 13 = 3 jours facturés, le véhicule est rendu le 13 et peut être reloué ce jour-là.
class DatesLocation {
  readonly dateDebut: Date;
  readonly dateFin: Date;

  constructor(dateDebut: Date, dateFin: Date) {
    if (!estJourEntier(dateDebut)) {
      throw new DonneesInvalides("La date de début doit être un jour entier valide.");
    }

    if (!estJourEntier(dateFin)) {
      throw new DonneesInvalides("La date de fin doit être un jour entier valide.");
    }

    if (dateFin <= dateDebut) {
      throw new DonneesInvalides("La date de fin doit être après la date de début.");
    }

    this.dateDebut = new Date(dateDebut.getTime());
    this.dateFin = new Date(dateFin.getTime());
    Object.freeze(this);
  }

  nombreDeJours(): number {
    return Math.round((this.dateFin.getTime() - this.dateDebut.getTime()) / UN_JOUR_MS);
  }

  chevauche(autres: DatesLocation): boolean {
    return this.dateDebut < autres.dateFin && autres.dateDebut < this.dateFin;
  }

  aCommenceLe(maintenant: Date): boolean {
    return maintenant >= this.dateDebut;
  }
}

export default DatesLocation;
