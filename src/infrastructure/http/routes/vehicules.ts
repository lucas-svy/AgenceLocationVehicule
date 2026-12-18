import { Router } from "express";
import type ListerVehiculesDisponibles from "../../../application/ListerVehiculesDisponibles";
import { presenterVehicule } from "../presentation";
import { date } from "../parametres";

function routesVehicules({ listerVehiculesDisponibles }: { listerVehiculesDisponibles: ListerVehiculesDisponibles }): Router {
  const routeur = Router();

  routeur.get("/disponibles", async (req, res) => {
    const { debut, fin, type } = req.query;
    const vehicules = await listerVehiculesDisponibles.executer({
      debut: date(debut, "debut"),
      fin: date(fin, "fin"),
      type: (type as string | undefined) ?? null,
    });
    res.json(vehicules.map(presenterVehicule));
  });

  return routeur;
}

export default routesVehicules;
