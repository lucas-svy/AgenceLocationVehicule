import type DatesLocation from "./DatesLocation";
import Prix from "./Prix";
import type Vehicule from "./Vehicule";

export interface Tarif {
  calculer(vehicule: Vehicule, dates: DatesLocation): Prix;
}

export class TarifJournalier implements Tarif {
  calculer(vehicule: Vehicule, dates: DatesLocation): Prix {
    const centimes = vehicule.prixJournalier.montant * dates.nombreDeJours();
    return new Prix(centimes / 100);
  }
}

export class TarifHebdomadaire implements Tarif {
  constructor(
    private readonly tarifDeBase: Tarif,
    private readonly remiseEnPourcentage: number,
  ) {}

  calculer(vehicule: Vehicule, dates: DatesLocation): Prix {
    const prix = this.tarifDeBase.calculer(vehicule, dates);
    return dates.nombreDeJours() >= 7 ? prix.avecRemise(this.remiseEnPourcentage) : prix;
  }
}
