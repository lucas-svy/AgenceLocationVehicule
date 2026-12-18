const { DonneesInvalides } = require("./errors");

const UN_JOUR_MS = 24 * 60 * 60 * 1000;

function estJourEntier(date) {
  return date instanceof Date && !isNaN(date)
    && date.getUTCHours() === 0 && date.getUTCMinutes() === 0
    && date.getUTCSeconds() === 0 && date.getUTCMilliseconds() === 0;
}

// Période de location en jours entiers [dateDebut, dateFin[ :
// du 10 au 13 = 3 jours facturés, le véhicule est rendu le 13 et peut être reloué ce jour-là.
class DatesLocation {
  constructor(dateDebut, dateFin) {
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

  // Raccourci : DatesLocation.du("2027-01-10", "2027-01-13")
  static du(debut, fin) {
    return new DatesLocation(new Date(`${debut}T00:00:00Z`), new Date(`${fin}T00:00:00Z`));
  }

  nombreDeJours() {
    return Math.round((this.dateFin - this.dateDebut) / UN_JOUR_MS);
  }

  chevauche(autres) {
    return this.dateDebut < autres.dateFin && autres.dateDebut < this.dateFin;
  }

  aCommenceLe(maintenant) {
    return maintenant >= this.dateDebut;
  }
}

module.exports = DatesLocation;
