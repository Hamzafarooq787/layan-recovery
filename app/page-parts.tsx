import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CarFront, CircleDot, KeyRound, MapPin, Phone, Route, ShieldAlert, Truck, Wrench, Zap } from "lucide-react";
import { address, call, phone, services } from "./content";

const icons = { Truck, CarFront, Zap, CircleDot, Wrench, KeyRound, ShieldAlert, Route };

export function ServiceGrid() {
  return <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
    {services.map(({ slug, name, icon, photo, copy }) => {
      const Icon = icons[icon];
      return (
        <div data-reveal id={slug} key={slug} className="min-w-0">
          <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl sm:rounded-2xl">
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
              <Image src={`/images/${photo.file}.webp`} alt={photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-primary sm:hidden"><Icon size={20} /></span>
            </div>
            <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
              <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-primary sm:text-xl">{name}</h3>
              <p className="mb-5 text-sm text-slate-600">{copy}</p>
              <Link className="mt-auto inline-flex min-h-11 w-fit items-center gap-1 font-bold text-primary hover:underline" href={"/services/" + slug} aria-label={"Learn more about " + name}>Learn more <ArrowRight size={16} /></Link>
            </div>
          </article>
        </div>
      );
    })}
  </div>;
}

export function PageIntro({ title, intro, tone = "light" }: { title: string; intro: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return <section className={"section relative overflow-hidden " + (dark ? "bg-ink text-white" : "bg-white")}>
    <div className="hero-glow left-10 top-10 bg-primary/10" />
    <div className="hero-glow right-10 bottom-10 bg-accent/10 [animation-delay:700ms]" />
    <div className="wrap relative text-center">
      <h1 data-hero="heading" className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
      <p data-hero="subtitle" className={"mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg " + (dark ? "text-slate-200" : "text-slate-600")}>{intro}</p>
    </div>
  </section>;
}

export function ContactBand({ title, copy }: { title: string; copy: string }) {
  return <section className="section bg-primary text-white">
    <div className="wrap text-center">
      <div data-reveal className="rounded-3xl bg-gradient-to-r from-primary to-accent p-5 sm:p-8 lg:p-12">
        <h2 className="text-2xl font-black sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 mb-6 max-w-2xl text-white/90">{copy}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="button rounded-full bg-white px-6 py-3 text-primary" href={call}><Phone className="ring-icon" size={18} />{phone}</a>
          <Link className="button rounded-full border border-white/60 px-6 py-3 text-white hover:bg-white/10" href="/contact#quote">Request a quote <ArrowRight size={17} /></Link>
        </div>
      </div>
    </div>
  </section>;
}

export function FaqList({ items }: { items: readonly (readonly [string, string])[] }) {
  return <div className="mx-auto grid max-w-3xl gap-3">
    {items.map(([question, answer]) => (
      <details name="layan-faq" key={question} className="rounded-xl border border-slate-200 bg-white">
        <summary className="cursor-pointer rounded-xl px-4 py-4 font-bold sm:px-5">{question}</summary>
        <p className="px-4 pb-4 leading-relaxed text-slate-600 sm:px-5">{answer}</p>
      </details>
    ))}
  </div>;
}

export function LocationMap() {
  const query = encodeURIComponent(address);
  return <section className="section bg-mist">
    <div className="wrap">
      <div className="mb-6">
        <h2 className="text-2xl font-black sm:text-4xl">Find Us in Sheffield</h2>
        <p className="mt-3 flex items-start gap-2 text-slate-600"><MapPin className="shrink-0 text-primary" size={20} />{address}</p>
      </div>
      <iframe
        title="Google Maps showing Church Street, Sheffield"
        src={`https://maps.google.com/maps?q=${query}&output=embed`}
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="block h-72 w-full rounded-2xl border-0 bg-slate-100 sm:h-96"
      />
      <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} className="mt-3 inline-flex min-h-11 items-center font-bold text-primary hover:underline">Open in Google Maps</a>
    </div>
  </section>;
}
