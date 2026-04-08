import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { services } from "@/lib/site-data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) notFound();

  return (
    <main>
      <Navbar />
      <section className="section-shell pt-32 pb-20">
        <p className="text-sm text-[#F27144]">Service Detail</p>
        <h1 className="mt-3 text-4xl font-bold">{service.title}</h1>
        <p className="mt-4 max-w-2xl text-white/80">{service.summary}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="glass-card p-6">
            <h2 className="text-xl font-semibold">What We Deliver</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {service.details.map((detail) => (
                <li key={detail}>- {detail}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#F27144]/50 to-black p-6">
            <h2 className="text-xl font-semibold">Project Approach</h2>
            <p className="mt-4 text-sm leading-7 text-white/85">
              We align planning, safety, quality control, and execution with measurable delivery timelines
              to ensure stable infrastructure and long-term partner confidence.
            </p>
          </article>
        </div>
      </section>
      <Footer />
    </main>
  );
}
