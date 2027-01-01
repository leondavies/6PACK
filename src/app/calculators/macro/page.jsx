import { Activity, Apple, Target } from 'lucide-react';
import MacroCalculator from '../../../components/calculators/MacroCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="macro"
      title="Macro Calculator"
      subtitle="Calculate your daily macronutrient needs for optimal nutrition and results."
      badges={[
        { icon: Apple, label: 'Goal-specific ratios' },
        { icon: Target, label: 'Personalised targets' },
        { icon: Activity, label: 'Activity level adjusted' },
      ]}
    >
      <MacroCalculator />
    </CalculatorPage>
  );
}
