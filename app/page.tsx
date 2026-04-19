"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Ship,
  Plane,
  ArrowRight,
  ShieldCheck,
  Warehouse,
  Globe2,
  PackageCheck,
  Phone,
  Mail,
  MapPin,
  Menu,
  ChevronRight,
  Clock3,
  Building2,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    title: "Storage Services",
    text: "Dangerous goods storage, customs warehouse, self-storage and container stowage with a strong focus on compliance and reliability.",
    icon: Warehouse,
  },
  {
    title: "Safety Advisory",
    text: "External dangerous goods advisory, instruction and labeling support for regulated logistics workflows.",
    icon: ShieldCheck,
  },
  {
    title: "International Disposition",
    text: "Road, air and sea coordination for international transports with structured planning and documentation.",
    icon: Globe2,
  },
  {
    title: "Value Added Services",
    text: "Order picking, repackaging and shipment completion to support smooth downstream operations.",
    icon: PackageCheck,
  },
];

const facts = [
  { label: "Since", value: "1948", icon: Building2 },
  { label: "Availability", value: "24/7", icon: Clock3 },
  { label: "Focus", value: "ADR / Storage", icon: CheckCircle2 },
];

function Button({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  text: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <div className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#005b7f]/80">{eyebrow}</div>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-7 text-slate-700 md:text-lg">{text}</p>
    </div>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  const shipX = useTransform(scrollY, [0, 900], [0, -90]);
  const shipY = useTransform(scrollY, [0, 900], [0, -220]);
  const shipRotate = useTransform(scrollY, [0, 900], [0, -2]);
  const planeX = useTransform(scrollY, [0, 900], [0, 160]);
  const planeY = useTransform(scrollY, [0, 900], [0, -260]);
  const planeRotate = useTransform(scrollY, [0, 900], [-10, -18]);
  const heroTextY = useTransform(scrollY, [0, 500], [0, 35]);
  const imageY = useTransform(scrollY, [0, 900], [0, 70]);
  const bgY = useTransform(scrollY, [0, 900], [0, 90]);

  useEffect(() => {
    const close = () => setMobileOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <div className="min-h-screen bg-[#dfe9f0] text-slate-900">
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.16),transparent_26%),linear-gradient(180deg,#edf4f8_0%,#dfe9f0_38%,#d7e2ea_100%)]" />
      <motion.div style={{ y: bgY }} className="fixed inset-0 -z-10 opacity-70">
        <div className="absolute left-[8%] top-28 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute bottom-10 right-[10%] h-80 w-80 rounded-full bg-cyan-200/35 blur-3xl" />
      </motion.div>

      <header className="sticky top-0 z-50 border-b border-slate-900/10 bg-[#edf4f8]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <div className="text-lg font-semibold tracking-[0.28em] text-slate-900">BILLITZ</div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Inspired Landing Page</div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-700 md:flex">
            <a href="#services" className="transition hover:text-slate-950">Services</a>
            <a href="#about" className="transition hover:text-slate-950">About</a>
            <a href="#locations" className="transition hover:text-slate-950">Locations</a>
            <a href="#contact" className="transition hover:text-slate-950">Contact</a>
          </nav>

          <div className="hidden md:block">
            <Button className="rounded-sm bg-[#005b7f] px-5 py-3 text-white transition hover:bg-[#004d6b]">Get in touch</Button>
          </div>

          <button
            className="rounded-sm border border-slate-900/10 bg-white/60 p-2 md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-900/10 bg-[#edf4f8] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-4 text-sm text-slate-700">
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#locations">Locations</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-24">
            <motion.div style={{ y: heroTextY }} className="relative z-10 max-w-2xl">
              <div className="mb-4 inline-flex items-center rounded-sm border border-slate-900/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#005b7f] shadow-sm">
                Your partner for global transports
              </div>
              <h1 className="text-5xl font-semibold leading-[0.94] tracking-tight text-slate-900 md:text-7xl">
                Reliable logistics for
                <span className="mt-1 block text-[#005b7f]">complex transport flows.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700">
                Billitz-inspired layout with a stronger company feel: clearer hierarchy, more believable content blocks and a more confident logistics presentation.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button className="rounded-sm bg-[#005b7f] px-7 py-4 text-white transition hover:bg-[#004d6b]">
                  Our Services <ChevronRight className="h-4 w-4" />
                </Button>
                <Button className="rounded-sm border border-slate-900/15 bg-white/70 px-7 py-4 text-slate-900 transition hover:bg-white">
                  Contact
                </Button>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                {[
                  ["Road", "Reliable European transport"],
                  ["Air", "Time-critical coordination"],
                  ["Sea", "Structured global shipping"],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-sm border border-slate-900/10 bg-white/65 p-4 shadow-sm">
                    <div className="font-semibold text-slate-900">{title}</div>
                    <div className="mt-2 leading-6 text-slate-600">{text}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div style={{ y: imageY }} className="relative h-[720px] overflow-hidden rounded-[1.25rem] border border-slate-900/10 shadow-[0_25px_70px_rgba(64,95,116,0.18)]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80')",
                }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.24),rgba(255,255,255,0.03)_26%,rgba(9,25,34,0.12)_52%,rgba(15,30,39,0.44)_100%)]" />
              <div className="absolute inset-x-0 bottom-[18%] h-[16%] bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(160,205,224,0.08)_30%,rgba(29,53,64,0.30)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-[26%] bg-[linear-gradient(180deg,rgba(39,68,80,0.08),rgba(16,30,38,0.58))]" />
              <div className="absolute left-[6%] top-[10%] h-[24%] w-[42%] rounded-[2rem] bg-white/8 blur-3xl" />
              <div className="absolute right-[8%] top-[8%] h-[22%] w-[24%] rounded-full bg-white/14 blur-3xl" />

              <div className="absolute left-8 top-8 rounded-sm border border-white/35 bg-white/45 px-4 py-3 shadow-sm backdrop-blur-sm">
                <div className="text-xs uppercase tracking-[0.25em] text-slate-600">Global logistics</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">Sea • Air • Road</div>
              </div>

              <motion.div style={{ x: shipX, y: shipY, rotate: shipRotate }} className="absolute bottom-[13%] left-[9%]">
                <div className="relative">
                  <div className="absolute left-2 top-12 h-14 w-52 rounded-full bg-slate-900/18 blur-xl" />
                  <Ship className="h-48 w-48 text-white drop-shadow-[0_14px_20px_rgba(0,0,0,0.25)]" strokeWidth={1.15} />
                  <div className="absolute -bottom-3 left-10 h-4 w-44 rounded-full bg-white/40 blur-md" />
                </div>
              </motion.div>

              <motion.div style={{ x: planeX, y: planeY, rotate: planeRotate }} className="absolute right-[16%] top-[34%]">
                <div className="relative">
                  <div className="absolute left-4 top-4 h-10 w-28 rounded-full bg-white/35 blur-lg" />
                  <Plane className="h-28 w-28 text-white drop-shadow-[0_12px_18px_rgba(0,0,0,0.22)]" strokeWidth={1.15} />
                </div>
              </motion.div>

              <div className="absolute bottom-8 right-8 max-w-sm rounded-sm border border-white/35 bg-white/55 p-5 shadow-sm backdrop-blur-md">
                <div className="text-xs uppercase tracking-[0.25em] text-slate-600">Port operations</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">Strategic handling of sea, air and road operations with a stronger corporate presentation.</div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-6 lg:px-8">
          <div className="grid gap-4 rounded-[1.25rem] border border-slate-900/10 bg-white/70 p-5 shadow-sm md:grid-cols-3 md:p-6">
            {facts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.label} className="flex items-center gap-4 rounded-[1rem] bg-white/70 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#005b7f]/10 text-[#005b7f]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{fact.label}</div>
                    <div className="mt-1 text-xl font-semibold text-slate-900">{fact.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <Card className="rounded-[1.25rem] border border-slate-900/10 bg-white/75 shadow-sm backdrop-blur-sm">
              <CardContent className="p-8 md:p-10">
                <SectionHeading
                  eyebrow="Global logistics excellence"
                  title="Safe, reliable, competent."
                  text="This section now feels closer to a real company page: more grounded language, cleaner spacing and better visual weight."
                />
              </CardContent>
            </Card>
            <Card className="rounded-[1.25rem] border border-slate-900/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(223,236,243,0.95))] shadow-sm">
              <CardContent className="p-8 md:p-10">
                <div className="grid gap-5 text-sm text-slate-700">
                  {[
                    "International coordination across transport modes",
                    "Hazardous goods awareness and structured workflows",
                    "Dependable communication for time-critical shipments",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-[0.9rem] bg-white/70 p-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#005b7f]" />
                      <div className="leading-7">{item}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Our services"
            title="Structured services for regulated logistics."
            text="The service area has been tightened up visually so it feels less like a demo and more like an actual company presentation."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <Card className="group h-full rounded-[1.1rem] border border-slate-900/10 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                    <CardContent className="flex h-full flex-col p-7">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#005b7f]/10 text-[#005b7f]">
                        <Icon className="h-6 w-6" strokeWidth={1.8} />
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                      <p className="mt-4 flex-1 text-sm leading-7 text-slate-700">{service.text}</p>
                      <div className="mt-6 inline-flex items-center text-sm font-medium text-[#005b7f] transition group-hover:text-slate-900">
                        Learn more <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="locations" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="rounded-[1.25rem] border border-slate-900/10 bg-white/75 p-8 shadow-sm md:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <SectionHeading
                eyebrow="Locations"
                title="Built for trust, not visual noise."
                text="Corporate logistics websites usually work best when structure, clarity and dependability lead the design."
              />
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["Gallbrunn", "Headquarters / Warehouse"],
                  ["Hirtenberg", "Disposition"],
                  ["Pápa", "International support"],
                ].map(([city, label]) => (
                  <div key={city} className="rounded-[1rem] border border-slate-900/10 bg-white/75 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 text-[#005b7f]" />
                      <div>
                        <div className="text-sm uppercase tracking-[0.2em] text-slate-500">{label}</div>
                        <div className="mt-1 text-lg font-medium text-slate-900">{city}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-slate-900/10 bg-white/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <div className="text-lg font-semibold tracking-[0.28em] text-slate-900">BILLITZ</div>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-700">
              Premium-inspired logistics landing page with clearer hierarchy, more believable corporate content and stronger section balance.
            </p>
          </div>

          <div className="grid gap-3 text-sm text-slate-700">
            <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#005b7f]" /> +43 2230 711 66</div>
            <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#005b7f]" /> office@example.com</div>
            <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#005b7f]" /> Gallbrunn, Austria</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
