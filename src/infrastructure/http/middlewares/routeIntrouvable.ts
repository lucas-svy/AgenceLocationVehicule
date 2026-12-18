import type { Request, Response } from "express";

function routeIntrouvable(req: Request, res: Response) {
  res.status(404).json({ erreur: "RouteIntrouvable", message: `Route ${req.method} ${req.originalUrl} introuvable.` });
}

export default routeIntrouvable;
