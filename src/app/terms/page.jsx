import PageHeader from '../../components/PageHeader';

export const metadata = {
  title: 'Terms of Service',
  description: 'Terms and conditions for using the 6Pack NZ fitness platform, calculators, and services.',
  alternates: {
    canonical: 'https://www.6pack.co.nz/terms/',
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of service" intro="Last updated 1 January 2025." />
      <div className="wrap pb-20 pt-4">

          <div className="prose prose-lg max-w-2xl text-gray-700 space-y-6">
            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using 6Pack NZ (www.6pack.co.nz), you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>

            <h2>2. Service Description</h2>
            <p>6Pack NZ provides:</p>
            <ul className="list-disc pl-6">
              <li>Free fitness calculators (BMI, BMR, Macro, Body Fat, 1RM, Ideal Weight)</li>
              <li>Educational fitness articles and guides</li>
              <li>Workout plans and training information</li>
              <li>Gym finder tool for New Zealand</li>
            </ul>

            <h2>3. User Responsibilities</h2>
            <p>You agree to:</p>
            <ul className="list-disc pl-6">
              <li>Provide accurate information when using our calculators</li>
              <li>Use our services for lawful purposes only</li>
              <li>Not attempt to harm, disable, or overburden our servers</li>
              <li>Not scrape, copy, or redistribute our content without permission</li>
              <li>Consult healthcare professionals before starting any fitness program</li>
            </ul>

            <h2>4. Medical Disclaimer</h2>
            <p className="text-ink font-semibold">
              Our calculators and content are for informational purposes only and do not constitute medical advice. Always consult with qualified healthcare professionals before starting any fitness or nutrition program.
            </p>

            <h2>5. Intellectual Property</h2>
            <p>All content on 6Pack NZ, including text, graphics, logos, and software, is owned by 6Pack NZ and protected by New Zealand and international copyright laws.</p>

            <h2>6. Limitation of Liability</h2>
            <p>
              6Pack NZ and its creators are not liable for any injuries, damages, or losses resulting from your use of our services, calculators, or following our advice. Use at your own risk.
            </p>

            <h2>7. Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Continued use of our services constitutes acceptance of updated terms.</p>

            <h2>8. Governing Law</h2>
            <p>These terms are governed by New Zealand law. Any disputes will be resolved in New Zealand courts.</p>

            <h2>9. Contact</h2>
            <div className="border-l-4 border-ink pl-5">
              <p><strong>Email:</strong> <a href="mailto:info@6pack.co.nz" className="link">info@6pack.co.nz</a></p>
            </div>
          </div>
      </div>
    </>
  );
}
