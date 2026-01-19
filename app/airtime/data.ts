// app/airtime/data.ts

export interface AirtimeService {
  id: number;
  network: "MTN" | "Airtel" | "Glo" | "9mobile";
  logo: string;
  discount: string;
  features: string[];
}

export const airtimeServices: AirtimeService[] = [
  {
    id: 1,
    network: "MTN",
    logo: "/logos/mtn.png",
    discount: "Up to 3% discount",
    features: [
      "Instant top-up",
      "All MTN numbers",
      "24/7 availability",
    ],
  },
  {
    id: 2,
    network: "Airtel",
    logo: "/logos/airtel.png",
    discount: "Up to 2.5% discount",
    features: [
      "Fast delivery",
      "Secure payment",
      "Nationwide support",
    ],
  },
  {
    id: 3,
    network: "Glo",
    logo: "/logos/glo.png",
    discount: "Up to 4% discount",
    features: [
      "Affordable rates",
      "Instant confirmation",
      "Reliable service",
    ],
  },
  {
    id: 4,
    network: "9mobile",
    logo: "/logos/9mobile.png",
    discount: "Up to 2% discount",
    features: [
      "Quick recharge",
      "Supports all plans",
      "Easy checkout",
    ],
  },
];
