import { notFound } from 'next/navigation';
import {
  calculatorLandingPages,
  getLandingPage,
  buildLandingMetadata,
} from '../../../../data/calculatorLandingPages';
import BmrCalculator from '../../../../components/calculators/BmrCalculator';
import CalculatorLandingTemplate from '../../../../components/calculators/CalculatorLandingTemplate';

const CALCULATOR = 'bmr';

export function generateStaticParams() {
  return (calculatorLandingPages[CALCULATOR] || []).map((v) => ({ variant: v.slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  return buildLandingMetadata(CALCULATOR, params.variant);
}

export default async function BmrLandingPage(props) {
  const params = await props.params;
  const page = getLandingPage(CALCULATOR, params.variant);
  if (!page) return notFound();

  return (
    <CalculatorLandingTemplate page={page} calculatorName="BMR Calculator" basePath="/calculators/bmr">
      <BmrCalculator prefill={page.prefill} />
    </CalculatorLandingTemplate>
  );
}
