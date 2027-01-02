import IdealWeightCalculator from '../../../components/calculators/IdealWeightCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="ideal-weight"
      title="Ideal Weight Calculator"
      subtitle="Four formulas and the healthy BMI range, side by side for your height."
    >
      <IdealWeightCalculator />
    </CalculatorPage>
  );
}
