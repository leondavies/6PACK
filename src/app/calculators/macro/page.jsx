import MacroCalculator from '../../../components/calculators/MacroCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="macro"
      title="Macro Calculator"
      subtitle="Get daily calories, protein, carbs and fat for losing fat, holding steady or building muscle."
    >
      <MacroCalculator />
    </CalculatorPage>
  );
}
