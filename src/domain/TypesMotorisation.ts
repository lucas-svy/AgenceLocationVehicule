const TypesMotorisation = Object.freeze({
  DIESEL: 'DIESEL',
  ESSENCE: 'ESSENCE',
  ELECTRIQUE: 'ELECTRIQUE',
  HYBRIDE: 'HYBRIDE'
});

export type Motorisation = (typeof TypesMotorisation)[keyof typeof TypesMotorisation];

export default TypesMotorisation;
