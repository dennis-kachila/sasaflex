import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works - SasaFlex Electronics Repair",
  description: "Our simple 4-step repair process: Request, Diagnose, Repair, Deliver. Fast 24-hour turnaround with 6-month warranty on all repairs.",
};

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            How It Works
          </h1>
          <p className="text-xl text-gray-700">
            Our simple, transparent repair process gets your device back to you quickly
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-5xl">
          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-[#00ee71] text-black text-3xl font-bold rounded-full flex items-center justify-center">
                  1
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Request Repair
                </h2>
                <p className="text-gray-700 mb-4">
                  Getting started is easy! You have multiple options to initiate your repair:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Visit Our Shop:</strong> Bring your device to us at Kenyatta University, KM Market, Transformer, at Frankey's Cyber</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Request Online:</strong> Fill out our contact form with details about your device issue</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Call Us:</strong> Speak with our team at +254 700 000 000</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Pickup Service:</strong> Schedule a convenient pickup time and we'll come to you</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-[#00ee71] text-black text-3xl font-bold rounded-full flex items-center justify-center">
                  2
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Free Diagnostics & Quote
                </h2>
                <p className="text-gray-700 mb-4">
                  Our expert technicians will thoroughly examine your device:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Comprehensive Testing:</strong> We identify all issues affecting your device</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Transparent Pricing:</strong> Receive a detailed quote with no hidden fees</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Expert Consultation:</strong> Get professional advice on the best course of action</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>No Obligation:</strong> Diagnostics are always free, even if you don't proceed with the repair</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-[#00ee71] text-black text-3xl font-bold rounded-full flex items-center justify-center">
                  3
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Expert Repair
                </h2>
                <p className="text-gray-700 mb-4">
                  Once you approve the quote, our skilled technicians get to work:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Quality Parts:</strong> We use only genuine or high-quality compatible parts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Professional Tools:</strong> State-of-the-art equipment for precision repairs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Fast Turnaround:</strong> Most repairs completed within 24 hours</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Quality Testing:</strong> Rigorous testing to ensure everything works perfectly</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-[#00ee71] text-black text-3xl font-bold rounded-full flex items-center justify-center">
                  4
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Pickup or Delivery
                </h2>
                <p className="text-gray-700 mb-4">
                  Get your fully repaired device back:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Pickup at Shop:</strong> Collect your device from our convenient location</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Delivery Service:</strong> We'll deliver your repaired device to you</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>6-Month Warranty:</strong> All repairs backed by our comprehensive warranty</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ee71] mr-2">✓</span>
                    <span><strong>Ongoing Support:</strong> We're here if you have any questions or concerns</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantees Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Guarantees
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                24-Hour Turnaround
              </h3>
              <p className="text-gray-700">
                Most repairs completed within 24 hours. We understand you need your device back quickly.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                6-Month Warranty
              </h3>
              <p className="text-gray-700">
                All repairs covered by our comprehensive 6-month warranty for your peace of mind.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Free Diagnostics
              </h3>
              <p className="text-gray-700">
                Complimentary device diagnostics with no obligation to proceed with repairs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 gradient-bg">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Repair?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Get your free quote today and experience our fast, professional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Get Free Quote
            </Link>
            <Link href="/services" className="btn-secondary text-lg px-8 py-4">
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
