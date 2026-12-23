"use client";

import { useId, useState, type FormEvent } from "react";
import { emirates, studio } from "@/content/studio";
import { serviceTitles } from "@/content/services";
import { Arrow } from "./Buttons";

const timelines = ["As soon as possible", "Within 3 months", "3 – 6 months", "Still exploring"];

type Status = "idle" | "sending" | "delivered" | "undelivered";

export function EnquiryForm({ initialService }: { initialService?: string }) {
  const uid = useId();
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [data, setData] = useState({
    service: initialService ?? serviceTitles[0],
    emirate: "Dubai",
    timeline: timelines[1],
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "", // honeypot
  });
  const set = (key: keyof typeof data) => (e: { target: { value: string } }) => setData((d) => ({ ...d, [key]: e.target.value }));

  const summary = [
    `Project: ${data.service}`,
    `Emirate: ${data.emirate}`,
    `Timeline: ${data.timeline}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone && `Phone: ${data.phone}`,
    data.message && `\n${data.message}`,
  ].filter(Boolean).join("\n");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (step === 1) return setStep(2);
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      setStatus(body.delivered ? "delivered" : "undelivered");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "delivered" || status === "undelivered") {
    const mailto = `mailto:${studio.email}?subject=${encodeURIComponent(`Consultation — ${data.service}`)}&body=${encodeURIComponent(summary)}`;
    return (
      <div role="status" className="fade-up">
        <p className="label text-muted">{status === "delivered" ? "Received" : "One more step"}</p>
        <h3 className="h2 mt-3">{status === "delivered" ? <>Thank you, {data.name.split(" ")[0]}.</> : <>Your brief is ready.</>}</h3>
        <p className="mt-5 max-w-md opacity-75">
          {status === "delivered"
            ? "Your enquiry has reached the studio. We will be in touch to arrange a private consultation."
            : "Online delivery is not connected on this site yet, so nothing has been sent. Send your brief by email or copy it below."}
        </p>
        <pre className="mt-6 whitespace-pre-wrap border-l border-cocoa pl-5 font-sans text-sm opacity-80">{summary}</pre>
        {status === "undelivered" && (
          <div className="mt-8">
            <a className="action-row" href={mailto}>Open in email <Arrow /></a>
            <button type="button" className="action-row w-full" onClick={() => navigator.clipboard.writeText(summary).then(() => setCopied(true), () => setError("Copy is unavailable here — please select the text above."))}>
              {copied ? "Copied to clipboard" : "Copy brief"} <Arrow />
            </button>
          </div>
        )}
        {error && <p role="alert" className="mt-4 text-sm text-clay">{error}</p>}
        <button type="button" className="link mt-8" onClick={() => { setStatus("idle"); setStep(1); setCopied(false); }}>Start again</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <div className="mb-8 flex items-center gap-4">
        <span className="label text-muted">Step {step} of 2</span>
        <span className="relative h-px flex-1 bg-current/15">
          <span className="absolute inset-y-0 left-0 bg-cocoa transition-[width] duration-700" style={{ width: step === 1 ? "50%" : "100%" }} />
        </span>
      </div>

      {step === 1 ? (
        <div key="1" className="fade-up space-y-9">
          <fieldset>
            <legend className="h3 mb-5">What are we designing?</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {serviceTitles.map((t) => (
                <label key={t} className="choice">
                  <input type="radio" name={`${uid}-service`} value={t} checked={data.service === t} onChange={set("service")} />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-6 sm:grid-cols-2">
            <label><span className="label opacity-60">Emirate</span>
              <select className="field" value={data.emirate} onChange={set("emirate")}>
                {emirates.map((e) => <option key={e.name} className="text-ink">{e.name}</option>)}
              </select>
            </label>
            <label><span className="label opacity-60">Timeline</span>
              <select className="field" value={data.timeline} onChange={set("timeline")}>
                {timelines.map((t) => <option key={t} className="text-ink">{t}</option>)}
              </select>
            </label>
          </div>
        </div>
      ) : (
        <div key="2" className="fade-up space-y-6">
          <p className="h3">How shall we reach you?</p>
          <label className="block"><span className="label opacity-60">Full name *</span>
            <input className="field" required minLength={2} maxLength={100} autoComplete="name" value={data.name} onChange={set("name")} />
          </label>
          <div className="grid gap-6 sm:grid-cols-2">
            <label><span className="label opacity-60">Email *</span>
              <input className="field" type="email" required maxLength={150} autoComplete="email" value={data.email} onChange={set("email")} />
            </label>
            <label><span className="label opacity-60">Phone</span>
              <input className="field" type="tel" maxLength={30} autoComplete="tel" placeholder="+971" value={data.phone} onChange={set("phone")} />
            </label>
          </div>
          <label className="block"><span className="label opacity-60">About the space</span>
            <textarea className="field resize-y" rows={3} maxLength={2000} value={data.message} onChange={set("message")} placeholder="Size, community, what you would like to change…" />
          </label>
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" name="website" value={data.website} onChange={set("website")} />
          <p className="text-xs opacity-60">We use these details only to respond to your enquiry. See our <a href="/privacy" className="underline underline-offset-4">privacy policy</a>.</p>
        </div>
      )}

      {error && <p role="alert" className="mt-5 text-sm text-clay">{error}</p>}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
        {step === 2 ? <button type="button" className="link" onClick={() => setStep(1)}>Back</button> : <span />}
        <button type="submit" className="btn btn-dark" disabled={status === "sending"}>
          <span>{step === 1 ? "Continue" : status === "sending" ? "Sending" : "Send enquiry"}</span>
          <Arrow />
        </button>
      </div>
    </form>
  );
}
