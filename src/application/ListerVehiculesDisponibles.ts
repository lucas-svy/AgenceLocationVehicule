import DatesLocation from "../domain/DatesLocation";
import TypesVehicule from "../domain/TypesVehicule";
import type Vehicule from "../domain/Vehicule";
import { estDisponible } from "../domain/Disponibilite";
import { DonneesInvalides } from "../domain/errors";
import type { LocationRepository, VehiculeRepository } from "./ports";

class ListerVehiculesDisponibles {
  vehiculeRepository: VehiculeRepository;
  locationRepository: LocationRepository;

  constructor({ vehiculeRepository, locationRepository }: { vehiculeRepository: VehiculeRepository; locationRepository: LocationRepository }) {
    this.vehiculeRepository = vehiculeRepository;
    this.locationRepository = locationRepository;
  }

  async executer({ debut, fin, type = null }: { debut: Date; fin: Date; type?: string | null }): Promise<Vehicule[]> {
    if (type !== null && !Object.values<string>(TypesVehicule).includes(type)) {
      throw new DonneesInvalides("Le type de véhicule doit être un des TypesVehicule.");
    }

    const dates = new DatesLocation(debut, fin);
    const vehicules = await this.vehiculeRepository.lister();
    const locations = await this.locationRepository.lister();

    return vehicules.filter((vehicule) => (type === null || vehicule.type === type) && estDisponible(vehicule.id, locations, dates));
  }
}

export default ListerVehiculesDisponibles;
