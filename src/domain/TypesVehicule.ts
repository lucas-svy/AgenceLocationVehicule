const TypesVehicule = Object.freeze({
  CITADINE: 'CITADINE',
  BERLINE: 'BERLINE',
  UTILITAIRE: 'UTILITAIRE'
});

export type TypeVehicule = (typeof TypesVehicule)[keyof typeof TypesVehicule];

export default TypesVehicule;
