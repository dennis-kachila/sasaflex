import Link from "next/link";
import { Metadata } from "next";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services - SasaFlex Electronics Repair",
  description: "Comprehensive electronics repair services: mobile phones, laptops, computers, game consoles, and more. Free diagnostics and 6-month warranty on all repairs.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Our Repair Services
          </h1>
          <p className="text-xl text-gray-700">
            Professional repair services for all your electronic devices
          </p>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } rounded-lg p-8 shadow-md`}
              >
                <div className="flex items-center mb-6">
                  <span className="text-5xl mr-4">{service.icon}</span>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">{service.title}</h2>
                    <p className="text-lg text-gray-600 mt-2">{service.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.items.map((item, itemIndex) => {
                    const [title, description] = item.split(" - ");
                    return (
                      <div key={itemIndex} className="flex items-start">
                        <span className="text-[#00ee71] mr-3 mt-1">✓</span>
                        <div>
                          <h4 className="font-semibold text-gray-900">{title}</h4>
                          {description && (
                            <p className="text-sm text-gray-600">{description}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6">
                  <Link href="/contact" className="btn-primary inline-block">
                    Request {service.title}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What's Included With Every Repair
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🔍</div>
              <h3 className="font-bold text-gray-900 mb-2">Free Diagnostics</h3>
              <p className="text-sm text-gray-600">
                Complimentary device analysis to identify the issue
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🛡️</div>
              <h3 className="font-bold text-gray-900 mb-2">6-Month Warranty</h3>
              <p className="text-sm text-gray-600">
                All repairs covered by our comprehensive warranty
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold text-gray-900 mb-2">Fast Turnaround</h3>
              <p className="text-sm text-gray-600">
                Most repairs completed within 24 hours
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🌱</div>
              <h3 className="font-bold text-gray-900 mb-2">Eco-Friendly</h3>
              <p className="text-sm text-gray-600">
                Using sustainable and environmentally responsible parts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 gradient-bg">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Your Device Fixed?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Contact us today for a free diagnostic and quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Get Free Quote
            </Link>
            <Link href="/how-it-works" className="btn-secondary text-lg px-8 py-4">
              How It Works
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
