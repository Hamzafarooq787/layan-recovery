import type { Metadata } from "next";
import Image from "next/image";
import { ClipboardList, MapPin, ShieldCheck, Truck } from "lucide-react";
import { photos } from "../content";
import Motion from "../motion";
import { ContactBand, PageIntro } from "../page-parts";

export const metadata: Metadata = {
  title: "About Us | Layan Recovery Sheffield",
  description: "Meet Layan Recovery, a Sheffield-based vehicle recovery and roadside help business on Church Street.",
};

const values = [
  { icon: MapPin, title: "Local to Sheffield", copy: "We’re based on Church Street. Send us your location to check whether we can attend." },
  { icon: ShieldCheck, title: "Plan around the vehicle", copy: "We check where the vehicle is parked and what it needs before arranging the job." },
  { icon: ClipboardList, title: "Clear next steps", copy: "We’ll talk through your options and confirm the details of the job with you." },
];

export default function AboutPage() {
  return <main id="main-content">
    <Motion />
    <PageIntro tone="dark" title="About Layan Recovery" intro="Vehicle recovery and roadside help from our Sheffield base." />
    <section className="section bg-white">
      <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist shadow-xl sm:rounded-3xl">
          <Image src={`/images/${photos.yard.file}.webp`} alt={photos.yard.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div data-reveal>
          <Truck className="mb-4 text-primary" size={34} />
          <h2 className="text-2xl font-black sm:text-4xl">Helping Sheffield drivers when plans change</h2>
          <p className="mt-4 leading-relaxed text-slate-600">Layan Recovery is based on Church Street in Sheffield. We help with vehicles that have stopped unexpectedly, need moving to a garage or have a tyre problem that can be handled where they’re parked.</p>
          <p className="mt-4 leading-relaxed text-slate-600">When you get in touch, we’ll ask where the vehicle is and what happened. That helps us work out whether roadside help or a tow makes sense and what we need to know before arranging the job.</p>
          <ul className="mt-6 grid grid-cols-3 gap-2 text-center text-xs font-bold text-primary sm:gap-3 sm:text-sm">
            {["Sheffield based", "Vehicle towing", "Mobile tyre help"].map((label) => <li key={label} className="rounded-xl bg-mist px-2 py-3">{label}</li>)}
          </ul>
        </div>
      </div>
    </section>
    <section className="section bg-mist">
      <div className="wrap">
        <h2 data-reveal className="mb-7 text-center text-2xl font-black sm:mb-10 sm:text-4xl">How We Work</h2>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {values.map(({ icon: Icon, title, copy }) => <div key={title} data-reveal className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
            <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary text-white"><Icon size={22} /></span>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{copy}</p>
          </div>)}
        </div>
      </div>
    </section>
    <ContactBand title="Need a hand with your vehicle?" copy="Call us or send the vehicle details and location on WhatsApp." />
  </main>;
}
