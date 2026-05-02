export default function PrivacyPolicy() {
  return (
    <div className="pt-32 pb-24 bg-brand-light min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-serif text-brand-navy mb-8 border-b pb-4">Privacy Policy</h1>
        
        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p>
            Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">1. Information We Collect</h2>
          <p>
            When you interact with Krishna Tour & Travels, we may collect personal information such as your name, phone number, email address, and pickup/drop-off locations. This information is primarily collected when you contact us via WhatsApp, phone call, or email.
          </p>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">2. How We Use Your Information</h2>
          <p>
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide and manage your travel bookings.</li>
            <li>Communicate with you regarding your trip details, driver information, and schedules.</li>
            <li>Respond to your inquiries and offer customer support.</li>
            <li>Improve our services based on your feedback.</li>
          </ul>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">3. Data Sharing and Protection</h2>
          <p>
            Your privacy is important to us. We do not sell, rent, or share your personal information with third parties for marketing purposes. Your contact details are kept strictly confidential and are only used for the purpose of fulfilling your booking.
          </p>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">4. Third-Party Links</h2>
          <p>
            Our website may contain links to communication platforms like WhatsApp. Please note that when you use these third-party platforms, their privacy policies govern the collection and use of your data.
          </p>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">5. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
          </p>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">6. Contact Us</h2>
          <p>
            If you have any questions about our Privacy Policy, please contact us:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Phone: +91 97237 82049</li>
            <li>Email: baraiyaalpesh55479@gmail.com</li>
            <li>Address: Bhavnagar, Gujarat, India</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
