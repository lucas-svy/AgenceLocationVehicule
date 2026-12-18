import request from "supertest";
import { Router } from "express";
import creerApp from "../../src/infrastructure/http/app";
import { DonneesInvalides, VehiculeIndisponible, OperationNonAutorisee } from "../../src/domain/errors";

function routeurQuiLeve(erreur: Error) {
  const routeur = Router();
  routeur.get("/", () => {
    throw erreur;
  });
  return routeur;
}

test("GET /sante répond ok", async () => {
  const res = await request(creerApp()).get("/sante");
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ statut: "ok" });
});

test("une route inconnue renvoie 404", async () => {
  const res = await request(creerApp()).get("/inexistante");
  expect(res.status).toBe(404);
  expect(res.body.erreur).toBe("RouteIntrouvable");
});

test.each([
  [new DonneesInvalides("x"), 400],
  [new OperationNonAutorisee("x"), 403],
  [new VehiculeIndisponible("x"), 409],
])("l'erreur métier %p est traduite en %i", async (erreur, code) => {
  const app = creerApp({ routeurs: [{ chemin: "/test", routeur: routeurQuiLeve(erreur) }] });
  const res = await request(app).get("/test");
  expect(res.status).toBe(code);
  expect(res.body).toEqual({ erreur: erreur.name, message: "x" });
});

test("une erreur technique renvoie 500 sans exposer le détail", async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  const app = creerApp({ routeurs: [{ chemin: "/test", routeur: routeurQuiLeve(new Error("secret")) }] });
  const res = await request(app).get("/test");
  expect(res.status).toBe(500);
  expect(res.body.message).not.toContain("secret");
  (console.error as jest.Mock).mockRestore();
});

test("un JSON mal formé renvoie 400", async () => {
  const res = await request(creerApp()).post("/sante").set("Content-Type", "application/json").send("{pas du json");
  expect(res.status).toBe(400);
  expect(res.body.erreur).toBe("JsonInvalide");
});
