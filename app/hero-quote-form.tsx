"use client";

import type { FormEvent } from "react";
import { MessageCircle, ReceiptText } from "lucide-react";
import { whatsapp } from "./content";

const vehicleTypes = ["Car", "SUV / 4x4", "Van", "Motorcycle", "Other"];
const fieldClass = "min-h-11 min-w-0 focus:border-primary focus-visible:outline-primary";

function QuoteToggle({ label, name, options }: {
  label: string;
  name: string;
  options: readonly [string, string];
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 text-sm font-semibold">{label}</legend>
      <div className="grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-mist p-1">
        {options.map((option) => (
          <label key={option} className="relative min-w-0 cursor-pointer">
            <input className="peer sr-only" type="radio" name={name} value={option} required />
            <span className="flex min-h-11 items-center justify-center rounded-lg px-1.5 text-center text-sm leading-tight text-ink transition-colors hover:bg-white peer-checked:bg-primary peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function HeroQuoteForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hi Layan Recovery, I'd like a recovery quote.",
      "",
      `Pickup location / postcode: ${data.get("pickup")}`,
      `Drop-off location / postcode: ${data.get("dropoff")}`,
      `Vehicle type: ${data.get("vehicle")}`,
      `Rolling status: ${data.get("rolling")}`,
      `Transmission: ${data.get("transmission")}`,
      `Phone number: ${data.get("phone")}`,
    ].join("\n");

    window.location.assign(`${whatsapp}?text=${encodeURIComponent(message)}`);
  }

  return (
    <div data-hero="quote" className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-ink/10 sm:rounded-3xl sm:p-6 xl:p-7">
      <div className="mb-5 flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mist text-primary">
          <ReceiptText size={22} aria-hidden="true" />
        </span>
        <div>
          <h2 id="hero-quote-title" className="text-xl leading-tight font-black text-ink sm:text-2xl">Get a Recovery Quote</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">Add your journey and vehicle details to start a WhatsApp chat.</p>
        </div>
      </div>

      <form aria-labelledby="hero-quote-title" onSubmit={submit} className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label>
          Pickup location / postcode
          <input name="pickup" placeholder="e.g. S1 2GL" maxLength={160} className={fieldClass} required />
        </label>
        <label>
          Drop-off location / postcode
          <input name="dropoff" placeholder="e.g. S9 1EP" maxLength={160} className={fieldClass} required />
        </label>
        <label>
          Vehicle type
          <select name="vehicle" defaultValue="" className={fieldClass} required>
            <option value="" disabled>Select vehicle type</option>
            {vehicleTypes.map((vehicle) => <option key={vehicle}>{vehicle}</option>)}
          </select>
        </label>
        <label>
          Phone number
          <input type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" maxLength={32} className={fieldClass} required />
        </label>
        <QuoteToggle label="Can the vehicle roll?" name="rolling" options={["Rolling", "Not rolling"]} />
        <QuoteToggle label="Transmission" name="transmission" options={["Manual", "Automatic"]} />
        <button type="submit" className="button button-primary mt-1 min-h-12 px-4 py-3 sm:col-span-2">
          <MessageCircle size={20} aria-hidden="true" /> Request Quote on WhatsApp
        </button>
      </form>
    </div>
  );
}
