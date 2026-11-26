"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MapPin, Mail, Truck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { address, call, email, phone, services, whatsapp } from "./content";

const links = [["Home", "/"], ["Services", "/services"], ["About Us", "/about"], ["Contact Us", "/contact"]];
const chat = whatsapp + "?text=" + encodeURIComponent("Hello Layan Recovery, I need help with my vehicle.");

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2a9.91 9.91 0 0 0-8.58 14.87L2 22l5.26-1.38A9.93 9.93 0 1 0 12.04 2Zm0 18.17a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.25 8.25 0 1 1 6.99 3.87Zm4.52-6.18c-.25-.13-1.47-.73-1.7-.81-.23-.09-.4-.13-.57.13-.17.25-.64.8-.79.97-.14.17-.29.19-.54.07a6.73 6.73 0 0 1-3.1-2.71c-.25-.43.25-.4.72-1.33.08-.17.04-.31-.02-.44-.06-.12-.56-1.36-.77-1.86-.2-.49-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.08s.9 2.42 1.02 2.59c.13.17 1.76 2.7 4.27 3.78 1.59.69 2.21.74 3 .63.48-.08 1.46-.6 1.66-1.18.21-.58.21-1.08.15-1.19-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function Logo({ inverse = false }: { inverse?: boolean }) {
  return <Link href="/" className="inline-flex shrink-0 max-w-full" aria-label="Layan Recovery home">
    <Image src={inverse ? "/logo-light.webp" : "/logo.webp"} alt="Layan Recovery" width={1108} height={177} unoptimized preload={!inverse} className="h-9 w-auto max-w-full object-contain lg:h-10 xl:h-11" />
  </Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
    <div className="wrap flex h-16 items-center justify-between">
      <Logo />
      <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
        {links.map(([name, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={"text-sm font-semibold hover:text-primary " + (pathname === href || pathname.startsWith(href + "/") ? "border-b-2 border-primary text-primary" : "")}>{name}</Link>)}
      </nav>
      <a className="button button-primary hidden px-5 py-2 text-sm lg:inline-flex" href={call}><Phone size={16} />{phone}</a>
      <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" className="grid size-11 place-items-center rounded-md text-primary hover:bg-primary/10 lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <nav id="mobile-menu" hidden={!open} className="border-t border-slate-200 bg-white lg:hidden" aria-label="Mobile navigation">
      <div className="wrap grid gap-1 py-3">
        {links.map(([name, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)} className="rounded-md p-3 font-semibold hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:text-primary">{name}</Link>)}
      </div>
    </nav>
  </header>;
}

export function Footer() {
  return <footer className="bg-ink py-12 text-slate-300">
    <div className="wrap">
      <div className="grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo inverse />
          <p className="my-6 max-w-sm leading-relaxed">Sheffield-based vehicle recovery and roadside help, from vehicle towing and breakdowns to flat batteries and damaged tyres.</p>
          <div className="flex gap-4">
            <a className="footer-icon" href={call} aria-label="Call Layan Recovery"><Phone size={18} /></a>
            <a className="footer-icon" href={chat} aria-label="Message Layan Recovery on WhatsApp"><WhatsAppIcon size={18} /></a>
          </div>
        </div>
        <div>
          <h2 className="mb-6 font-bold text-white">Recovery services</h2>
          <ul className="grid">{services.map(({ slug, name }) => <li key={slug}><Link className="inline-flex min-h-11 items-center" href={"/services/" + slug}>{name}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-6 font-bold text-white">Get in touch</h2>
          <ul className="grid gap-3">
            <li className="flex gap-2"><Phone className="shrink-0 text-teal-300" size={17} /><a href={call}>{phone}</a></li>
            <li className="flex gap-2"><MapPin className="shrink-0 text-teal-300" size={17} /><span>{address}</span></li>
            <li className="flex gap-2"><Mail className="shrink-0 text-teal-300" size={17} /><a className="break-all" href={"mailto:" + email}>{email}</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 border-t border-slate-700 pt-8 text-center text-xs">
        <p>© {new Date().getFullYear()} Layan Recovery. All rights reserved.</p>
        <p className="mt-2">Designed With <span className="text-teal-300">❤</span> by <a className="font-semibold text-teal-300" href="https://linkedo.co.uk/" target="_blank" rel="nofollow noopener noreferrer">Linkedo</a></p>
      </div>
    </div>
  </footer>;
}

export function FloatingContacts() {
  return <div className="floating-contacts">
    <a className="bg-[#dc2626]" href={call} aria-label="Call Layan Recovery"><Phone size={22} /></a>
    <a className="bg-[#147942]" href={chat} aria-label="Chat on WhatsApp"><WhatsAppIcon /></a>
  </div>;
}

export function QuoteForm({ standalone = false }: { standalone?: boolean }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = ["Hello Layan Recovery, please could I get a quote?", "Name: " + data.get("name"), "Service: " + data.get("service"), "Location: " + data.get("location"), "Vehicle and details: " + data.get("details")].join("\n");
    window.location.assign(whatsapp + "?text=" + encodeURIComponent(message));
  }

  const form = <form onSubmit={submit} className={standalone ? "grid gap-4" : "grid gap-3 px-5 pb-5"}>
      <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Service<select name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{services.map(({ name }) => <option key={name}>{name}</option>)}</select></label>
      <label>Location or postcode<input name="location" required maxLength={160} /></label>
      <label>Vehicle and what happened<textarea name="details" required maxLength={600} rows={3} /></label>
      <button className="button button-primary min-h-11 justify-self-start px-5 py-2" type="submit"><WhatsAppIcon size={18} />Open WhatsApp</button>
    </form>;

  return standalone ? form : (
    <details className="mx-auto mt-5 max-w-lg rounded-xl bg-white text-left text-ink">
      <summary className="cursor-pointer px-5 py-3 text-center font-bold text-primary">Request a WhatsApp quote</summary>
      {form}
    </details>
  );
}
