import OneRepMaxCalculator from '../../../components/calculators/OneRepMaxCalculator';
import CalculatorPage from '../../../components/calculators/CalculatorPage';

export default function Page() {
  return (
    <CalculatorPage
      id="one-rep-max"
      title="1RM Calculator"
      subtitle="Work out your max from a set you have already done, without testing it."
    >
      <OneRepMaxCalculator />
    </CalculatorPage>
  );
}
