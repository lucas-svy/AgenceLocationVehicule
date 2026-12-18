import Prix from "./Prix";
import TypesBoiteDeVitesse, { type BoiteDeVitesse } from "./TypesBoiteDeVitesse";
import TypesMotorisation, { type Motorisation } from "./TypesMotorisation";
import TypesVehicule, { type TypeVehicule } from "./TypesVehicule";
import { DonneesInvalides } from "./errors";


class Vehicule {
    id: number | null;
    type: TypeVehicule;
    marque: string;
    modele: string;
    couleur: string;
    puissance: string;
    motorisation: Motorisation;
    boite: BoiteDeVitesse;
    annee: number;
    prixJournalier: Prix;

    constructor({ id = null, type, marque, modele, couleur, puissance, motorisation, boite, annee, prixJournalier}: {
        id?: number | null;
        type: TypeVehicule;
        marque: string;
        modele: string;
        couleur: string;
        puissance: string;
        motorisation: Motorisation;
        boite: BoiteDeVitesse;
        annee: number;
        prixJournalier: Prix;
    }) {
        if (typeof marque !== "string" || marque.trim().length === 0) {
          throw new DonneesInvalides(
            "La marque du véhicule est obligatoire.",
          );
        }

        if (typeof modele !== "string" || modele.trim().length === 0) {
          throw new DonneesInvalides("Le modele du véhicule est obligatoire.");
        }

        if (!Object.values(TypesVehicule).includes(type)) {
          throw new DonneesInvalides(
            "Le type de véhicule doit être un des TypesVehicule.",
          );
        }

        if (typeof couleur !== "string" || couleur.trim().length === 0) {
          throw new DonneesInvalides("La couleur du véhicule est obligatoire.");
        }

        if (typeof puissance !== "string" || puissance.trim().length === 0) {
          throw new DonneesInvalides("La puissance du véhicule est obligatoire.");
        }

        if (!Object.values(TypesMotorisation).includes(motorisation)) {
          throw new DonneesInvalides(
            "Le type de motorisation doit être un des TypesMotorisation.",
          );
        }

        if (!Object.values(TypesBoiteDeVitesse).includes(boite)) {
          throw new DonneesInvalides(
            "Le type de boite de vitesse doit être un des TypesBoiteDeVitesse.",
          );
        }

        if (!Number.isInteger(annee) || annee < 1900 || annee > new Date().getFullYear()) {
          throw new DonneesInvalides("L'année doit être valide.");
        }

        if (!(prixJournalier instanceof Prix)) {
          throw new DonneesInvalides(
            "Le prix du véhicule doit être une instance de Prix.",
          );
        }

        this.id = id;
        this.type = type;
        this.marque = marque;
        this.modele = modele;
        this.couleur = couleur;
        this.puissance = puissance;
        this.motorisation = motorisation;
        this.boite = boite;
        this.annee = annee;
        this.prixJournalier = prixJournalier;
    }
}

export default Vehicule;
