// app/foreign-numbers/page.tsx

import ForeignNumberCard from "./foreignNumberCard";
import { foreignNumbers } from "./data";
import { Metadata } from "next";
import Navbar from "../components/navBar/page";
import FooterPage from "../components/footer/page";

export const metadata: Metadata = {
  title: "Foreign Numbers | Global Communication Services",
  description:
    "Get foreign virtual numbers for international calls, SMS, and business communication worldwide.",
};

export default function ForeignNumbersPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <Navbar />
      <section className="text-center mb-10">
        <h1 className="text-4xl text-black font-bold">Foreign Numbers</h1>
        <p className="mt-4 text-gray-600">
          Expand your global presence with international virtual phone numbers.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-40">
        {foreignNumbers.map((number) => (
          <ForeignNumberCard key={number.id} number={number} />
        ))}
      </section>

      <FooterPage />
    </main>
  );
}
