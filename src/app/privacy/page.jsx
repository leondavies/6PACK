import PageHeader from '../../components/PageHeader';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Learn how 6Pack NZ collects, uses, and protects your personal information. We are committed to protecting your privacy and complying with New Zealand privacy laws.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.6pack.co.nz/privacy/',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy policy" intro="Last updated 2 January 2027." />
      <div className="wrap pb-20 pt-4">

          <div className="prose prose-lg max-w-2xl">
            <h2>1. Introduction</h2>
            <p>
              6Pack NZ ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <a href="https://www.6pack.co.nz" className="link">www.6pack.co.nz</a> and use our fitness tools and services.
            </p>
            <p>
              We comply with the New Zealand Privacy Act 2020 and take our responsibilities seriously regarding your personal information.
            </p>

            <h2>2. Information We Collect</h2>
            
            <h3>2.1 Information You Provide</h3>
            <p>When you use our calculators and tools, you may provide:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Personal measurements (height, weight, age, gender)</li>
              <li>Fitness goals and activity levels</li>
              <li>Email address (if you ask for a plan by email, join our mailing list or ask to hear about our six pack program)</li>
              <li>Contact information (if you reach out to us)</li>
            </ul>

            <h3>2.2 Automatically Collected Information</h3>
            <p>When you visit our website, we automatically collect:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>IP address and location data</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Pages visited and time spent</li>
              <li>Referral source</li>
            </ul>

            <h3>2.3 Cookies and Tracking Technologies</h3>
            <p>
              We use cookies, web beacons, and similar tracking technologies to enhance your experience. These include:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li><strong>Essential Cookies:</strong> Required for site functionality</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how you use our site (Google Analytics, Vercel Analytics)</li>
              <li><strong>Functional Cookies:</strong> Remember your preferences and calculator results</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Provide and improve our fitness calculators and tools</li>
              <li>Personalize your experience on our website</li>
              <li>Send you newsletters and updates (with your consent)</li>
              <li>Respond to your inquiries and support requests</li>
              <li>Analyze usage patterns and improve our services</li>
              <li>Detect and prevent fraud or abuse</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>4. Data Storage and Security</h2>
            <p>
              Your calculator results and preferences are stored locally in your browser using localStorage technology. This means:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Saved results stay on your device and are not sent to our servers</li>
              <li>Clearing your browser data will delete saved results</li>
              <li>We cannot access or recover your locally stored data</li>
            </ul>
            <p>
              The workout planner saves your answers and plan in the same way. It does not save your answers to the
              safety questions at all.
            </p>
            <p>
              If you ask us to email you a plan, we send your address, your planner answers and any swaps to our server to
              build it. The answers to the safety questions are not included. Our email provider, Brevo, sends it and keeps
              a record of the emails it sends. We add you to our mailing list only if you tick the box and then confirm from
              your inbox. Every newsletter has an unsubscribe link, and you can ask us to delete your address at any time.
            </p>
            <p>
              If you ask us to tell you when the six pack program is ready, we email you a link and add you to a separate list
              only after you confirm. We use that list for news about the program and nothing else.
            </p>
            <p>
              Brevo also records when the emails we send you are opened and which links in them are clicked. It does this
              with a small invisible image and by sending links through its own address first.
            </p>
            <p>
              If you accept analytics cookies, we record which tools you use, what you share and which of our buttons you
              click. For the workout planner this includes your goal, experience, training days, session length,
              equipment, extra focus and any exercises you swap. We never send analytics your body measurements,
              calculator results, answers to the safety questions or the movements you leave out.
            </p>
            <p>
              For data we do collect (analytics, emails), we implement industry-standard security measures including encryption, secure servers, and regular security audits.
            </p>

            <h2>5. Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li><strong>Google Analytics:</strong> Website analytics and user behavior tracking</li>
              <li><strong>Google Tag Manager:</strong> Managing marketing and analytics tags</li>
              <li><strong>Vercel Analytics:</strong> Performance monitoring</li>
              <li><strong>Brevo:</strong> Sending emails and storing our mailing list</li>
              <li><strong>Google Places API:</strong> Gym location data</li>
              <li><strong>Unsplash:</strong> High-quality images for articles</li>
            </ul>
            <p>
              These services have their own privacy policies. We encourage you to review them.
            </p>

            <h2>6. Your Rights</h2>
            <p>Under New Zealand privacy law, you have the right to:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li><strong>Access:</strong> Request a copy of your personal information</li>
              <li><strong>Correction:</strong> Request correction of inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Object:</strong> Object to processing of your personal information</li>
              <li><strong>Portability:</strong> Request transfer of your data to another service</li>
              <li><strong>Withdraw Consent:</strong> Unsubscribe from our communications at any time</li>
            </ul>
            <p>
              To exercise these rights, contact us at <a href="mailto:info@6pack.co.nz" className="link">info@6pack.co.nz</a>
            </p>

            <h2>7. Children's Privacy</h2>
            <p>
              Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
            </p>

            <h2>8. International Data Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries outside New Zealand, including the United States where our hosting provider (Vercel) and analytics services are located. We ensure appropriate safeguards are in place for such transfers.
            </p>

            <h2>9. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. Your continued use of our services after changes constitutes acceptance of the updated policy.
            </p>

            <h2>10. Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy, please contact us:
            </p>
            <div className="border-l-4 border-ink pl-5">
              <p><strong>Email:</strong> <a href="mailto:info@6pack.co.nz" className="link">info@6pack.co.nz</a></p>
              <p><strong>General Inquiries:</strong> <a href="mailto:info@6pack.co.nz" className="link">info@6pack.co.nz</a></p>
              <p><strong>Location:</strong> New Zealand</p>
            </div>

            <h2>11. Complaints</h2>
            <p>
              If you have a complaint about our handling of your personal information, please contact us first at <a href="mailto:info@6pack.co.nz" className="link">info@6pack.co.nz</a>. If you are not satisfied with our response, you may lodge a complaint with the New Zealand Privacy Commissioner at <a href="https://www.privacy.org.nz" className="link" target="_blank" rel="noopener noreferrer">www.privacy.org.nz</a>
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-600 text-center">
              By using 6Pack NZ, you acknowledge that you have read and understood this Privacy Policy.
            </p>
          </div>
      </div>
    </>
  );
}
