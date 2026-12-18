import type Client from "../domain/Client";
import type Location from "../domain/Location";
import type Vehicule from "../domain/Vehicule";

export interface ClientRepository {
  trouverParId(id: number): Promise<Client | null>;
}

export interface VehiculeRepository {
  trouverParId(id: number): Promise<Vehicule | null>;
  lister(): Promise<Vehicule[]>;
}

export interface LocationRepository {
  trouverParId(id: number): Promise<Location | null>;
  lister(): Promise<Location[]>;
  listerParVehicule(vehiculeId: number | null): Promise<Location[]>;
  enregistrer(location: Location): Promise<Location>;
}
