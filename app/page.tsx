import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone, ReceiptText, Route, Truck, Wrench } from "lucide-react";
import { call, phone, photos, whatsapp } from "./content";
import Motion from "./motion";
import HeroQuoteForm from "./hero-quote-form";
import { QuoteForm } from "./site";
import { FaqList, LocationMap, ServiceGrid } from "./page-parts";

const benefits = [
  { icon: MapPin, title: "Based in Sheffield", copy: "Send your postcode or a location pin so we know where to meet you." },
  { icon: Route, title: "Towing to your destination", copy: "Tell us which garage or address you want the vehicle taken to." },
  { icon: Wrench, title: "Help where you are", copy: "Ask about a jump start, towing or help with a damaged tyre at your location." },
  { icon: MessageCircle, title: "Quotes on WhatsApp", copy: "Send the vehicle details and location so we can discuss the job and price." },
];

const steps = [
  { icon: Phone, title: "Call Us", text: "Tell us where the vehicle is, what has happened and where you need it taken if a tow is needed." },
  { icon: ReceiptText, title: "Get a Quote", text: "We’ll check the details and explain the options. Call for a quote before agreeing to the job." },
  { icon: Truck, title: "We Come to You", text: "Once the job is agreed, we’ll arrange collection or roadside assistance at a suitable location." },
];

const homeFaqs = [
  ["What areas do you cover?", "We’re based in Sheffield and take enquiries from nearby areas. Share your postcode or location pin so we can confirm coverage."],
  ["How do I get a quote?", "Call 07307 053986 with the vehicle details, pickup location and destination if known. You can also send the details on WhatsApp."],
  ["Can you take my car to a garage I choose?", "Yes, where suitable. Give us the garage address and let us know how the vehicle will be handed over."],
  ["What should I tell you when I break down?", "Share your location, the vehicle make and model, what happened and whether the vehicle can roll or steer."],
  ["Can you move a vehicle over a longer distance?", "Yes. Give us both postcodes and any access limits so we can check the journey before confirming the job."],
  ["What happens if I’ve been in an accident?", "If anyone is injured or there is immediate danger, call 999 first. Once the scene is safe and the vehicle can be moved, contact us about recovery."],
] as const;

const recentWork = [
  { photo: photos.motorway, title: "Motorway recovery" },
  { photo: photos.yellow, title: "Multi-car transport" },
  { photo: photos.autumn, title: "Trailer transport" },
];

