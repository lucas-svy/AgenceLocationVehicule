import StatutLocation, { type Statut } from "./StatutLocation";
import { TransitionInterdite } from "./errors";

export const TRANSITIONS: Readonly<Record<Statut, readonly Statut[]>> = Object.freeze({
  [StatutLocation.RESERVEE]: [StatutLocation.EN_COURS, StatutLocation.ANNULEE],
  [StatutLocation.EN_COURS]: [StatutLocation.TERMINEE],
  [StatutLocation.TERMINEE]: [],
  [StatutLocation.ANNULEE]: [],
});

export function transitionPossible(de: Statut, vers: Statut): boolean {
  return TRANSITIONS[de] !== undefined && TRANSITIONS[de].includes(vers);
}

export function verifierTransition(de: Statut, vers: Statut): void {
  if (!transitionPossible(de, vers)) {
    throw new TransitionInterdite(`Transition interdite : ${de} -> ${vers}.`);
  }
}
