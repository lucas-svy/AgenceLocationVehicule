const StatutLocation = Object.freeze({
  RESERVEE: 'RESERVEE',
  EN_COURS: 'EN_COURS',
  TERMINEE: 'TERMINEE',
  ANNULEE: 'ANNULEE'
});

export type Statut = (typeof StatutLocation)[keyof typeof StatutLocation];

export default StatutLocation;
