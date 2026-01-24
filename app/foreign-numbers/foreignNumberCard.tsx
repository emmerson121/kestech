// app/foreign-numbers/foreignNumberCard.tsx

import { ForeignNumber } from "./data";

interface Props {
  number: ForeignNumber;
}

export default function ForeignNumberCard({ number }: Props) {
  return (
    <div className="bg-[#f2f2f2] border rounded-lg p-6 shadow-sm hover:shadow-md transition">
      <h3 className="text-xl font-semibold text-black">
        {number.country} ({number.countryCode})
      </h3>

      <ul className="mt-3 list-disc list-inside text-sm text-gray-600">
        {number.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        Get Number
      </button>
    </div>
  );
}
