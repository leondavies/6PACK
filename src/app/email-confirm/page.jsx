import PageHeader from '../../components/PageHeader';
import ConfirmEmail from '../../components/planner/ConfirmEmail';

export const metadata = {
  title: 'Confirm Your Email',
  description: 'Confirm that you want emails from 6Pack NZ.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.6pack.co.nz/email-confirm/' },
};

export default function ConfirmEmailPage() {
  return (
    <>
      <PageHeader title="Confirm your email" intro="New plans, articles and the occasional offer from 6Pack NZ. You can unsubscribe at any time." />
      <ConfirmEmail />
    </>
  );
}
