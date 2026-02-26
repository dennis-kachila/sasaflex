import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - SasaFlex Electronics Repair",
  description: "Learn about SasaFlex, your trusted electronics repair partner. Expert technicians, years of experience, and commitment to quality service.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About SasaFlex
          </h1>
          <p className="text-xl text-gray-700">
            Your trusted partner for professional electronics repair services
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>
              Founded with a passion for technology and a commitment to excellence, SasaFlex has become 
              the go-to electronics repair service provider in Kenyatta University and surrounding areas. 
              Our journey began with a simple mission: to provide fast, reliable, and affordable repair 
              services for all types of electronic devices.
            </p>
            <p>
              Located conveniently at KM Market, Transformer, at Frankey's Cyber, we serve students, 
              professionals, and families who depend on their devices for work, study, and communication. 
              We understand how important your electronics are to your daily life, which is why we're 
              committed to getting them back to you as quickly as possible—typically within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Mission & Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-700">
                To provide exceptional electronics repair services that exceed customer expectations 
                through expert technicians, quality parts, and outstanding customer service.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Speed & Efficiency</h3>
              <p className="text-gray-700">
                We value your time. Our streamlined processes and skilled technicians ensure 
                fast turnaround times without compromising quality.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Trust & Transparency</h3>
              <p className="text-gray-700">
                We believe in honest communication, transparent pricing, and building lasting 
                relationships with our customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Expertise</h2>
          <div className="space-y-6 text-gray-700">
            <p className="text-lg">
              Our team consists of highly trained engineers and technicians with years of hands-on 
              experience in electronics repair. We stay updated with the latest technologies and 
              repair techniques to ensure we can handle any device that comes through our doors.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="flex items-start">
                <span className="text-[#00ee71] text-2xl mr-3">✓</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Certified Technicians</h4>
                  <p className="text-sm">Industry-certified professionals with proven expertise</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-[#00ee71] text-2xl mr-3">✓</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Quality Parts</h4>
                  <p className="text-sm">We use only genuine and high-quality replacement parts</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-[#00ee71] text-2xl mr-3">✓</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Advanced Tools</h4>
                  <p className="text-sm">State-of-the-art diagnostic and repair equipment</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-[#00ee71] text-2xl mr-3">✓</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Continuous Training</h4>
                  <p className="text-sm">Regular updates on new technologies and repair methods</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 gradient-bg">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Ready to Experience Our Service?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Visit us today or request a free quote for your device repair.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Get Free Quote
            </Link>
            <Link href="/services" className="btn-secondary text-lg px-8 py-4">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
