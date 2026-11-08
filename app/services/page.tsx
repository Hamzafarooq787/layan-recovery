import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { photos } from "../content";
import Motion from "../motion";
import { ContactBand, PageIntro, ServiceGrid } from "../page-parts";

export const metadata: Metadata = {
  title: "Vehicle Recovery & Roadside Services in Sheffield | Layan Recovery",
  description: "Explore Layan Recovery’s Sheffield services, including car recovery, vehicle towing, jump starts and roadside assistance.",
};

export default function ServicesPage() {
  return <main id="main-content">
    <Motion />
    <PageIntro tone="dark" title="Our Services" intro="Car towing, breakdown recovery and mobile roadside help across Sheffield." />
    <section className="section bg-mist">
      <div className="wrap">
        <div data-reveal className="mb-8 grid overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-64">
            <Image src={`/images/${photos.wheel.file}.webp`} alt={photos.wheel.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-5 sm:p-8">
            <h2 className="text-2xl font-black sm:text-3xl">Vehicle recovery and roadside help</h2>
            <p className="mt-3 mb-5 leading-relaxed text-slate-600">From a car that needs towing to a tyre that needs replacing, choose the service that fits your situation.</p>
            <Link href="/contact#quote" className="inline-flex items-center gap-2 font-bold text-primary hover:underline">Ask for a quote <ArrowRight size={17} /></Link>
          </div>
        </div>
        <ServiceGrid />
      </div>
    </section>
    <ContactBand title="Stuck with your vehicle?" copy="Tell us where you are and what’s happened so we can talk through your options." />
  </main>;
}
