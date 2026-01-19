// app/airtime/page.tsx

import { Metadata } from "next";
import AirtimeCard from "./AirtimeCard";
import DataCards from "./datacard";
import { airtimeServices } from "./data";
import { DataPlan, dataPlans } from "./dataServices";
// import { dataServices } from "./dataServices";
import Navbar from "../components/navBar/page";
import FooterPage from "../components/footer/page";

export const metadata: Metadata = {
  title: "Buy Airtime in Nigeria | MTN, Airtel, Glo, 9mobile",
  description:
    "Buy airtime instantly for MTN, Airtel, Glo, and 9mobile in Nigeria with fast and secure payments.",
};

export default function AirtimePage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <Navbar />

      <div>
      <section className="text-center mb-10">
        <h1 className="text-4xl text-black font-bold">Purchase Airtime</h1>
        <p className="mt-4 text-gray-600">
          Recharge your Nigerian mobile lines instantly across all networks.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-40">
        {airtimeServices.map((service) => (
          <AirtimeCard key={service.id} service={service} />
        ))}
      </section>
      </div>

      <div>
      <section className="text-center mb-10">
        <h1 className="text-4xl text-black font-bold">Data Subscriptions</h1>
        <p className="mt-4 text-gray-600">
          Buy affordable data plans for all networks and enjoy surfing the internet.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-40">
        {dataPlans.map((myplan) => (
          <DataCards key={myplan.id} myplan={myplan} />
        ))}
      </section>
      </div>

      <FooterPage />
    </main>

    
  );
}
