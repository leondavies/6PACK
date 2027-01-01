import { Heart, Scale, Target } from 'lucide-react';
import BmiCalculator from '../../../components/calculators/BmiCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="bmi"
      title="BMI Calculator"
      subtitle="Calculate your Body Mass Index to understand if you're in a healthy weight range."
      badges={[
        { icon: Scale, label: 'Body Mass Index' },
        { icon: Heart, label: 'Healthy range guide' },
        { icon: Target, label: 'Personalised tips' },
      ]}
    >
      <BmiCalculator />
    </CalculatorPage>
  );
}
