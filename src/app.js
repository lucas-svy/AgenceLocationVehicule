
const UN_JOUR = 24 * 60 * 60 * 1000;

const tarifs = { CITADINE: 3500, BERLINE: 6000, UTILITAIRE: 8000 }; // en centimes par jour

let clients = [];
let vehicules = [];
let locations = [];
let prochainId = 1;

function reinitialiser() {
  clients = [
    { id: 1, nom: "Martin", prenom: "Alice", email: "alice.martin@example.com" },
    { id: 2, nom: "Durand", prenom: "Bruno", email: "bruno.durand@example.com" },
  ];
  vehicules = [
    { id: 1, immatriculation: "AA-123-AA", modele: "Renault Clio", categorie: "CITADINE" },
    { id: 2, immatriculation: "BB-456-BB", modele: "Peugeot 508", categorie: "BERLINE" },
    { id: 3, immatriculation: "CC-789-CC", modele: "Renault Master", categorie: "UTILITAIRE" },
  ];
  locations = [];
  prochainId = 1;
}

function louer(clientId, vehiculeId, debut, fin) {
  const client = clients.find((c) => c.id === clientId);
  if (!client) throw new Error("Client introuvable");

  const vehicule = vehicules.find((v) => v.id === vehiculeId);
  if (!vehicule) throw new Error("Véhicule introuvable");

  const dateDebut = new Date(debut);
  const dateFin = new Date(fin);
  if (isNaN(dateDebut) || isNaN(dateFin)) throw new Error("Dates invalides");
  if (dateFin <= dateDebut) throw new Error("La date de fin doit être après la date de début");

  for (const l of locations) {
    if (l.vehiculeId === vehiculeId && l.statut === "RESERVEE" && l.dateDebut < dateFin && dateDebut < l.dateFin) {
      throw new Error("Véhicule non disponible sur cette période");
    }
  }

  const jours = Math.round((dateFin - dateDebut) / UN_JOUR);
  const location = {
    id: prochainId++,
    clientId,
    vehiculeId,
    dateDebut,
    dateFin,
    montant: jours * tarifs[vehicule.categorie],
    statut: "RESERVEE",
    dateAnnulation: null,
  };
  locations.push(location);
  return location;
}

function annuler(locationId, clientId, maintenant = new Date()) {
  const location = locations.find((l) => l.id === locationId);
  if (!location) throw new Error("Location introuvable");
  if (location.clientId !== clientId) throw new Error("Seul le client de la location peut l'annuler");
  if (location.statut === "ANNULEE") throw new Error("Location déjà annulée");
  if (maintenant >= location.dateDebut) throw new Error("La location a déjà commencé");

  location.statut = "ANNULEE";
  location.dateAnnulation = maintenant;
  return location;
}

function vehiculesDisponibles(debut, fin, categorie = null) {
  const dateDebut = new Date(debut);
  const dateFin = new Date(fin);
  return vehicules.filter((v) => {
    if (categorie && v.categorie !== categorie) return false;
    return !locations.some((l) => l.vehiculeId === v.id && l.statut === "RESERVEE" && l.dateDebut < dateFin && dateDebut < l.dateFin);
  });
}

reinitialiser();

if (require.main === module) {
  const maintenant = new Date("2026-12-18T09:00:00Z");

  const location = louer(1, 1, "2027-01-10", "2027-01-13");
  console.log("Location réservée :", location, `→ ${(location.montant / 100).toFixed(2)} €`);

  try {
    louer(2, 1, "2027-01-12", "2027-01-15");
  } catch (e) {
    console.log(`Refusé : ${e.message}`);
  }

  annuler(location.id, 1, maintenant);
  console.log("Après annulation :", location.statut);

  const relocation = louer(2, 1, "2027-01-12", "2027-01-15");
  console.log("Nouvelle location :", relocation.statut, `→ ${(relocation.montant / 100).toFixed(2)} €`);
}

module.exports = { louer, annuler, vehiculesDisponibles, reinitialiser, tarifs };
