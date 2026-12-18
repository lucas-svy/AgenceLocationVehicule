import { DonneesInvalides } from "../../domain/errors";

export function identifiant(valeur: unknown, nom: string): number {
  const nombre = typeof valeur === "string" && valeur.trim() !== "" ? Number(valeur) : valeur;
  if (!Number.isInteger(nombre) || (nombre as number) <= 0) {
    throw new DonneesInvalides(`${nom} doit être un identifiant entier positif.`);
  }
  return nombre as number;
}

const FORMAT_JOUR = /^\d{4}-\d{2}-\d{2}$/;

export function date(valeur: unknown, nom: string): Date {
  const resultat = typeof valeur === "string" && FORMAT_JOUR.test(valeur) ? new Date(`${valeur}T00:00:00Z`) : null;
  if (!resultat || isNaN(resultat.getTime()) || resultat.toISOString().slice(0, 10) !== valeur) {
    throw new DonneesInvalides(`${nom} doit être une date valide au format AAAA-MM-JJ.`);
  }
  return resultat;
}
