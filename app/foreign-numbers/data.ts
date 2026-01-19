// app/foreign-numbers/data.ts

export interface ForeignNumber {
  id: number;
  country: string;
  countryCode: string;
  features: string[];
}

export const foreignNumbers: ForeignNumber[] = [
  {
    id: 1,
    country: "United States",
    countryCode: "+1",
    features: [
      "Receive calls worldwide",
      "SMS support",
      "Call forwarding",
    ],
  },
  {
    id: 2,
    country: "United Kingdom",
    countryCode: "+44",
    features: [
      "Virtual number",
      "Business-friendly",
      "24/7 availability",
    ],
  },
  {
    id: 3,
    country: "Canada",
    countryCode: "+1",
    features: [
      "International reach",
      "Low call rates",
      "Voicemail included",
    ],
  },
];
