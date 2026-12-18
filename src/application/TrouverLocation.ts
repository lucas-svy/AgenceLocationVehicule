import type Location from "../domain/Location";
import type { LocationRepository } from "./ports";
import { RessourceIntrouvable } from "./errors";

class TrouverLocation {
  locationRepository: LocationRepository;

  constructor({ locationRepository }: { locationRepository: LocationRepository }) {
    this.locationRepository = locationRepository;
  }

  async executer({ locationId }: { locationId: number }): Promise<Location> {
    const location = await this.locationRepository.trouverParId(locationId);
    if (!location) throw new RessourceIntrouvable("Location introuvable.");
    return location;
  }
}

export default TrouverLocation;
