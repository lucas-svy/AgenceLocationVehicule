import type Location from "../domain/Location";
import type { LocationRepository } from "./ports";
import { RessourceIntrouvable } from "./errors";

class AnnulerLocation {
  locationRepository: LocationRepository;
  horloge: () => Date;

  constructor({ locationRepository, horloge = () => new Date() }: { locationRepository: LocationRepository; horloge?: () => Date }) {
    this.locationRepository = locationRepository;
    this.horloge = horloge;
  }

  async executer({ locationId, clientId }: { locationId: number; clientId: number }): Promise<Location> {
    const location = await this.locationRepository.trouverParId(locationId);
    if (!location) throw new RessourceIntrouvable("Location introuvable.");

    location.annuler(clientId, this.horloge());
    return this.locationRepository.enregistrer(location);
  }
}

export default AnnulerLocation;
