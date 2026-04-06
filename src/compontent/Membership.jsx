import React from "react";

const plans = [
  {
    name: "Basic",
    price: "₹199/mo",
    features: ["Basic Access", "Limited Support", "No Premium Content"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹499/mo",
    features: ["Full Access", "Priority Support", "No Ads"],
    highlight: true,
  },
  {
    name: "Premium",
    price: "₹999/mo",
    features: ["Everything in Pro", "1-on-1 Support", "Early Access"],
    highlight: false,
  },
];

export default function Membership() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">

      {/* Hero */}
      <section className="text-center py-16 bg-gradient-to-r from-gray-900 via-black to-gray-900">
        <h1 className="text-4xl font-bold mb-3">Join Premium Membership</h1>
        <p className="mb-6 text-gray-400">
          Unlock exclusive features & benefits
        </p>
        <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition">
          Choose Plan
        </button>
      </section>

      {/* Pricing */}
      <section className="flex flex-wrap justify-center gap-6 py-12 px-4">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`bg-[#111] p-6 w-72 rounded-2xl text-center relative border border-gray-800 shadow-lg transform transition hover:-translate-y-2 hover:shadow-blue-500/20 ${
              plan.highlight ? "border-blue-500" : ""
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-3 right-3 bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
                Most Popular
              </span>
            )}

            <h2 className="text-xl font-semibold mb-2">{plan.name}</h2>
            <p className="text-3xl text-blue-400 my-4">{plan.price}</p>

            <ul className="mb-6 space-y-2 text-gray-300">
              {plan.features.map((f, i) => (
                <li key={i}>✔ {f}</li>
              ))}
            </ul>

            <button className="bg-blue-500 text-white px-5 py-2 rounded-full hover:bg-blue-600 transition">
              Select
            </button>
          </div>
        ))}
      </section>

      {/* Features Table */}
      <section className="text-center px-4 py-10">
        <h2 className="text-2xl font-bold mb-6">Compare Features</h2>

        <div className="overflow-x-auto">
          <table className="mx-auto bg-[#111] rounded-xl overflow-hidden border border-gray-800">
            <thead className="bg-gray-900 text-gray-300">
              <tr>
                <th className="p-3">Feature</th>
                <th className="p-3">Basic</th>
                <th className="p-3">Pro</th>
                <th className="p-3">Premium</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-gray-800">
                <td className="p-3">Access</td>
                <td>✔</td>
                <td>✔</td>
                <td>✔</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="p-3">Support</td>
                <td>❌</td>
                <td>✔</td>
                <td>✔</td>
              </tr>
              <tr>
                <td className="p-3">Personal Help</td>
                <td>❌</td>
                <td>❌</td>
                <td>✔</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-14 bg-gradient-to-r from-black via-gray-900 to-black">
        <h2 className="text-2xl mb-4">Start your journey today 🚀</h2>
        <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition">
          Join Now
        </button>
      </section>

    </div>
  );
}