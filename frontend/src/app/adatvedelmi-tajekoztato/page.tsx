import AdatvedelmiContent from "./AdatvedelmiContent";
import Footer from "../components/Footer";

export const metadata = {
  title: "Adatvédelmi tájékoztató | Full Bútor Kft.",
  description: "A Full Bútor Kft. adatkezelési és adatvédelmi tájékoztatója.",
};

export default function AdatvedelmiPage() {
  return (
    <main className="min-h-screen bg-[#f9f9f9] flex flex-col justify-between">
      <AdatvedelmiContent />
      <Footer />
    </main>
  );
}