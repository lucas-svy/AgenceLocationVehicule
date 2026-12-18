const DatesLocation = require("./DatesLocation");
const Prix = require("./Prix");
const StatutLocation = require("./StatutLocation");
const Vehicule = require("./Vehicule");
const { verifierTransition } = require("./TransitionLocation");
const { DonneesInvalides, AnnulationImpossible, OperationNonAutorisee } = require("./errors");

class Location {
  constructor({ id = null, clientId, vehiculeId, dates, prix, statut = StatutLocation.RESERVEE, dateAnnulation = null }) {
    if (clientId === null || clientId === undefined) {
      throw new DonneesInvalides("Le client de la location est obligatoire.");
    }

    if (vehiculeId === null || vehiculeId === undefined) {
      throw new DonneesInvalides("Le véhicule de la location est obligatoire.");
    }

    if (!(dates instanceof DatesLocation)) {
      throw new DonneesInvalides("Les dates doivent être une instance de DatesLocation.");
    }

    if (!(prix instanceof Prix)) {
      throw new DonneesInvalides("Le prix de la location doit être une instance de Prix.");
    }

    if (!Object.values(StatutLocation).includes(statut)) {
      throw new DonneesInvalides("Le statut de la location est inconnu.");
    }

    if ((statut === StatutLocation.ANNULEE) !== (dateAnnulation !== null)) {
      throw new DonneesInvalides("La date d'annulation doit être renseignée si et seulement si la location est annulée.");
    }

    this.id = id;
    this.clientId = clientId;
    this.vehiculeId = vehiculeId;
    this.dates = dates;
    this.prix = prix;
    this.statut = statut;
    this.dateAnnulation = dateAnnulation;
  }

  // Le prix est figé à la réservation : prix journalier du véhicule × nombre de jours.
  static reserver({ clientId, vehicule, dates }) {
    if (!(vehicule instanceof Vehicule)) {
      throw new DonneesInvalides("Le véhicule doit être une instance de Vehicule.");
    }

    const centimes = vehicule.prix.montant * dates.nombreDeJours();
    const prix = new Prix(centimes / 100);
    return new Location({ clientId, vehiculeId: vehicule.id, dates, prix });
  }

  estActive() {
    return this.statut === StatutLocation.RESERVEE || this.statut === StatutLocation.EN_COURS;
  }

  // Une location bloque le véhicule si elle est active et chevauche les dates demandées.
  bloque(dates) {
    return this.estActive() && this.dates.chevauche(dates);
  }

  annuler(clientId, maintenant = new Date()) {
    if (clientId !== this.clientId) {
      throw new OperationNonAutorisee("Seul le client de la location peut l'annuler.");
    }
    verifierTransition(this.statut, StatutLocation.ANNULEE);
    if (this.dates.aCommenceLe(maintenant)) {
      throw new AnnulationImpossible("La location a déjà commencé.");
    }
    this.statut = StatutLocation.ANNULEE;
    this.dateAnnulation = new Date(maintenant.getTime());
  }

  demarrer() {
    verifierTransition(this.statut, StatutLocation.EN_COURS);
    this.statut = StatutLocation.EN_COURS;
  }

  terminer() {
    verifierTransition(this.statut, StatutLocation.TERMINEE);
    this.statut = StatutLocation.TERMINEE;
  }
}

module.exports = Location;
