export interface Service {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon?: string;
}

export const services: Service[] = [
  {
    id: "mobile",
    title: "Mobile Phone Repair",
    description: "Professional repair services for all mobile phone brands",
    items: [
      "Screen Replacement - Repair or replacement of cracked or broken screens",
      "Battery Replacement - Fixing battery life issues with quality replacements",
      "Water Damage Repair - Restoring phones exposed to water or liquids",
      "Charging Port Repair - Fixing or replacing damaged charging ports",
      "Software Troubleshooting - Resolving slow performance, app crashes, system errors",
      "Camera Repair - Fixing front and rear cameras, lens or sensor replacement",
      "Button Repair - Repairing malfunctioning home, power, and volume buttons",
    ],
    icon: "📱",
  },
  {
    id: "laptop-computer",
    title: "Laptop and Computer Repair",
    description: "Comprehensive repair and upgrade services for laptops and desktops",
    items: [
      "Screen Repair/Replacement - Replacing broken laptop and monitor screens",
      "Battery Replacement - Installing new batteries for longer laptop life",
      "Keyboard and Button Repair - Fixing non-responsive keys and buttons",
      "Virus and Malware Removal - Deep cleaning and security optimization",
      "Hardware Troubleshooting - Diagnosing and repairing RAM, motherboard, HDD, SSD, PSU issues",
      "Data Recovery - Recovering data from damaged or failing storage devices",
      "Software Troubleshooting - Fixing crashes, OS errors, and performance issues",
      "Upgrades and Installations - RAM, storage, graphics card upgrades and OS installation",
      "Cooling System Repair - Fixing overheating with fan and thermal paste replacement",
      "Networking Setup - Configuring Wi-Fi, network settings, and troubleshooting",
      "Desktop Setup & Installation - Complete system setup and configuration",
      "Custom PC Builds - Building gaming rigs, workstations, and custom systems",
    ],
    icon: "💻",
  },
  {
    id: "other-electronics",
    title: "Other Electronics Repair",
    description: "Expert repair services for various electronic devices",
    items: [
      "Game Console Repair - PlayStation, Xbox, Nintendo Switch hardware and software fixes",
      "TV and Audio Equipment - Repairing flat-screen TVs, soundbars, home entertainment",
      "Smartwatch Repair - Screen replacement and battery issues for wearables",
      "Camera Repair - Fixing digital cameras, lenses, action cameras",
      "Home Appliances - Repairing microwaves, refrigerators, and household electronics",
    ],
    icon: "🎮",
  },
  {
    id: "diagnostics",
    title: "Diagnostic Services",
    description: "Free professional diagnostics to identify issues accurately",
    items: [
      "Free Diagnostics - Complimentary diagnostic services for all device types",
      "Expert Consultation - Professional advice on repairs, upgrades, and best solutions",
    ],
    icon: "🔍",
  },
];

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}
