import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { HomeSections } from "@/sections/home-sections";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HomeSections />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
