import Link from "next/link";
import { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  showLink?: boolean;
}

export default function ServiceCard({ service, showLink = true }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow border border-gray-100">
      <div className="text-4xl mb-4">{service.icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
      <p className="text-gray-600 mb-4">{service.description}</p>
      <ul className="space-y-2 mb-6">
        {service.items.slice(0, 3).map((item, index) => (
          <li key={index} className="text-sm text-gray-700 flex items-start">
            <span className="text-[#00ee71] mr-2">✓</span>
            <span>{item.split(' - ')[0]}</span>
          </li>
        ))}
        {service.items.length > 3 && (
          <li className="text-sm text-gray-500 italic">
            +{service.items.length - 3} more services
          </li>
        )}
      </ul>
      {showLink && (
        <Link
          href="/contact"
          className="inline-block btn-primary w-full text-center"
        >
          Request Repair
        </Link>
      )}
    </div>
  );
}
