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
      <PageHeader title="Confirm your email" intro="One click and you’re on the list you asked to join. You can unsubscribe at any time." />
      <ConfirmEmail />
    </>
  );
}
