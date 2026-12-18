const { VehiculeIndisponible } = require("./errors");

function estDisponible(vehiculeId, locations, dates) {
  return !locations.some((location) => location.vehiculeId === vehiculeId && location.bloque(dates));
}

function verifierDisponibilite(vehiculeId, locations, dates) {
  if (!estDisponible(vehiculeId, locations, dates)) {
    throw new VehiculeIndisponible("Le véhicule n'est pas disponible sur ces dates.");
  }
}

module.exports = { estDisponible, verifierDisponibilite };
