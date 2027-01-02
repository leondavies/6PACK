import BmiCalculator from '../../../components/calculators/BmiCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="bmi"
      title="BMI Calculator"
      subtitle="Check where your weight sits for your height. It takes ten seconds and has real limits if you lift."
    >
      <BmiCalculator />
    </CalculatorPage>
  );
}
