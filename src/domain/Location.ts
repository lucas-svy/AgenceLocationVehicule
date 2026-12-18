import DatesLocation from "./DatesLocation";
import Prix from "./Prix";
import StatutLocation, { type Statut } from "./StatutLocation";
import Vehicule from "./Vehicule";
import { verifierTransition } from "./TransitionLocation";
import { DonneesInvalides, AnnulationImpossible, OperationNonAutorisee } from "./errors";

class Location {
  id: number | null;
  clientId: number;
  vehiculeId: number;
  dates: DatesLocation;
  prix: Prix;
  statut: Statut;
  dateAnnulation: Date | null;

  constructor({ id = null, clientId, vehiculeId, dates, prix, statut = StatutLocation.RESERVEE, dateAnnulation = null }: {
    id?: number | null;
    clientId?: number | null;
    vehiculeId?: number | null;
    dates: DatesLocation;
    prix: Prix;
    statut?: Statut;
    dateAnnulation?: Date | null;
  }) {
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

  static reserver({ clientId, vehicule, dates, prix }: { clientId: number | null; vehicule: Vehicule; dates: DatesLocation; prix: Prix }): Location {
    if (!(vehicule instanceof Vehicule)) {
      throw new DonneesInvalides("Le véhicule doit être une instance de Vehicule.");
    }
    return new Location({ clientId, vehiculeId: vehicule.id, dates, prix });
  }

  estActive(): boolean {
    return this.statut === StatutLocation.RESERVEE || this.statut === StatutLocation.EN_COURS;
  }

  bloque(dates: DatesLocation): boolean {
    return this.estActive() && this.dates.chevauche(dates);
  }

  annuler(clientId: number, maintenant: Date = new Date()): void {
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

  demarrer(): void {
    verifierTransition(this.statut, StatutLocation.EN_COURS);
    this.statut = StatutLocation.EN_COURS;
  }

  terminer(): void {
    verifierTransition(this.statut, StatutLocation.TERMINEE);
    this.statut = StatutLocation.TERMINEE;
  }
}

export default Location;
