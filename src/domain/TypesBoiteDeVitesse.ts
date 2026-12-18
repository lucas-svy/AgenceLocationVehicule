const TypesBoiteDeVitesse = Object.freeze({
  AUTOMATIQUE: 'AUTOMATIQUE',
  MANUELLE: 'MANUELLE'
});

export type BoiteDeVitesse = (typeof TypesBoiteDeVitesse)[keyof typeof TypesBoiteDeVitesse];

export default TypesBoiteDeVitesse;
