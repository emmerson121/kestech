// app/airtime/AirtimeCard.tsx

import Image from "next/image";
import { AirtimeService } from "./data";

interface Props {
  service: AirtimeService;
}

export default function AirtimeCard({ service }: Props) {
  return (
    <div className="border rounded-xl p-6 shadow-sm hover:shadow-md transition bg-white">
      <div className="flex items-center gap-4">
        <Image
          src={service.logo}
          alt={`${service.network} logo`}
          width={48}
          height={48}
        />
        <h3 className="text-xl text-white font-semibold">{service.network}</h3>
      </div>

      <p className="mt-3 text-green-600 font-medium">
        {service.discount}
      </p>

      <ul className="mt-3 list-disc list-inside text-sm text-gray-600">
        {service.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <button className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
        Buy Airtime
      </button>
    </div>
  );
}
