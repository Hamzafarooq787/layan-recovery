import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { call, phone, services, whatsapp } from "../../content";
import { details } from "../../service-details";
import Motion from "../../motion";
import { ContactBand, FaqList } from "../../page-parts";

type Props = { params: Promise<{ slug: string }> };

const highwayCode = "https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService(params);
  return { title: `${service.name} in Sheffield | Layan Recovery`, description: service.copy };
}

export default async function ServiceDetail({ params }: Props) {
  const service = await getService(params);
  const detail = details[service.slug];
  const related = services.filter(({ slug }) => detail.related.includes(slug));
  const chat = whatsapp + "?text=" + encodeURIComponent(`Hello Layan Recovery, I’d like a quote for ${service.name.toLowerCase()}.`);
  const steps = [
    ["Get in touch", "Call us with your location and tell us what has happened."],
    ["Share the vehicle details", detail.arrange],
    ["Agree the job", "Call for a quote and confirm the pickup point and any handover arrangements."],
    ["We come to you", "We’ll arrange to meet you at the agreed location and carry out the service discussed."],
  ];

  return <main id="main-content">
    <Motion />
    <section className="section bg-white">
      <div className="wrap">
        <Link href="/services" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary hover:underline"><ArrowLeft size={16} />All services</Link>
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <span data-hero="label" className="inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">Based in Sheffield</span>
            <h1 data-hero="heading" className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">{service.name} in Sheffield</h1>
            <p data-hero="subtitle" className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">{service.copy}</p>
            <div data-hero="buttons" className="mt-6 flex flex-wrap gap-3">
              <a href={call} className="button button-accent min-h-11 px-5 py-3"><Phone size={18} />Call for a quote</a>
              <a href={chat} className="button button-outline min-h-11 px-5 py-3"><MessageCircle size={18} />WhatsApp us</a>
            </div>
          </div>
          <div data-hero="picture" className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist shadow-xl sm:rounded-3xl">
            <Image src={`/images/${service.photo.file}.webp`} alt={service.photo.alt} fill preload sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>

    <section className="section bg-mist">
      <div className="wrap grid gap-4 lg:grid-cols-2">
        {([["What’s Included", detail.included], ["When You May Need It", detail.situations]] as const).map(([title, items]) => (
          <div data-reveal key={title} className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-black sm:text-2xl">{title}</h2>
            <ul className="mt-4 grid gap-3 text-slate-600">
              {items.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 shrink-0 text-primary" size={18} />{item}</li>)}
            </ul>
          </div>
        ))}
        {detail.emergency && <aside className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 lg:col-span-2">
          <p><strong>Call 999 first</strong> {detail.emergency === "collision" ? "if anyone is injured or there is immediate danger." : "if you’re stranded in a live lane and can’t get to a place of safety."} <a href={highwayCode} className="font-semibold underline">Read the Highway Code guidance.</a></p>
        </aside>}
      </div>
    </section>

    <section className="section bg-white">
      <div className="wrap">
        <h2 className="mb-6 text-2xl font-black sm:text-3xl">How We Arrange Your Service</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, copy], index) => <li data-reveal key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-bold"><span className="text-primary">{index + 1}.</span> {title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{copy}</p>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="section bg-mist">
      <div className="wrap grid gap-7 lg:grid-cols-2 lg:gap-12">
        <div data-reveal>
          <h2 className="text-2xl font-black sm:text-3xl">Why Choose Layan Recovery?</h2>
          <p className="mt-3 leading-relaxed text-slate-600">{detail.reason} We’ll explain what we can do and agree the job with you first.</p>
        </div>
        <div data-reveal>
          <h2 className="flex items-center gap-2 text-2xl font-black sm:text-3xl"><MapPin className="shrink-0 text-primary" size={24} />Coverage</h2>
          <p className="mt-3 leading-relaxed text-slate-600">{detail.coverage}</p>
        </div>
      </div>
    </section>

    <section className="section bg-white">
      <div className="wrap">
        <h2 className="mb-6 text-center text-2xl font-black sm:text-3xl">{service.name} FAQs</h2>
        <FaqList items={detail.faq} />
      </div>
    </section>

    <section className="section bg-mist">
      <div className="wrap">
        <h2 className="mb-5 text-2xl font-black sm:text-3xl">Related Services</h2>
        <ul className="grid gap-3 md:grid-cols-3">
          {related.map(({ slug, name }) => <li key={slug}><Link href={`/services/${slug}`} className="flex min-h-12 items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 font-bold text-primary hover:underline">{name}<ArrowRight className="shrink-0" size={17} /></Link></li>)}
        </ul>
      </div>
    </section>

    <ContactBand title="Call for a Quote" copy={`Call ${phone} or send your vehicle details and location using our WhatsApp form.`} />
  </main>;
}
