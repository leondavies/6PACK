// True below a BMI of 18.5, the bottom of the healthy range for adults.
// Used to stop the calculators giving weight-loss targets to underweight people.
export function isUnderweight(height, weight, unit) {
  const metres = (parseFloat(height) * (unit === 'imperial' ? 2.54 : 1)) / 100;
  const kg = parseFloat(weight) * (unit === 'imperial' ? 0.453592 : 1);
  return kg / metres ** 2 < 18.5;
}
