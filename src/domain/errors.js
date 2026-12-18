// Erreurs métier : chacune porte un nom explicite pour être reconnue par l'appelant.
class ErreurMetier extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

class DonneesInvalides extends ErreurMetier {}
class VehiculeIndisponible extends ErreurMetier {}
class TransitionInterdite extends ErreurMetier {}
class AnnulationImpossible extends ErreurMetier {}
class OperationNonAutorisee extends ErreurMetier {}

module.exports = {
  ErreurMetier,
  DonneesInvalides,
  VehiculeIndisponible,
  TransitionInterdite,
  AnnulationImpossible,
  OperationNonAutorisee,
};
