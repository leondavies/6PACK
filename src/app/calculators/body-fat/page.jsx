import BodyFatCalculator from '../../../components/calculators/BodyFatCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="body-fat"
      title="Body Fat Calculator"
      subtitle="Estimate your body fat with a tape measure, using the U.S. Navy method."
    >
      <BodyFatCalculator />
    </CalculatorPage>
  );
}
