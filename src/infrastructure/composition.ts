import type { Express } from "express";
import RepositoryMemoire from "./persistance/memoire/RepositoryMemoire";
import LocationRepositoryMemoire from "./persistance/memoire/LocationRepositoryMemoire";
import { clientsInitiaux, vehiculesInitiaux } from "./persistance/memoire/donneesInitiales";
import ReserverVehicule from "../application/ReserverVehicule";
import AnnulerLocation from "../application/AnnulerLocation";
import ListerVehiculesDisponibles from "../application/ListerVehiculesDisponibles";
import TrouverLocation from "../application/TrouverLocation";
import { TarifJournalier, TarifHebdomadaire } from "../domain/CalculTarif";
import creerApp from "./http/app";
import routesVehicules from "./http/routes/vehicules";
import routesLocations from "./http/routes/locations";


function composerApplication({ horloge }: { horloge?: () => Date } = {}): Express {
  const clientRepository = new RepositoryMemoire(clientsInitiaux());
  const vehiculeRepository = new RepositoryMemoire(vehiculesInitiaux());
  const locationRepository = new LocationRepositoryMemoire();

  const tarif = new TarifHebdomadaire(new TarifJournalier(), 5);

  const reserverVehicule = new ReserverVehicule({ clientRepository, vehiculeRepository, locationRepository, tarif });
  const annulerLocation = new AnnulerLocation({ locationRepository, horloge });
  const listerVehiculesDisponibles = new ListerVehiculesDisponibles({ vehiculeRepository, locationRepository });
  const trouverLocation = new TrouverLocation({ locationRepository });

  return creerApp({
    routeurs: [
      { chemin: "/vehicules", routeur: routesVehicules({ listerVehiculesDisponibles }) },
      { chemin: "/locations", routeur: routesLocations({ reserverVehicule, annulerLocation, trouverLocation }) },
    ],
  });
}

export default composerApplication;
