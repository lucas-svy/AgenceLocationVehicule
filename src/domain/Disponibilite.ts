import type DatesLocation from "./DatesLocation";
import type Location from "./Location";
import { VehiculeIndisponible } from "./errors";

export function estDisponible(vehiculeId: number | null, locations: Location[], dates: DatesLocation): boolean {
  return !locations.some((location) => location.vehiculeId === vehiculeId && location.bloque(dates));
}

export function verifierDisponibilite(vehiculeId: number | null, locations: Location[], dates: DatesLocation): void {
  if (!estDisponible(vehiculeId, locations, dates)) {
    throw new VehiculeIndisponible("Le véhicule n'est pas disponible sur ces dates.");
  }
}
