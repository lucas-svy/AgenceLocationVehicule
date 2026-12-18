import type { NextFunction, Request, Response } from "express";
import {
  ErreurMetier,
  DonneesInvalides,
  VehiculeIndisponible,
  TransitionInterdite,
  AnnulationImpossible,
  OperationNonAutorisee,
} from "../../../domain/errors";
import { RessourceIntrouvable } from "../../../application/errors";

const CODES_HTTP = new Map<typeof ErreurMetier, number>([
  [DonneesInvalides, 400],
  [OperationNonAutorisee, 403],
  [RessourceIntrouvable, 404],
  [VehiculeIndisponible, 409],
  [TransitionInterdite, 409],
  [AnnulationImpossible, 409],
]);

function codeHttpPour(erreur: ErreurMetier): number {
  for (const [TypeErreur, code] of CODES_HTTP) {
    if (erreur instanceof TypeErreur) return code;
  }
  return 422;
}

function gestionErreurs(erreur: Error & { type?: string }, req: Request, res: Response, next: NextFunction) {
  if (erreur instanceof ErreurMetier) {
    return res.status(codeHttpPour(erreur)).json({ erreur: erreur.name, message: erreur.message });
  }

  if (erreur.type === "entity.parse.failed") {
    return res.status(400).json({ erreur: "JsonInvalide", message: "Le corps de la requête n'est pas un JSON valide." });
  }

  console.error(erreur);
  return res.status(500).json({ erreur: "ErreurInterne", message: "Une erreur interne est survenue." });
}

export default gestionErreurs;
