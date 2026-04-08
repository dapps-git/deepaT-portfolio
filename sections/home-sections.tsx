"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { services, siteConfig, testimonials } from "@/lib/site-data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function HomeSections() {
  const [slide, setSlide] = useState(0);
  const [status, setStatus] = useState("");
  const quote = testimonials[slide];
  const topServices = useMemo(() => services.slice(0, 6), []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("Please fill all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setStatus(response.ok ? "Message sent successfully." : "Could not submit form.");
    if (response.ok) event.currentTarget.reset();
  };

  return (
    <>
      <section id="hero" className="relative min-h-screen overflow-hidden pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#f2714430,transparent_35%),radial-gradient(circle_at_80%_70%,#ffffff22,transparent_40%)]" />
        <div className="section-shell relative grid min-h-[80vh] items-center gap-8 py-12 md:grid-cols-2">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <p className="text-sm uppercase tracking-[0.2em] text-[#F27144]">Trusted Builders, Better Prices</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
              COSMOTECH <span className="text-[#F27144]">ENGINEERING</span> SOLUTIONS L.L.P
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">
              Kerala, India, specializing in Civil, Electrical, and Telecommunications engineering.
            </p>
            <div className="mt-8 flex gap-4">
              <Link href="#contact" className="rounded-full bg-[#F27144] px-7 py-3 font-semibold text-black transition hover:scale-105">
                Contact
              </Link>
              <Link href="/services" className="rounded-full border border-white/20 px-7 py-3 font-semibold">
                View Services
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="glass-card overflow-hidden p-0"
          >
            <Image
              src="/images/network-grid.svg"
              alt="Telecom network visualization"
              width={1200}
              height={800}
              className="h-56 w-full object-cover"
              priority
            />
            <div className="p-8">
              <h2 className="text-2xl font-semibold text-[#F27144]">Our Mission</h2>
              <p className="mt-4 text-sm leading-7 text-white/80">
                Constructing quality cell sites with experienced telecom tower design, operations management,
                and long-term support for mobile network operators and infrastructure providers.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section-shell py-20">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="grid gap-10 md:grid-cols-2">
          <div className="glass-card p-8">
            <h2 className="text-3xl font-bold">About Us</h2>
            <p className="mt-4 text-white/80">
              At Cosmotech Engineering Solutions LLP, we empower communities through telecommunication
              infrastructure projects that accelerate operator expansion and address national connectivity needs.
            </p>
            <p className="mt-3 text-white/80">
              Established in 2023 by Cosmos Group, we provide integrated telecom infrastructure, built-to-suit towers,
              and maintenance services with strong engineering know-how and field commitment.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#F27144]/40 to-black p-8">
            <h3 className="text-2xl font-semibold">Trusted Partnerships with Leading MNCs</h3>
            <p className="mt-4 text-white/80">
              Through our parent conglomerate Cosmos Group, we maintain strong alliances with reputed multinational
              corporations, reflecting our credibility and delivery standards.
            </p>
          </div>
        </motion.div>
      </section>

      <section id="why" className="section-shell py-20">
        <h2 className="text-3xl font-bold">Why Choose Us</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {["Engineering Excellence", "Execution Discipline", "Safety First Culture", "Long-term Support"].map((item) => (
            <motion.article
              key={item}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card p-6 shadow-lg transition-shadow hover:shadow-[#F27144]/20"
            >
              <div className="h-2 w-12 rounded-full bg-[#F27144]" />
              <h3 className="mt-4 text-lg font-semibold">{item}</h3>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="services" className="section-shell py-20">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-bold">Services</h2>
          <Link href="/services" className="text-sm text-[#F27144]">See all services</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topServices.map((service, index) => (
            <motion.div key={service.id} whileHover={{ scale: 1.02 }} className="glass-card p-6">
              <p className="text-xs tracking-wider text-[#F27144]">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm text-white/75">{service.summary}</p>
              <Link href={`/services/${service.id}`} className="mt-4 inline-block text-sm text-[#F27144]">
                Read more
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-shell py-20">
        <h2 className="text-3xl font-bold">Clients / Testimonials</h2>
        <div className="mt-8 glass-card p-8">
          <p className="text-xl leading-relaxed text-white/90">&quot;{quote.quote}&quot;</p>
          <p className="mt-4 text-sm text-[#F27144]">{quote.name}</p>
          <div className="mt-6 flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-2 w-8 rounded-full ${idx === slide ? "bg-[#F27144]" : "bg-white/30"}`}
                onClick={() => setSlide(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <h2 className="text-3xl font-bold">Team Work & Safety Policy</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="glass-card p-6 text-sm leading-7 text-white/80">
            Our team includes architects, civil engineers, technicians, quality analysts, and skilled workers.
            Responsibilities include coordination with agencies, schedule-based execution, quality compliance,
            resource planning, and environmentally friendly methods.
          </article>
          <article className="glass-card p-6 text-sm leading-7 text-white/80">
            We follow documented occupational health and safety procedures and maintain quality-first operations.
            Our policy emphasizes ecological balance, sustainable execution, and continuous procedural improvements.
          </article>
        </div>
      </section>

      <section id="location" className="section-shell py-20">
        <h2 className="text-3xl font-bold">Location</h2>
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          <iframe
            src={siteConfig.mapEmbedUrl}
            title="Cosmotech location map"
            className="h-[360px] w-full md:h-[460px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section id="contact" className="section-shell py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Contact Us</h2>
            <p className="mt-4 text-white/80">{siteConfig.address}</p>
            <p className="mt-2 text-white/80">{siteConfig.phonePrimary} | {siteConfig.phoneSecondary}</p>
            <p className="mt-2 text-white/80">{siteConfig.email}</p>
            <Link href={siteConfig.directionUrl} target="_blank" className="mt-4 inline-block text-[#F27144]">
              Get Directions
            </Link>
          </div>
          <form onSubmit={onSubmit} className="glass-card space-y-4 p-6">
            <input name="name" placeholder="Name" aria-label="Name" className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3 outline-none ring-[#F27144] focus:ring-2" />
            <input name="email" type="email" placeholder="Email" aria-label="Email" className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3 outline-none ring-[#F27144] focus:ring-2" />
            <textarea name="message" placeholder="Message" aria-label="Message" rows={5} className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3 outline-none ring-[#F27144] focus:ring-2" />
            <button type="submit" className="rounded-full bg-[#F27144] px-6 py-3 font-semibold text-black">
              Send Message
            </button>
            {status && <p className="text-sm text-white/70">{status}</p>}
          </form>
        </div>
      </section>
    </>
  );
}
