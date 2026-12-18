import type Location from "../../../domain/Location";
import RepositoryMemoire from "./RepositoryMemoire";

class LocationRepositoryMemoire extends RepositoryMemoire<Location> {
  async listerParVehicule(vehiculeId: number | null): Promise<Location[]> {
    return [...this.entites.values()].filter((l) => l.vehiculeId === vehiculeId);
  }
}

export default LocationRepositoryMemoire;
