import request from "supertest";
import type { Express } from "express";
import composerApplication from "../../src/infrastructure/composition";

const AVANT_LOCATION = new Date("2027-01-01T00:00:00Z");
let maintenant: Date;
let app: Express;

beforeEach(() => {
  maintenant = AVANT_LOCATION;
  app = composerApplication({ horloge: () => maintenant });
});

const reserver = (clientId: unknown, vehiculeId: unknown, debut: string, fin: string) =>
  request(app).post("/locations").send({ clientId, vehiculeId, debut, fin });
const annuler = (locationId: number, clientId: number) =>
  request(app).post(`/locations/${locationId}/annulation`).send({ clientId });
const disponibles = (query: Record<string, string>) => request(app).get("/vehicules/disponibles").query(query);

test("réserver calcule le prix : jours × prix journalier du véhicule", async () => {
  const res = await reserver(1, 1, "2027-01-10", "2027-01-13");
  expect(res.status).toBe(201);
  expect(res.headers.location).toBe(`/locations/${res.body.id}`);
  expect(res.body).toMatchObject({
    clientId: 1, vehiculeId: 1, dateDebut: "2027-01-10", dateFin: "2027-01-13",
    nombreDeJours: 3, prix: 105, statut: "RESERVEE", dateAnnulation: null,
  });
});

test("une location de 7 jours ou plus a 5 % de remise", async () => {
  expect((await reserver(1, 1, "2027-01-10", "2027-01-16")).body.prix).toBe(210);
  expect((await reserver(1, 1, "2027-02-10", "2027-02-17")).body.prix).toBe(232.75);
});

test("la location réservée peut être consultée", async () => {
  const { body } = await reserver(1, 1, "2027-01-10", "2027-01-13");
  const res = await request(app).get(`/locations/${body.id}`);
  expect(res.status).toBe(200);
  expect(res.body).toEqual(body);
});

test("un véhicule déjà loué sur une période qui chevauche est refusé", async () => {
  await reserver(1, 1, "2027-01-10", "2027-01-13");
  const res = await reserver(2, 1, "2027-01-12", "2027-01-15");
  expect(res.status).toBe(409);
  expect(res.body.erreur).toBe("VehiculeIndisponible");
});

test("une location peut commencer le jour où la précédente se termine", async () => {
  await reserver(1, 1, "2027-01-10", "2027-01-13");
  const res = await reserver(2, 1, "2027-01-13", "2027-01-15");
  expect(res.status).toBe(201);
});

test("client, véhicule ou location inconnus : 404", async () => {
  expect((await reserver(99, 1, "2027-01-10", "2027-01-13")).body.message).toBe("Client introuvable.");
  expect((await reserver(1, 99, "2027-01-10", "2027-01-13")).status).toBe(404);
  expect((await request(app).get("/locations/42")).status).toBe(404);
  expect((await annuler(42, 1)).status).toBe(404);
});

test("données incohérentes : 400", async () => {
  expect((await reserver(1, 1, "2027-01-13", "2027-01-10")).body.message).toMatch("après la date de début");
  expect((await reserver(1, 1, "10/01/2027", "2027-01-13")).status).toBe(400);
  expect((await reserver(1, 1, "2027-02-30", "2027-03-02")).body.message).toMatch("debut doit être une date valide");
  expect((await reserver("abc", 1, "2027-01-10", "2027-01-13")).status).toBe(400);
  expect((await request(app).post("/locations")).status).toBe(400);
  expect((await disponibles({ debut: "2027-01-10", fin: "2027-01-13", type: "AVION" })).status).toBe(400);
  expect((await disponibles({})).status).toBe(400);
});

test("l'annulation libère le véhicule", async () => {
  const { body } = await reserver(1, 1, "2027-01-10", "2027-01-13");
  const res = await annuler(body.id, 1);
  expect(res.status).toBe(200);
  expect(res.body.statut).toBe("ANNULEE");
  expect(res.body.dateAnnulation).toBe(AVANT_LOCATION.toISOString());
  expect((await reserver(2, 1, "2027-01-12", "2027-01-15")).status).toBe(201);
});

test("seul le client peut annuler", async () => {
  const { body } = await reserver(1, 1, "2027-01-10", "2027-01-13");
  const res = await annuler(body.id, 2);
  expect(res.status).toBe(403);
});

test("on ne peut pas annuler une location commencée", async () => {
  const { body } = await reserver(1, 1, "2027-01-10", "2027-01-13");
  maintenant = new Date("2027-01-10T08:00:00Z");
  const res = await annuler(body.id, 1);
  expect(res.status).toBe(409);
  expect(res.body.message).toMatch("déjà commencé");
});

test("on ne peut pas annuler deux fois", async () => {
  const { body } = await reserver(1, 1, "2027-01-10", "2027-01-13");
  await annuler(body.id, 1);
  const res = await annuler(body.id, 1);
  expect(res.status).toBe(409);
  expect(res.body.erreur).toBe("TransitionInterdite");
});

test("les véhicules disponibles excluent les véhicules réservés et se filtrent par type", async () => {
  await reserver(1, 1, "2027-01-10", "2027-01-13");
  const tous = await disponibles({ debut: "2027-01-11", fin: "2027-01-12" });
  expect(tous.status).toBe(200);
  expect(tous.body.map((v: { id: number }) => v.id)).toEqual([2, 3]);
  expect(tous.body[0]).toMatchObject({ marque: "Peugeot", modele: "508", prixJournalier: 60 });

  const berlines = await disponibles({ debut: "2027-01-11", fin: "2027-01-12", type: "BERLINE" });
  expect(berlines.body.map((v: { id: number }) => v.id)).toEqual([2]);
});
