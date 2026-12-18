import { Router } from "express";

function routeSante(): Router {
  const routeur = Router();
  routeur.get("/", (req, res) => res.json({ statut: "ok" }));
  return routeur;
}

export default routeSante;
