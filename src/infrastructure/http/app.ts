import express, { type Express, type Router } from "express";
import routeSante from "./routes/sante";
import routeIntrouvable from "./middlewares/routeIntrouvable";
import gestionErreurs from "./middlewares/gestionErreurs";


function creerApp({ routeurs = [] }: { routeurs?: { chemin: string; routeur: Router }[] } = {}): Express {
  const app = express();

  app.use(express.json());

  app.use("/sante", routeSante());
  for (const { chemin, routeur } of routeurs) {
    app.use(chemin, routeur);
  }

  app.use(routeIntrouvable);
  app.use(gestionErreurs);

  return app;
}

export default creerApp;
