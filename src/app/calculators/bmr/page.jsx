import BmrCalculator from '../../../components/calculators/BmrCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="bmr"
      title="BMR Calculator"
      subtitle="Find out how many calories you burn at rest and on a normal day."
    >
      <BmrCalculator />
    </CalculatorPage>
  );
}
