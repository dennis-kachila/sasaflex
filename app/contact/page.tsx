import { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { location } from "@/data/locations";

export const metadata: Metadata = {
  title: "Contact Us - SasaFlex Electronics Repair",
  description: "Get in touch with SasaFlex for your electronics repair needs. Visit us at Kenyatta University, KM Market or request a free quote online.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-700">
            Get your free quote or visit us at our convenient location
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Get Your Free Quote
              </h2>
              <p className="text-gray-700 mb-6">
                Fill out the form below and we'll get back to you as soon as possible with a quote 
                for your repair.
              </p>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Visit Us or Get In Touch
              </h2>
              
              {/* Location */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">📍</span>
                  Location
                </h3>
                <p className="text-gray-700 mb-2">{location.address}</p>
                <p className="text-sm text-gray-600">{location.hours}</p>
              </div>

              {/* Phone */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">📞</span>
                  Phone
                </h3>
                <a
                  href={`tel:${location.phone}`}
                  className="text-[#00ee71] hover:underline text-lg font-semibold"
                >
                  {location.phone}
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  Call us for immediate assistance or to schedule a repair
                </p>
              </div>

              {/* Email */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">✉️</span>
                  Email
                </h3>
                <a
                  href={`mailto:${location.email}`}
                  className="text-[#00ee71] hover:underline text-lg font-semibold"
                >
                  {location.email}
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  Send us an email for inquiries or quotes
                </p>
              </div>

              {/* Map */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🗺️</span>
                  Find Us on Map
                </h3>
                <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                  <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8162969951256!2d${location.coordinates?.lng}!3d${location.coordinates?.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTAnMTguNSJTIDM2wrA1NicwMy44IkU!5e0!3m2!1sen!2ske!4v1234567890123`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="SasaFlex Location Map"
                  ></iframe>
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  Kenyatta University, KM Market, Transformer, at Frankey's Cyber
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Why Contact Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🔍</div>
              <h3 className="font-bold text-gray-900 mb-2">Free Diagnostics</h3>
              <p className="text-sm text-gray-600">
                Get a complimentary device analysis
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold text-gray-900 mb-2">Fast Response</h3>
              <p className="text-sm text-gray-600">
                We respond to all inquiries within 2 hours
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">💰</div>
              <h3 className="font-bold text-gray-900 mb-2">No Obligation Quote</h3>
              <p className="text-sm text-gray-600">
                Free quotes with no commitment required
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">👨‍🔧</div>
              <h3 className="font-bold text-gray-900 mb-2">Expert Advice</h3>
              <p className="text-sm text-gray-600">
                Professional consultation from our team
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
