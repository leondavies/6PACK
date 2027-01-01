import { Activity, Dumbbell, Target } from 'lucide-react';
import OneRepMaxCalculator from '../../../components/calculators/OneRepMaxCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="one-rep-max"
      title="1RM Calculator"
      subtitle="Calculate your one-rep max and plan your strength training zones."
      badges={[
        { icon: Dumbbell, label: 'Multiple formulas' },
        { icon: Target, label: 'Training zones included' },
        { icon: Activity, label: 'Exercise-specific tips' },
      ]}
    >
      <OneRepMaxCalculator />
    </CalculatorPage>
  );
}
