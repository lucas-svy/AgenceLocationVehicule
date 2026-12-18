class RepositoryMemoire<T extends { id: number | null }> {
  entites: Map<number, T>;
  prochainId: number;

  constructor(entites: T[] = []) {
    this.entites = new Map();
    this.prochainId = 1;
    for (const entite of entites) this._stocker(entite);
  }

  _stocker(entite: T): T {
    if (entite.id === null || entite.id === undefined) {
      entite.id = this.prochainId;
    }
    this.prochainId = Math.max(this.prochainId, entite.id + 1);
    this.entites.set(entite.id, entite);
    return entite;
  }

  async trouverParId(id: number): Promise<T | null> {
    return this.entites.get(id) ?? null;
  }

  async lister(): Promise<T[]> {
    return [...this.entites.values()];
  }

  async enregistrer(entite: T): Promise<T> {
    return this._stocker(entite);
  }
}

export default RepositoryMemoire;
