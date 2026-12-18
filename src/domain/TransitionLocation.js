const StatutLocation = require("./StatutLocation");
const { TransitionInterdite } = require("./errors");

const TRANSITIONS = Object.freeze({
  [StatutLocation.RESERVEE]: [StatutLocation.EN_COURS, StatutLocation.ANNULEE],
  [StatutLocation.EN_COURS]: [StatutLocation.TERMINEE],
  [StatutLocation.TERMINEE]: [],
  [StatutLocation.ANNULEE]: [],
});

function transitionPossible(de, vers) {
  return TRANSITIONS[de] !== undefined && TRANSITIONS[de].includes(vers);
}

function verifierTransition(de, vers) {
  if (!transitionPossible(de, vers)) {
    throw new TransitionInterdite(`Transition interdite : ${de} -> ${vers}.`);
  }
}

module.exports = { TRANSITIONS, transitionPossible, verifierTransition };
