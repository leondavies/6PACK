import { Activity, Heart, Target } from 'lucide-react';
import BmrCalculator from '../../../components/calculators/BmrCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="bmr"
      title="BMR Calculator"
      subtitle="Calculate your Basal Metabolic Rate and daily calorie needs."
      badges={[
        { icon: Heart, label: 'Mifflin-St Jeor equation' },
        { icon: Target, label: 'Personalised recommendations' },
        { icon: Activity, label: 'Activity level included' },
      ]}
    >
      <BmrCalculator />
    </CalculatorPage>
  );
}
