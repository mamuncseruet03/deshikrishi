export default function DonationPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-2">Support Our Mission</h1>
        <p className="text-gray-600 text-center mb-6">
          Your donation helps us continue our work 💙
        </p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {[5, 10, 25].map((amount) => (
            <button
              key={amount}
              className="border rounded-xl py-3 font-semibold hover:bg-gray-100 transition"
            >
              ${amount}
            </button>
          ))}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Custom amount</label>
          <input
            type="number"
            placeholder="$"
            className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
          Donate Now
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          Secure payments powered by Stripe
        </p>
      </div>
    </div>
  );
}
