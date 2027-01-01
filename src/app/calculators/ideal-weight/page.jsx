import { Target, TrendingUp, Users } from 'lucide-react';
import IdealWeightCalculator from '../../../components/calculators/IdealWeightCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="ideal-weight"
      title="Ideal Weight Calculator"
      subtitle="Find your ideal weight range using four established formulas."
      badges={[
        { icon: TrendingUp, label: 'Multiple formulas' },
        { icon: Target, label: 'Healthy BMI range' },
        { icon: Users, label: 'Gender-specific' },
      ]}
    >
      <IdealWeightCalculator />
    </CalculatorPage>
  );
}
