import DatesLocation from "../domain/DatesLocation";
import Location from "../domain/Location";
import type { Tarif } from "../domain/CalculTarif";
import { verifierDisponibilite } from "../domain/Disponibilite";
import type { ClientRepository, LocationRepository, VehiculeRepository } from "./ports";
import { RessourceIntrouvable } from "./errors";

class ReserverVehicule {
  clientRepository: ClientRepository;
  vehiculeRepository: VehiculeRepository;
  locationRepository: LocationRepository;
  tarif: Tarif;

  constructor({ clientRepository, vehiculeRepository, locationRepository, tarif }: {
    clientRepository: ClientRepository;
    vehiculeRepository: VehiculeRepository;
    locationRepository: LocationRepository;
    tarif: Tarif;
  }) {
    this.clientRepository = clientRepository;
    this.vehiculeRepository = vehiculeRepository;
    this.locationRepository = locationRepository;
    this.tarif = tarif;
  }

  async executer({ clientId, vehiculeId, debut, fin }: { clientId: number; vehiculeId: number; debut: Date; fin: Date }): Promise<Location> {
    const client = await this.clientRepository.trouverParId(clientId);
    if (!client) throw new RessourceIntrouvable("Client introuvable.");

    const vehicule = await this.vehiculeRepository.trouverParId(vehiculeId);
    if (!vehicule) throw new RessourceIntrouvable("Véhicule introuvable.");

    const dates = new DatesLocation(debut, fin);
    const locationsDuVehicule = await this.locationRepository.listerParVehicule(vehicule.id);
    verifierDisponibilite(vehicule.id, locationsDuVehicule, dates);

    const prix = this.tarif.calculer(vehicule, dates);  
    const location = Location.reserver({ clientId: client.id, vehicule, dates, prix });
    return this.locationRepository.enregistrer(location);
  }
}

export default ReserverVehicule;
