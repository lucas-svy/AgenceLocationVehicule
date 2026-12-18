import { Router } from "express";
import type AnnulerLocation from "../../../application/AnnulerLocation";
import type ReserverVehicule from "../../../application/ReserverVehicule";
import type TrouverLocation from "../../../application/TrouverLocation";
import { presenterLocation } from "../presentation";
import { identifiant, date } from "../parametres";

function routesLocations({ reserverVehicule, annulerLocation, trouverLocation }: {
  reserverVehicule: ReserverVehicule;
  annulerLocation: AnnulerLocation;
  trouverLocation: TrouverLocation;
}): Router {
  const routeur = Router();

  routeur.post("/", async (req, res) => {
    const { clientId, vehiculeId, debut, fin } = req.body ?? {};
    const location = await reserverVehicule.executer({
      clientId: identifiant(clientId, "clientId"),
      vehiculeId: identifiant(vehiculeId, "vehiculeId"),
      debut: date(debut, "debut"),
      fin: date(fin, "fin"),
    });
    res.status(201).location(`${req.baseUrl}/${location.id}`).json(presenterLocation(location));
  });

  routeur.get("/:id", async (req, res) => {
    const location = await trouverLocation.executer({ locationId: identifiant(req.params.id, "id") });
    res.json(presenterLocation(location));
  });

  routeur.post("/:id/annulation", async (req, res) => {
    const location = await annulerLocation.executer({
      locationId: identifiant(req.params.id, "id"),
      clientId: identifiant(req.body?.clientId, "clientId"),
    });
    res.json(presenterLocation(location));
  });

  return routeur;
}

export default routesLocations;
