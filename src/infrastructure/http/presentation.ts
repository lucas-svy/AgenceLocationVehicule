import type Location from "../../domain/Location";
import type Prix from "../../domain/Prix";
import type Vehicule from "../../domain/Vehicule";

const jour = (date: Date) => date.toISOString().slice(0, 10);
const euros = (prix: Prix) => prix.montant / 100;

export function presenterVehicule(vehicule: Vehicule) {
  return {
    id: vehicule.id,
    type: vehicule.type,
    marque: vehicule.marque,
    modele: vehicule.modele,
    couleur: vehicule.couleur,
    puissance: vehicule.puissance,
    motorisation: vehicule.motorisation,
    boite: vehicule.boite,
    annee: vehicule.annee,
    prixJournalier: euros(vehicule.prixJournalier),
  };
}

export function presenterLocation(location: Location) {
  return {
    id: location.id,
    clientId: location.clientId,
    vehiculeId: location.vehiculeId,
    dateDebut: jour(location.dates.dateDebut),
    dateFin: jour(location.dates.dateFin),
    nombreDeJours: location.dates.nombreDeJours(),
    prix: euros(location.prix),
    statut: location.statut,
    dateAnnulation: location.dateAnnulation ? location.dateAnnulation.toISOString() : null,
  };
}
