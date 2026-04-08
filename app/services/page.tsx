import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { services } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <section className="section-shell pt-32 pb-20">
        <h1 className="text-4xl font-bold">Our Services</h1>
        <p className="mt-3 text-white/75">Detailed capabilities across telecom, civil, and network infrastructure.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="glass-card p-6">
              <h2 className="text-xl font-semibold">{service.title}</h2>
              <p className="mt-3 text-sm text-white/75">{service.summary}</p>
              <Link href={`/services/${service.id}`} className="mt-4 inline-block text-sm text-[#F27144]">
                View details
              </Link>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
