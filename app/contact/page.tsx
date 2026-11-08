import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { address, call, email, phone, whatsapp } from "../content";
import Motion from "../motion";
import { LocationMap, PageIntro } from "../page-parts";
import { QuoteForm } from "../site";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quote | Layan Recovery Sheffield",
  description: "Call Layan Recovery on 07307 053986 or use our WhatsApp form to request a recovery or roadside service quote in Sheffield.",
};

const options = [
  { icon: Phone, label: "Call us", value: phone, href: call },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with Layan Recovery", href: whatsapp },
  { icon: Mail, label: "Email us", value: email, href: "mailto:" + email },
  { icon: MapPin, label: "Sheffield address", value: address, href: null },
];

export default function ContactPage() {
  return <main id="main-content">
    <Motion />
    <PageIntro title="Contact Layan Recovery" intro="Call to talk through a breakdown, or send your location and vehicle details on WhatsApp for a quote." />
    <section className="section bg-mist">
      <div className="wrap grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
        <div className="grid min-w-0 gap-3">
          {options.map(({ icon: Icon, label, value, href }) => <div data-reveal key={label} className="flex min-w-0 items-start gap-3 rounded-xl bg-white p-4 shadow-sm sm:p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-mist text-primary"><Icon size={20} /></span>
            <div className="min-w-0">
              <h2 className="font-bold">{label}</h2>
              {href ? <a href={href} className="break-words text-primary underline-offset-4 hover:underline">{value}</a> : <address className="text-slate-600 not-italic">{value}</address>}
            </div>
          </div>)}
        </div>
        <div id="quote" data-reveal className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-black sm:text-3xl">Request a WhatsApp Quote</h2>
          <p className="mt-3 mb-5 text-slate-600">Fill in the details below. WhatsApp will open with your message ready for you to send.</p>
          <QuoteForm standalone />
        </div>
      </div>
    </section>
    <LocationMap />
  </main>;
}
