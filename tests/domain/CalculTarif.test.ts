import { TarifJournalier, TarifHebdomadaire } from "../../src/domain/CalculTarif";
import DatesLocation from "../../src/domain/DatesLocation";
import Prix from "../../src/domain/Prix";
import type Vehicule from "../../src/domain/Vehicule";

const vehicule = { prixJournalier: new Prix(35.33) } as Vehicule;
const periode = (jours: number) => new DatesLocation(new Date("2027-01-01T00:00:00Z"), new Date(Date.UTC(2027, 0, 1 + jours)));

test("le tarif journalier vaut prix journalier × nombre de jours", () => {
  expect(new TarifJournalier().calculer(vehicule, periode(3)).montant).toBe(10599);
});

test("le tarif hebdomadaire ne remise pas en dessous de 7 jours", () => {
  const tarif = new TarifHebdomadaire(new TarifJournalier(), 10);
  expect(tarif.calculer(vehicule, periode(6)).montant).toBe(21198);
});

test("le tarif hebdomadaire remise à partir de 7 jours, arrondi au centime", () => {
  const tarif = new TarifHebdomadaire(new TarifJournalier(), 10);
  expect(tarif.calculer(vehicule, periode(7)).montant).toBe(22258);
});
