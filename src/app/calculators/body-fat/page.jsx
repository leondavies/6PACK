import { Activity, Target, Users } from 'lucide-react';
import BodyFatCalculator from '../../../components/calculators/BodyFatCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="body-fat"
      title="Body Fat Calculator"
      subtitle="Calculate your body fat percentage using the proven U.S. Navy method."
      badges={[
        { icon: Target, label: 'Navy method' },
        { icon: Users, label: 'Gender-specific formulas' },
        { icon: Activity, label: 'Body composition tracking' },
      ]}
    >
      <BodyFatCalculator />
    </CalculatorPage>
  );
}
