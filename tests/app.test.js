const { louer, annuler, vehiculesDisponibles, reinitialiser } = require("../src/app");

const avant = new Date("2027-01-01T00:00:00Z");

beforeEach(() => reinitialiser());

test("louer calcule le montant : jours × tarif de la catégorie", () => {
  const location = louer(1, 1, "2027-01-10", "2027-01-13");
  expect(location.statut).toBe("RESERVEE");
  expect(location.montant).toBe(3 * 3500);
});

test("un véhicule déjà loué sur une période qui chevauche est refusé", () => {
  louer(1, 1, "2027-01-10", "2027-01-13");
  expect(() => louer(2, 1, "2027-01-12", "2027-01-15")).toThrow("non disponible");
});

test("une location peut commencer le jour où la précédente se termine", () => {
  louer(1, 1, "2027-01-10", "2027-01-13");
  expect(louer(2, 1, "2027-01-13", "2027-01-15").statut).toBe("RESERVEE");
});

test("client ou véhicule inconnu, ou dates incohérentes : refus", () => {
  expect(() => louer(99, 1, "2027-01-10", "2027-01-13")).toThrow("Client introuvable");
  expect(() => louer(1, 99, "2027-01-10", "2027-01-13")).toThrow("Véhicule introuvable");
  expect(() => louer(1, 1, "2027-01-13", "2027-01-10")).toThrow("après la date de début");
});

test("l'annulation libère le véhicule", () => {
  const location = louer(1, 1, "2027-01-10", "2027-01-13");
  annuler(location.id, 1, avant);
  expect(location.statut).toBe("ANNULEE");
  expect(louer(2, 1, "2027-01-12", "2027-01-15").statut).toBe("RESERVEE");
});

test("seul le client peut annuler, et seulement avant le début", () => {
  const location = louer(1, 1, "2027-01-10", "2027-01-13");
  expect(() => annuler(location.id, 2, avant)).toThrow("Seul le client");
  expect(() => annuler(location.id, 1, new Date("2027-01-10T08:00:00Z"))).toThrow("déjà commencé");
});

test("vehiculesDisponibles exclut les véhicules réservés et filtre par catégorie", () => {
  louer(1, 1, "2027-01-10", "2027-01-13");
  expect(vehiculesDisponibles("2027-01-11", "2027-01-12").map((v) => v.id)).toEqual([2, 3]);
  expect(vehiculesDisponibles("2027-01-11", "2027-01-12", "BERLINE").map((v) => v.id)).toEqual([2]);
});
