export class ErreurMetier extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class DonneesInvalides extends ErreurMetier {}
export class VehiculeIndisponible extends ErreurMetier {}
export class TransitionInterdite extends ErreurMetier {}
export class AnnulationImpossible extends ErreurMetier {}
export class OperationNonAutorisee extends ErreurMetier {}
