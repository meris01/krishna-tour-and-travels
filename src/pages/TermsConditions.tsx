export default function TermsConditions() {
  return (
    <div className="pt-32 pb-24 bg-brand-light min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-serif text-brand-navy mb-8 border-b pb-4">Terms and Conditions</h1>
        
        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p>
            Welcome to Krishna Tour & Travels. By accessing our services, you agree to comply with and be bound by the following terms and conditions of use.
          </p>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">1. Booking and Payments</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>All bookings are subject to availability of the vehicle.</li>
            <li>A partial advance payment may be required to confirm your booking, especially for outstation travel or multi-day tours.</li>
            <li>Toll taxes, parking fees, and state entry taxes (if applicable) are usually excluded from the base fare unless explicitly stated otherwise during booking.</li>
            <li>Payments can be made via cash or UPI directly to the driver.</li>
          </ul>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">2. Cancellations and Refunds</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Cancellations must be communicated at least 24 hours prior to the scheduled pickup time.</li>
            <li>In case of a late cancellation, advance payments may be partially or completely non-refundable to cover opportunity costs.</li>
            <li>If a ride is cancelled from our end due to unforeseen circumstances (e.g., vehicle breakdown), a full refund of the advance will be provided.</li>
          </ul>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">3. Passenger Responsibilities</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Passengers are requested to take care of their personal belongings. We are not liable for any lost or damaged items left in the vehicle.</li>
            <li>Smoking and consumption of alcohol are strictly prohibited inside the vehicle.</li>
            <li>The total number of passengers must not exceed the legal seating capacity of the booked vehicle.</li>
          </ul>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">4. Driver and Route</h2>
          <p>
            Our drivers are highly experienced. However, they hold the right to refuse driving on unsafe roads or engaging in driving practices that violate traffic rules or safety norms. Route deviations requested by the passenger may result in additional charges.
          </p>

          <h2 className="text-2xl font-serif text-brand-navy mt-8 mb-4">5. Liability</h2>
          <p>
            Krishna Tour & Travels endeavors to provide a safe and timely journey. However, we shall not be held liable for delays caused by traffic, weather conditions, roadblocks, or unavoidable circumstances beyond our control.
          </p>
        </div>
      </div>
    </div>
  );
}
