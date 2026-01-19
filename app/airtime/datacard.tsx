// app/airtime/DataCard.tsx

import Image from "next/image";
import { DataPlan } from "./dataServices";
import { dataPlans } from "./dataServices";

interface Props {
  myplan: DataPlan;

}

const networkColors = {
  MTN: "bg-yellow-100 text-yellow-800",
  Airtel: "bg-red-100 text-red-700",
  Glo: "bg-green-100 text-green-700",
  "9mobile": "bg-emerald-100 text-emerald-700",
};

export default function DataCard ({myplan}: Props) {
  return (
   <div className="rounded-2xl border bg-white p-5 shadow-sm hover:shadow-lg transition">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-black">{myplan.network}</h2>

        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${networkColors[myplan.network]}`}
        >
          {myplan.network}
        </span>
      </div>

      {/* Table-like list */}
      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
        {myplan.features.map((feature, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
          >
            <span className="font-medium text-black">{feature.size}</span>
            <span className="text-blue-600 font-semibold">
              {feature.amount}
            </span>
            <span className="text-gray-500">{feature.duration}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button className="mt-5 w-full rounded-xl bg-blue-600 py-2 text-white hover:bg-blue-700">
        Buy Data
      </button>
    </div>
  );
}

