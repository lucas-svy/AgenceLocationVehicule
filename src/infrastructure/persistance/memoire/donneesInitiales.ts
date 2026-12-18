import Client from "../../../domain/Client";
import Vehicule from "../../../domain/Vehicule";
import Prix from "../../../domain/Prix";

export function clientsInitiaux(): Client[] {
  return [
    new Client({ id: 1, nom: "Martin", prenom: "Alice", email: "alice.martin@example.com" }),
    new Client({ id: 2, nom: "Durand", prenom: "Bruno", email: "bruno.durand@example.com" }),
  ];
}

export function vehiculesInitiaux(): Vehicule[] {
  return [
    new Vehicule({ id: 1, type: "CITADINE", marque: "Renault", modele: "Clio", couleur: "Blanc", puissance: "90 ch", motorisation: "ESSENCE", boite: "MANUELLE", annee: 2023, prixJournalier: new Prix(35) }),
    new Vehicule({ id: 2, type: "BERLINE", marque: "Peugeot", modele: "508", couleur: "Gris", puissance: "130 ch", motorisation: "HYBRIDE", boite: "AUTOMATIQUE", annee: 2024, prixJournalier: new Prix(60) }),
    new Vehicule({ id: 3, type: "UTILITAIRE", marque: "Renault", modele: "Master", couleur: "Blanc", puissance: "150 ch", motorisation: "DIESEL", boite: "MANUELLE", annee: 2022, prixJournalier: new Prix(80) }),
  ];
}