export default function Home() {
  return (
    <main id="main-content">
      <Motion />
      <section className="relative overflow-hidden bg-white py-10 sm:py-16 lg:py-20">
        <div className="hero-glow left-10 top-20 bg-primary/10" />
        <div className="hero-glow right-10 bottom-20 bg-accent/10 [animation-delay:700ms]" />
        <div className="wrap relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <span data-hero="badge" className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary"><MapPin size={16} />Based in Sheffield</span>
            <h1 data-hero="heading" className="mt-4 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">Car Recovery <span className="text-primary">&amp; Towing in Sheffield</span></h1>
            <p data-hero="subtitle" className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">From a car that won’t start to a vehicle that needs a tow, tell us what’s happened and where you are. We’ll talk through the options and give you a quote.</p>
            <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
              <a data-hero="action" className="button button-primary min-h-12 px-5 py-3" href={whatsapp}><MessageCircle size={20} />WhatsApp</a>
              <a data-hero="action" className="button button-accent min-h-12 px-5 py-3" href={call}><Phone size={20} />Call {phone}</a>
            </div>
          </div>
          <HeroQuoteForm />
        </div>
      </section>

      <section id="services" className="section bg-mist">
        <div className="wrap">
          <div data-reveal className="mb-8 text-center">
            <h2 className="text-2xl font-black tracking-tight sm:text-4xl">How We Can Help</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">Recovery, towing and roadside help for drivers in and around Sheffield.</p>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <h2 className="mb-7 text-center text-2xl font-black sm:text-4xl">How It Works</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, index) => <li key={title} data-reveal className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <Icon className="mb-4 text-primary" size={26} />
              <h3 className="text-lg font-bold">{index + 1}. {title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
            </li>)}
          </ol>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap">
          <h2 className="text-2xl font-black sm:text-4xl">Our Recovery Work</h2>
          <p className="mt-3 mb-6 text-slate-600">A look at our vehicles and the kinds of jobs we handle.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentWork.map(({ photo, title }) => <figure data-reveal key={photo.file} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image src={`/images/${photo.file}.webp`} alt={photo.alt} fill sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="px-4 py-3 font-bold">{title}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <div data-reveal>
            <h2 className="text-2xl font-black sm:text-4xl">Based in Sheffield</h2>
            <p className="mt-4 leading-relaxed text-slate-600">We work from Church Street in Sheffield. Whether you’re in the city, just outside it or arranging a longer move, give us the pickup and drop-off details so we can check the job.</p>
            <Link href="/about" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-primary hover:underline">About Layan Recovery <ArrowRight size={18} /></Link>
          </div>
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist shadow-xl">
            <Image src={`/images/${photos.towing.file}.webp`} alt={photos.towing.alt} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="about" className="section bg-mist">
        <div className="wrap grid gap-8 sm:gap-10 md:gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 data-reveal className="mb-4 text-3xl font-black tracking-tight sm:mb-6 sm:text-4xl">Why Call Layan Recovery?</h2>
            <p data-reveal className="mb-6 text-slate-600 sm:mb-8 sm:text-lg">We’re based on Church Street in Sheffield. If your car has stopped at home, at work or on the road, tell us what you need and we’ll explain your options.</p>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              {benefits.map(({ icon: Icon, title, copy }) => (
                <div data-reveal key={title}>
                  <div className="grid h-full gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition duration-300 hover:scale-[1.03] hover:bg-mist hover:shadow-lg sm:p-5">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary text-white"><Icon size={21} /></span>
                    <h3 className="font-bold sm:text-lg">{title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside data-reveal className="rounded-3xl bg-gradient-to-br from-ink to-accent p-6 text-white shadow-2xl sm:p-8 md:p-10">
            <MapPin className="mb-4 text-teal-300" size={37} />
            <p className="text-lg leading-relaxed sm:text-xl">When you get in touch, have your location, vehicle make and a short description of the problem ready.</p>
            <div className="mt-6 flex items-center gap-4 border-t border-white/20 pt-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-white"><Truck size={21} /></span>
              <div><p className="font-bold">Layan Recovery</p><p className="text-sm text-slate-200">Church Street, Sheffield S1 2GL</p></div>
            </div>
          </aside>
        </div>
      </section>

      <section id="contact" className="section bg-primary text-white">
        <div className="wrap text-center">
          <div data-reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-accent p-5 sm:p-8 md:p-10 lg:p-12">
            <Truck aria-hidden="true" className="float-symbol absolute top-5 left-5 text-white/25 sm:top-10 sm:left-10" size={33} />
            <Wrench aria-hidden="true" className="float-symbol absolute right-5 bottom-5 text-white/25 [animation-delay:500ms] sm:right-10 sm:bottom-10" size={33} />
            <div className="relative">
              <h2 className="mb-3 text-2xl font-black sm:text-3xl md:text-4xl lg:text-5xl">Need Roadside Help?</h2>
              <p className="mx-auto mb-6 max-w-2xl text-white/90 sm:text-lg md:mb-8">Call us to talk through what’s happened or send your details on WhatsApp for a quote.</p>
              <a className="button contact-call rounded-full bg-white px-6 py-3 text-lg font-black text-primary shadow-xl sm:px-10 sm:py-4 sm:text-xl" href={call}><Phone className="ring-icon" size={23} />{phone}</a>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      <LocationMap />

      <section className="section bg-white">
        <div className="wrap">
          <h2 className="mb-7 text-center text-2xl font-black sm:text-4xl">Frequently Asked Questions</h2>
          <FaqList items={homeFaqs} />
        </div>
      </section>
    </main>
  );
}
