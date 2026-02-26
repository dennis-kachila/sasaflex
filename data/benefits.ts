export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export const benefits: Benefit[] = [
  {
    id: "fast-turnaround",
    title: "24-Hour Turnaround",
    description: "Most repairs completed within 24 hours for your convenience",
    icon: "⚡",
  },
  {
    id: "warranty",
    title: "6-Month Warranty",
    description: "All repairs backed by our comprehensive 6-month warranty",
    icon: "🛡️",
  },
  {
    id: "expert-team",
    title: "Expert Engineers & Technicians",
    description: "Highly skilled professionals with years of hands-on experience",
    icon: "👨‍🔧",
  },
  {
    id: "eco-friendly",
    title: "Eco-Friendly Parts",
    description: "Using sustainable and environmentally responsible components",
    icon: "🌱",
  },
  {
    id: "free-diagnostics",
    title: "Free Diagnostics",
    description: "Complimentary device diagnostics to identify issues accurately",
    icon: "🔍",
  },
  {
    id: "pickup-delivery",
    title: "Pickup & Delivery",
    description: "Convenient pickup and delivery service for your devices",
    icon: "🚚",
  },
  {
    id: "student-discounts",
    title: "Student Discounts",
    description: "Special discounted rates for students with valid ID",
    icon: "🎓",
  },
  {
    id: "bulk-discounts",
    title: "Bulk Repair Discounts",
    description: "Attractive discounts for multiple devices or business contracts",
    icon: "💼",
  },
];
