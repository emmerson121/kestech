export interface DataPlanFeature {
  size: string;
  amount: string;
  duration: string;
}


export interface DataPlan {
  id: number;
  network: "MTN" | "Airtel" | "Glo" | "9mobile";
  features: DataPlanFeature[]
}

export const dataPlans: DataPlan[] = [
  {
    id: 1,
    network: "MTN",
    features: [
     {size: "75.04MB", amount: "#100", duration: "1 day"},
      {size: "150.34MB", amount: "#200", duration: "1 day"},
      {size: "350.16MB", amount: "#300", duration: "7 days"},
      {size: "1.3GB", amount: "#500", duration: "30 days"},
      {size: "2.5GB", amount: "#1200", duration: "1 day"},
      {size: "6GB", amount: "#1500", duration: "30 days"},
      {size: "12GB", amount: "#3000", duration: "30 days"},
      {size: "22GB", amount: "#5000", duration: "30 days"},
      {size: "40GB", amount: "#10000", duration: "30 days"},
      {size: "75GB", amount: "#15000", duration: "30 days"},
  ],
  },
  {
    id: 2,
    network: "Airtel",
    features: [
        {size: "100MB", amount: "#100", duration: "1 day"},
      {size: "200MB", amount: "#200", duration: "3 days"},
      {size: "350MB", amount: "#300", duration: "7 days"},
      {size: "750MB", amount: "#500", duration: "14 days"},
      {size: "1.5GB", amount: "#1200", duration: "30 day"},
      {size: "4.5GB", amount: "#2000", duration: "30 days"},
      {size: "10GB", amount: "#3000", duration: "30 days"},
      {size: "20GB", amount: "#5000", duration: "30 days"},
      {size: "40GB", amount: "#8000", duration: "30 days"},
      {size: "75GB", amount: "#20000", duration: "30 days"},
    ],
  },

  {
    id: 3,
    network: "Glo",
    features: [
        {size: "200MB", amount: "#200", duration: "14 day"},
      {size: "500MB", amount: "#500", duration: "30 days"},
      {size: "1.6GB", amount: "#1000", duration: "30 days"},
      {size: "3.2GB", amount: "#1500", duration: "30 days"},
      {size: "7.7GB", amount: "#2500", duration: "30 days"},
      {size: "10GB", amount: "#3000", duration: "30 days"},
      {size: "13.25GB", amount: "#4000", duration: "30 days"},
      {size: "18.25GB", amount: "#5000", duration: "30 days"},
      {size: "29.5GB", amount: "#8000", duration: "30 days"},
      {size: "50GB", amount: "#15000", duration: "30 days"},
    ],
  },
  {
    id: 4,
    network: "9mobile",
    features: [
      {size: "200MB", amount: "#200", duration: "30 days"},
      {size: "1.5GB", amount: "#1000", duration: "30 days"},
      {size: "2GB", amount: "#1200", duration: "30 days"},
      {size: "3GB", amount: "#1500", duration: "30 days"},
      {size: "4.5GB", amount: "#2000", duration: "30 days"},
      {size: "11GB", amount: "#4000", duration: "30 days"},
      {size: "15GB", amount: "#5000", duration: "30 days"},
      {size: "27.5GB", amount: "#8000", duration: "30 days"},
      {size: "50GB", amount: "#10000", duration: "30 days"},
      {size: "100GB", amount: "#15000", duration: "30 days"},
    ],
  },
];
