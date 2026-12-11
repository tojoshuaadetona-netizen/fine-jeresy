import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CustomizeSection from "@/components/CustomizeSection";

export const metadata = {
  title: "Customize Your Jersey | JerseyHub",
  description: "Customize any jersey with name, number, size and photo. Prices in Naira.",
};

export default function CustomizePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <CustomizeSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}