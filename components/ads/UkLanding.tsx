"use client";

import Image from "next/image";
import Script from "next/script";
import { useEffect, useState, type FormEvent } from "react";
import { whatsappHref } from "@/lib/site";

const ukWhatsapp = whatsappHref(
  "Hello TechDr, I am from the United Kingdom and need help with hip or knee replacement.",
  "919032292171",
);

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXT = new Set(["pdf", "jpg", "jpeg", "png"]);
const ALLOWED_TYPE = new Set(["application/pdf", "image/jpeg", "image/png"]);
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

function fileProblem(files: File[]) {
  if (files.length > 10) return "Add up to 10 files.";
  const invalid = files.find((file) => {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    return file.size > MAX_FILE_BYTES || !ALLOWED_EXT.has(ext) || (file.type !== "" && !ALLOWED_TYPE.has(file.type));
  });
  return invalid ? "Please check your uploaded files. Only PDF, JPG or PNG files up to 10 MB each are accepted." : "";
}

function campaignFields() {
  const params = new URLSearchParams(window.location.search);
  let saved: Record<string, string> = {};
  try {
    const parsed = JSON.parse(sessionStorage.getItem("utm") || "{}") as Record<string, string>;
    if (parsed && typeof parsed === "object") saved = parsed;
  } catch {
    saved = {};
  }
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) saved[key] = value.slice(0, 200);
  }
  sessionStorage.setItem("utm", JSON.stringify(saved));
  return saved;
}

function enquiryText(fields: { procedure: string; timeframe: string; budget: string; diagnosis: string; notes: string }) {
  const lines = [
    fields.procedure ? `Treatment of interest: ${fields.procedure}` : "",
    fields.timeframe ? `Timing: ${fields.timeframe}` : "",
    fields.budget ? `Funding: ${fields.budget}` : "",
    fields.diagnosis ? `Diagnosis received: ${fields.diagnosis}` : "",
    fields.notes,
  ].filter(Boolean);
  const text = lines.join("\n").slice(0, 2000);
  return text.length >= 10 ? text : `UK enquiry about ${fields.procedure || "hip or knee replacement"}.`;
}

function trackLead(treatment: string) {
  const win = window as Window & {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ event: "generate_lead", treatment, country: "United Kingdom" });
  win.fbq?.("track", "Lead", { content_name: treatment, content_category: "hip-knee" });
}

export function UkLanding({ pixelId, turnstileSiteKey }: { pixelId: string; turnstileSiteKey: string }) {
  const pixel = pixelId.replace(/\D/g, "");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [fileHint, setFileHint] = useState("PDF, JPG or PNG · Maximum 10 MB per file.");
  const [hintError, setHintError] = useState(false);
  const [message, setMessage] = useState("");
  const [messageError, setMessageError] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const previousLang = root.lang;
    root.lang = "en-GB";
    root.classList.add("uk-page");
    root.classList.remove("dark");
    campaignFields();
    return () => {
      root.lang = previousLang;
      root.classList.remove("uk-page");
    };
  }, []);

  useEffect(() => {
    if (!turnstileSiteKey || document.getElementById("uk-turnstile-script")) return;
    const script = document.createElement("script");
    script.id = "uk-turnstile-script";
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    document.body.appendChild(script);
  }, [turnstileSiteKey]);

  function onFiles(list: FileList | null) {
    const files = [...(list ?? [])].filter((file) => file.size > 0);
    const problem = fileProblem(files);
    setHintError(Boolean(problem));
    setFileHint(problem || (files.length ? `${files.length} file(s) selected.` : "PDF, JPG or PNG · Maximum 10 MB per file."));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setMessage("");
    const selected = [...(form.elements.namedItem("reports") as HTMLInputElement).files ?? []].filter((file) => file.size > 0);
    const problem = fileProblem(selected);
    if (problem) {
      setMessageError(true);
      setMessage(problem);
      return;
    }
    const token = String(new FormData(form).get("cf-turnstile-response") ?? "");
    if (turnstileSiteKey && !token) {
      setMessageError(true);
      setMessage("Please complete the spam check, then submit again.");
      return;
    }

    const read = (name: string) => String(new FormData(form).get(name) ?? "").trim();
    const procedure = read("procedure");
    setPending(true);
    const body = new FormData();
    body.set("name", read("fullName"));
    body.set("email", read("email"));
    body.set("phone", read("phone"));
    body.set("country", read("country"));
    body.set("treatment", procedure);
    body.set(
      "condition",
      enquiryText({
        procedure,
        timeframe: read("timeframe"),
        budget: read("budget"),
        diagnosis: read("diagnosis"),
        notes: read("notes"),
      }),
    );
    body.set("consent", "true");
    body.set("hp_field", read("hp_field"));
    body.set("turnstileToken", token);
    body.set("pageUrl", window.location.href.slice(0, 500));
    const campaign = campaignFields();
    for (const key of UTM_KEYS) body.set(key, campaign[key] ?? "");
    for (const file of selected) body.append("reports", file);

    try {
      const response = await fetch("/api/quote", { method: "POST", body });
      const payload = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!response.ok || !payload.ok) {
        setMessageError(true);
        setMessage(payload.message || "We could not submit your enquiry right now. Please try again later or email medicaltourism@techdr.in.");
        return;
      }
      trackLead(procedure);
      form.reset();
      setFileHint("PDF, JPG or PNG · Maximum 10 MB per file.");
      setHintError(false);
      setDone(true);
    } catch {
      setMessageError(true);
      setMessage("We could not submit your enquiry right now. Please try again later or email medicaltourism@techdr.in.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="uk-ads">
      <style>{css}</style>
      {pixel ? (
        <Script id="uk-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView');`}
        </Script>
      ) : null}
      <div className="topbar">
        <div className="wrap">
          <span>INTERNATIONAL PATIENT SERVICES · INDIA</span>
          <span>For patients in the United Kingdom</span>
        </div>
      </div>
      <header>
        <div className="wrap nav">
          <a className="brand" href="#estimate" aria-label="Medical Tourism by TechDr home">
            <span className="brandmark">+</span>
            <span>
              Medical Tourism <small>by TechDr</small>
            </span>
          </a>
          <nav className="navlinks">
            <a href="#why-india">Why India</a>
            <a href="#process">How it works</a>
            <a href="#cost">Treatment costs</a>
            <a href="#faq">FAQs</a>
          </nav>
          <a className="btn small" href="#estimate">
            Request an estimate
          </a>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <div className="eyebrow">
                <span className="flag">🇬🇧</span> For UK patients · Hip & knee
              </div>
              <h1>Hip & knee replacement treatment in India.</h1>
              <p>Explore self-funded treatment options with experienced orthopaedic specialists and coordinated support for your medical journey.</p>
              <div className="wait-card">
                <strong>832,258</strong>
                <span>incomplete trauma &amp; orthopaedic pathways in England · October 2026¹</span>
              </div>
              <div className="hero-actions">
                <a className="btn" href="#estimate">
                  Request your treatment estimate <span aria-hidden="true">→</span>
                </a>
                <a className="btn whatsapp" href={ukWhatsapp} target="_blank" rel="noopener">
                  <WhatsAppIcon /> WhatsApp us
                </a>
                <a className="btn navy" href="#process">
                  How it works
                </a>
              </div>
              <div className="trustline">
                ¹ NHS England RTT waiting times, October 2026. Pathways are not the same as individual patients. Individual assessment · Hospital-issued quotation · International patient coordination
              </div>
            </div>
            <div className="hero-art">
              <div className="hero-photos">
                <figure className="hip">
                  <Image
                    src="/hip.webp"
                    alt="Medical illustration of a hip joint"
                    fill
                    priority
                    quality={90}
                    sizes="(max-width: 900px) 160vw, 900px"
                    style={{ objectFit: "cover", objectPosition: "32% center" }}
                  />
                  <figcaption>Hip replacement</figcaption>
                </figure>
                <figure className="knee">
                  <Image
                    src="/knee.webp"
                    alt="Medical illustration of a knee joint"
                    fill
                    priority
                    quality={90}
                    sizes="(max-width: 900px) 160vw, 900px"
                    style={{ objectFit: "cover", objectPosition: "88% center" }}
                  />
                  <figcaption>Knee replacement</figcaption>
                </figure>
              </div>
              <div className="stat">
                <strong>£3,750–£7,500</strong>
                <span>Inclusive of flight tickets, airport pickup and drop, and your stay in India.</span>
              </div>
            </div>
          </div>
        </section>

        <div className="price-band">
          <div className="wrap">
          <div className="price-grid">
            <div>
              <div className="price-title">Inclusive package range</div>
              <div className="price">$5,000–$10,000</div>
              <div className="price-note">Approximately £3,750–£7,500 · flights, airport pickup and drop, and stay included</div>
            </div>
            <div>
              <strong>Hip replacement</strong>
              <div className="price-note">Treatment options subject to medical assessment.</div>
            </div>
            <div>
              <strong>Knee replacement</strong>
              <div className="price-note">Treatment options subject to medical assessment.</div>
            </div>
          </div>
          <div className="includes">
            <span>Included</span>
            <strong>Flight tickets</strong>
            <strong>Airport pickup &amp; drop</strong>
            <strong>Stay in India</strong>
          </div>
          </div>
        </div>

        <section id="why-india">
          <div className="wrap">
            <div className="section-head">
              <div className="kicker">Coordinated care</div>
              <h2>Plan your treatment journey with clarity.</h2>
              <p>We help international patients connect with suitable hospitals and coordinate the practical steps around treatment in India.</p>
            </div>
            <div className="benefits">
              <article className="benefit">
                <div className="ico">🏥</div>
                <h3>Hospital options</h3>
                <p>Explore partner hospitals and available orthopaedic services based on your case.</p>
              </article>
              <article className="benefit">
                <div className="ico">👨‍⚕️</div>
                <h3>Specialist review</h3>
                <p>Share your reports for review by the treating hospital&apos;s clinical team.</p>
              </article>
              <article className="benefit">
                <div className="ico">📋</div>
                <h3>Written estimate</h3>
                <p>Receive a hospital quotation based on the proposed procedure and clinical assessment.</p>
              </article>
              <article className="benefit">
                <div className="ico">✈️</div>
                <h3>The whole trip</h3>
                <p>Flight tickets, airport pickup and drop, and your stay in India are included.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="process" id="process">
          <div className="wrap">
            <div className="section-head">
              <div className="kicker">A clear process</div>
              <h2>From your first enquiry to your treatment plan.</h2>
              <p>Each step depends on the information available and the treating hospital&apos;s assessment.</p>
            </div>
            <div className="steps">
              <article className="step">
                <h3>Submit your enquiry</h3>
                <p>Tell us whether you are considering hip replacement, knee replacement or both.</p>
              </article>
              <article className="step">
                <h3>Share medical reports</h3>
                <p>Provide relevant reports and imaging for the hospital&apos;s clinical review.</p>
              </article>
              <article className="step">
                <h3>Review your estimate</h3>
                <p>We coordinate a proposed treatment plan and written hospital quotation.</p>
              </article>
              <article className="step">
                <h3>Plan your visit</h3>
                <p>We arrange the flight tickets, airport pickup and drop, and your stay in India around the treatment plan.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="cost">
          <div className="wrap cost-layout">
            <div className="cost-card">
              <div className="kicker" style={{ color: "#8de0df" }}>
                Indicative pricing
              </div>
              <div className="big">$5,000–$10,000</div>
              <strong>Approx. £3,750–£7,500</strong>
              <p>An inclusive package: flight tickets, airport pickup and drop, and your stay in India. The written quotation names the procedure, implant, and length of stay for your case.</p>
              <div className="fine">Treatment suitability is decided by the treating hospital after it reviews your reports.</div>
            </div>
            <div>
              <div className="kicker">Understand your options</div>
              <h2 className="cost-heading">A treatment estimate based on your medical information.</h2>
              <div className="cost-points">
                <div className="cost-point">
                  <div className="tick">✓</div>
                  <div>
                    <strong>Case-specific review</strong>
                    <span>Clinical suitability and procedure recommendations are determined by the treating medical team.</span>
                  </div>
                </div>
                <div className="cost-point">
                  <div className="tick">✓</div>
                  <div>
                    <strong>Trip included</strong>
                    <span>Flight tickets, airport pickup and drop, and your stay in India are part of the package.</span>
                  </div>
                </div>
                <div className="cost-point">
                  <div className="tick">✓</div>
                  <div>
                    <strong>Timing confirmed individually</strong>
                    <span>Surgery dates depend on pre-operative tests, fitness for surgery, availability and surgeon clearance.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="form-section" id="estimate">
          <div className="wrap form-shell">
            <aside className="form-intro">
              <div className="kicker" style={{ color: "#8de0df" }}>
                Start your enquiry
              </div>
              <h2>Request a hip or knee replacement estimate.</h2>
              <p>Share a few details so our international patient team can understand your enquiry and guide you through the next steps.</p>
              <ul>
                <li>Flight tickets included</li>
                <li>Airport pickup and drop in India</li>
                <li>Stay in India included</li>
              </ul>
              <p className="emergency">
                Please do not use this form for emergencies. Contact local emergency services or your current treating clinician if you need urgent medical care.
              </p>
            </aside>
            <div className="form-card">
              {done ? (
                <div className="form-message show info" role="status">
                  Thank you. Your enquiry has been submitted. A coordinator will contact you about the next steps.
                </div>
              ) : (
                <>
                  <h3>Your treatment enquiry</h3>
                  <p>Fields marked * are required. Uploads are limited to PDF, JPG and PNG files up to 10 MB each.</p>
                  <form id="leadForm" onSubmit={onSubmit}>
                    <div className="fields">
                      <div className="field">
                        <label htmlFor="fullName">Full name *</label>
                        <input id="fullName" name="fullName" autoComplete="name" minLength={2} maxLength={80} required />
                      </div>
                      <div className="field">
                        <label htmlFor="email">Email address *</label>
                        <input id="email" name="email" type="email" autoComplete="email" maxLength={120} required />
                      </div>
                      <div className="field">
                        <label htmlFor="phone">UK phone number *</label>
                        <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" minLength={6} maxLength={40} placeholder="+44" required />
                      </div>
                      <div className="field">
                        <label htmlFor="country">Country of residence *</label>
                        <select id="country" name="country" required defaultValue="United Kingdom">
                          <option value="United Kingdom">United Kingdom</option>
                          <option>Ireland</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="procedure">Treatment of interest *</label>
                        <select id="procedure" name="procedure" required defaultValue="">
                          <option value="">Please select</option>
                          <option>Hip replacement</option>
                          <option>Knee replacement</option>
                          <option>Both hip and knee</option>
                          <option>Not sure / need guidance</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="timeframe">When are you considering treatment?</label>
                        <select id="timeframe" name="timeframe" defaultValue="">
                          <option value="">Please select</option>
                          <option>As soon as medically suitable</option>
                          <option>Within 1–3 months</option>
                          <option>Within 3–6 months</option>
                          <option>Just researching</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="budget">How do you plan to fund treatment?</label>
                        <select id="budget" name="budget" defaultValue="">
                          <option value="">Please select</option>
                          <option>Self-funded</option>
                          <option>Private medical insurance (subject to coverage)</option>
                          <option>Not yet decided</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="diagnosis">Have you received a diagnosis?</label>
                        <select id="diagnosis" name="diagnosis" defaultValue="">
                          <option value="">Please select</option>
                          <option>Yes</option>
                          <option>No</option>
                          <option>Awaiting further assessment</option>
                        </select>
                      </div>
                      <div className="field full">
                        <label htmlFor="notes">Briefly describe your condition (optional)</label>
                        <textarea
                          id="notes"
                          name="notes"
                          maxLength={1500}
                          placeholder="For example: which joint is affected, diagnosis, previous treatment or questions. Please avoid including unnecessary sensitive details."
                        />
                      </div>
                      <div className="field full">
                        <label htmlFor="reports">Upload medical reports (optional)</label>
                        <input id="reports" name="reports" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple onChange={(event) => onFiles(event.target.files)} />
                        <span className="hint" id="fileHint" style={hintError ? { color: "#a33" } : undefined}>
                          {fileHint}
                        </span>
                      </div>
                      <div className="field full">
                        <label className="check">
                          <input type="checkbox" id="consent" name="consent" required />
                          <span>
                            I agree that TechDr may contact me about this enquiry and handle the information I submit in accordance with its{" "}
                            <a href="/privacy-policy">privacy notice</a>. *
                          </span>
                        </label>
                      </div>
                    </div>
                    <p className="hp" aria-hidden="true">
                      <input name="hp_field" tabIndex={-1} autoComplete="off" defaultValue="" />
                    </p>
                    {turnstileSiteKey ? <div className="cf-turnstile" data-sitekey={turnstileSiteKey} /> : null}
                    <button className="btn navy" type="submit" disabled={pending}>
                      {pending ? "Submitting…" : "Submit treatment enquiry"} {!pending ? <span aria-hidden="true"> →</span> : null}
                    </button>
                    {message ? (
                      <div id="formMessage" className={`form-message show ${messageError ? "error" : "info"}`} role="status" aria-live="polite">
                        {message}
                      </div>
                    ) : null}
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="wrap">
            <div className="section-head">
              <div className="kicker">Frequently asked questions</div>
              <h2>What should you know before enquiring?</h2>
            </div>
            <div className="faq">
              <details>
                <summary>What does the package include?</summary>
                <p>Flight tickets, airport pickup and drop in India, and your stay. The written quotation also sets out the proposed treatment for your case.</p>
              </details>
              <details>
                <summary>Is the displayed price a confirmed quote?</summary>
                <p>No. The displayed range is indicative only. The treating hospital must review your case and issue a written quotation confirming the proposed treatment and inclusions.</p>
              </details>
              <details>
                <summary>Can surgery take place within one day of arrival?</summary>
                <p>Not as a guarantee. The timing depends on your medical records, in-person assessment, investigations, fitness for surgery, hospital availability and the surgeon&apos;s clearance. Do not book travel until the hospital confirms the plan.</p>
              </details>
              <details>
                <summary>Do I need to send medical reports?</summary>
                <p>Relevant orthopaedic consultation notes and imaging reports can help the hospital understand your case. The treating team may request additional information or investigations.</p>
              </details>
              <details>
                <summary>Does TechDr provide medical treatment?</summary>
                <p>No. TechDr is a medical tourism facilitator. Diagnosis, treatment decisions, surgery and clinical care are provided by the treating hospital and its medical professionals.</p>
              </details>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">Medical Tourism by TechDr</div>
              <div className="footer-role">International patient coordination · India</div>
            </div>
            <div className="footer-links">
              <a href="https://medicaltourism.techdr.in/" target="_blank" rel="noopener">
                Main website
              </a>
              <a href="/privacy-policy">Privacy notice</a>
              <a href="/terms">Terms</a>
              <a href={ukWhatsapp} target="_blank" rel="noopener">
                WhatsApp
              </a>
              <a href="mailto:medicaltourism@techdr.in">Email us</a>
            </div>
          </div>
          <div className="footer-small">
            TechDr is a medical tourism facilitator and is not a hospital or healthcare provider. Medical information on this page is general and does not constitute medical advice. Treatment suitability, timing, costs and outcomes are determined by the treating hospital and its clinicians. Indicative prices are not an offer or final quotation. Any hospital accreditation should be verified for the specific facility providing care.
          </div>
        </div>
      </footer>
      <a className="wa-float" href={ukWhatsapp} target="_blank" rel="noopener">
        <WhatsAppIcon /> WhatsApp
      </a>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l5.9-1.1A11 11 0 0 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3.5.6.7-3.4-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.3a.5.5 0 0 0 0-.5c0-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.1 3.6 4.6 4.6 0 0 0 2.8.7 2.5 2.5 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.3z" />
    </svg>
  );
}

const css = `
.uk-ads{--navy:#0b2342;--blue:#123e70;--teal:#0b8c91;--gold:#e8b94f;--ink:#172b45;--muted:#62738a;--pale:#edf5fb;--white:#fff;--line:#dbe5ee;--shadow:0 18px 55px rgba(9,35,66,.12);font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;color:var(--ink);background:#f7f9fc;line-height:1.55;min-height:100vh;padding-bottom:72px}
html.uk-page,html.uk-page body{background:#f7f9fc;color:#172b45}
.uk-ads a{color:inherit}
.uk-ads .wrap{width:min(1160px,calc(100% - 40px));margin:auto}
.uk-ads .topbar{background:var(--navy);color:#e9f2fb;font-size:13px}
.uk-ads .topbar .wrap{display:flex;justify-content:space-between;gap:16px;padding:9px 0}
.uk-ads header{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20}
.uk-ads .nav{display:flex;align-items:center;justify-content:space-between;min-height:78px;gap:20px}
.uk-ads .brand{display:flex;align-items:center;gap:11px;text-decoration:none;color:var(--navy);font-weight:800;letter-spacing:-.4px}
.uk-ads .brandmark{width:42px;height:42px;border-radius:13px;background:linear-gradient(145deg,#0b9b9b,#1260a0);display:grid;place-items:center;color:#fff;font-size:28px;font-weight:500}
.uk-ads .brand small{display:block;font-size:11px;color:var(--muted);font-weight:600;letter-spacing:.8px;text-transform:uppercase}
.uk-ads .navlinks{display:flex;align-items:center;gap:25px;font-size:14px;color:#40536b}
.uk-ads .navlinks a{text-decoration:none}
.uk-ads .navlinks a:hover{color:var(--teal)}
.uk-ads .btn{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:999px;padding:14px 22px;background:var(--gold);color:#172b45;text-decoration:none;font-weight:800;cursor:pointer;box-shadow:0 8px 20px rgba(232,185,79,.22);transition:.2s}
.uk-ads .btn:hover{transform:translateY(-2px);filter:brightness(1.03)}
.uk-ads .btn:disabled{opacity:.65;cursor:wait;transform:none}
.uk-ads .btn.navy{background:var(--navy);color:#fff;box-shadow:none}
.uk-ads .btn.whatsapp{gap:8px;background:#1fa855;color:#fff;box-shadow:0 8px 20px rgba(31,168,85,.25)}
.uk-ads .wa-float{position:fixed;right:18px;bottom:18px;z-index:30;display:inline-flex;align-items:center;gap:8px;background:#1fa855;color:#fff;text-decoration:none;font-weight:800;border-radius:999px;padding:14px 18px;box-shadow:0 10px 28px rgba(11,35,66,.22)}
.uk-ads .btn.small{padding:11px 17px;font-size:13px}
.uk-ads .hero{position:relative;overflow:hidden;background:radial-gradient(circle at 88% 15%,rgba(37,154,177,.22),transparent 30%),linear-gradient(120deg,#f4f9fd 0%,#e8f2fa 55%,#f8fbfe 100%);padding:66px 0 58px}
.uk-ads .hero-grid{display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:42px}
.uk-ads .eyebrow{display:inline-flex;align-items:center;gap:8px;border-radius:99px;padding:8px 13px;background:#e1edf7;color:#17456e;font-weight:800;font-size:12px;letter-spacing:1.1px;text-transform:uppercase}
.uk-ads .flag{font-size:18px}
.uk-ads h1{font-size:clamp(36px,5vw,62px);line-height:1.04;letter-spacing:-2.2px;color:var(--navy);margin:20px 0 17px}
.uk-ads .hero p{font-size:18px;color:#52677f;max-width:590px;margin:0 0 25px}
.uk-ads .wait-card{display:inline-block;background:#fff;border:1px solid #dbe5ee;border-left:4px solid #d83b4a;border-radius:12px;padding:12px 16px;margin:0 0 22px;box-shadow:0 6px 18px rgba(9,35,66,.05)}
.uk-ads .wait-card strong{display:block;font-size:25px;line-height:1.1;color:#0b2342}
.uk-ads .wait-card span{font-size:12px;color:#62738a}
.uk-ads .hero-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.uk-ads .trustline{font-size:12px;color:#65788c;margin-top:18px}
.uk-ads .hero-art{position:relative;display:grid;gap:14px;width:min(100%,520px);justify-self:end}
.uk-ads .hero-photos{display:grid;grid-template-columns:1.25fr .95fr;gap:12px;align-items:stretch}
.uk-ads .hero-photos figure{position:relative;margin:0;height:390px;border-radius:26px;overflow:hidden;box-shadow:var(--shadow);border:1px solid rgba(255,255,255,.9)}
.uk-ads .hero-photos .hip{background:#121820}
.uk-ads .hero-photos .knee{background:#fff}
.uk-ads .hero-photos figcaption{position:absolute;left:12px;bottom:12px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;font-size:12px;font-weight:800;color:var(--navy);box-shadow:0 8px 22px rgba(9,35,66,.1)}
.uk-ads .stat{background:var(--navy);color:#fff;border-radius:18px;padding:16px 20px;box-shadow:var(--shadow);justify-self:end;max-width:280px}
.uk-ads .stat strong{display:block;font-size:29px;line-height:1.1;color:var(--gold)}
.uk-ads .stat span{font-size:12px;color:#dce8f2}
.uk-ads .price-band{margin-top:-1px;background:var(--navy);color:#fff;padding:22px 0}
.uk-ads .price-grid{display:grid;grid-template-columns:1.1fr 1fr 1fr;align-items:center;gap:20px}
.uk-ads .price-title{font-size:13px;color:#c9d8e7;text-transform:uppercase;letter-spacing:1px}
.uk-ads .price{font-size:clamp(27px,3vw,38px);font-weight:900;letter-spacing:-1px;color:var(--gold)}
.uk-ads .price-note{font-size:12px;color:#d0dce8}
.uk-ads .includes{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-top:18px;padding-top:16px;border-top:1px solid rgba(255,255,255,.16)}
.uk-ads .includes span{font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#c9d8e7}
.uk-ads .includes strong{font-size:14px;background:rgba(255,255,255,.08);border-radius:999px;padding:7px 12px}
.uk-ads section{padding:76px 0}
.uk-ads .section-head{text-align:center;max-width:720px;margin:0 auto 38px}
.uk-ads .kicker{color:var(--teal);font-size:12px;font-weight:900;text-transform:uppercase;letter-spacing:1.5px}
.uk-ads .section-head h2,.uk-ads .cost-heading{font-size:clamp(28px,3.4vw,42px);line-height:1.12;letter-spacing:-1.1px;color:var(--navy);margin:10px 0 12px}
.uk-ads .cost-heading{font-size:34px;letter-spacing:-1px}
.uk-ads .section-head p{color:var(--muted);margin:0}
.uk-ads .benefits{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.uk-ads .benefit{background:#fff;border:1px solid var(--line);border-radius:18px;padding:23px;box-shadow:0 8px 24px rgba(9,35,66,.04)}
.uk-ads .benefit .ico{width:43px;height:43px;border-radius:13px;background:#e7f3f5;display:grid;place-items:center;font-size:22px;margin-bottom:14px}
.uk-ads .benefit h3{font-size:16px;color:var(--navy);margin:0 0 7px}
.uk-ads .benefit p{font-size:13px;color:var(--muted);margin:0}
.uk-ads .process{background:#edf4f9}
.uk-ads .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;counter-reset:step}
.uk-ads .step{background:#fff;border-radius:18px;padding:23px;border:1px solid #e1eaf1;position:relative}
.uk-ads .step:before{counter-increment:step;content:"0" counter(step);display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--navy);color:#fff;font-weight:800;margin-bottom:15px}
.uk-ads .step h3{font-size:16px;margin:0 0 7px;color:var(--navy)}
.uk-ads .step p{font-size:13px;color:var(--muted);margin:0}
.uk-ads .cost-layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:34px;align-items:center}
.uk-ads .cost-card{background:linear-gradient(145deg,#0b2342,#164d78);color:#fff;border-radius:24px;padding:32px;box-shadow:var(--shadow)}
.uk-ads .cost-card .big{font-size:clamp(34px,4vw,48px);font-weight:900;color:var(--gold);letter-spacing:-1.5px}
.uk-ads .cost-card p{color:#d4e2ee;font-size:14px}
.uk-ads .cost-card .fine{font-size:11px;color:#b8cadb;margin-top:18px}
.uk-ads .cost-points{display:grid;gap:15px}
.uk-ads .cost-point{display:flex;gap:14px;align-items:flex-start}
.uk-ads .tick{flex:0 0 28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#e2f2f1;color:#087d80;font-weight:900}
.uk-ads .cost-point strong{display:block;color:var(--navy);margin-bottom:3px}
.uk-ads .cost-point span{font-size:13px;color:var(--muted)}
.uk-ads .form-section{background:linear-gradient(135deg,#eaf3f9,#f8fbfd)}
.uk-ads .form-shell{display:grid;grid-template-columns:.8fr 1.2fr;gap:30px;align-items:start}
.uk-ads .form-intro{background:var(--navy);color:#fff;border-radius:24px;padding:30px;position:sticky;top:105px}
.uk-ads .form-intro h2{font-size:32px;line-height:1.1;margin:12px 0}
.uk-ads .form-intro p{color:#d0deea;font-size:14px}
.uk-ads .form-intro ul{padding-left:18px;color:#e4edf5;font-size:13px}
.uk-ads .emergency{font-size:11px;color:#a9bdcf}
.uk-ads .form-card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:30px;box-shadow:var(--shadow)}
.uk-ads .form-card h3{color:var(--navy);font-size:23px;margin:0 0 5px}
.uk-ads .form-card>p{color:var(--muted);font-size:13px;margin:0 0 23px}
.uk-ads .fields{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.uk-ads .field{display:flex;flex-direction:column;gap:6px}
.uk-ads .field.full{grid-column:1/-1}
.uk-ads label{font-size:12px;font-weight:800;color:#344a63}
.uk-ads input,.uk-ads select,.uk-ads textarea{width:100%;border:1px solid #ccd9e4;border-radius:10px;padding:12px 13px;font:inherit;font-size:14px;color:var(--ink);background:#fff;outline:none}
.uk-ads input:focus,.uk-ads select:focus,.uk-ads textarea:focus{border-color:#168a9a;box-shadow:0 0 0 3px rgba(22,138,154,.12)}
.uk-ads input[type=file]{padding:10px;background:#f8fafc}
.uk-ads textarea{min-height:90px;resize:vertical}
.uk-ads .hint{font-size:11px;color:#78899a}
.uk-ads .check{display:flex;align-items:flex-start;gap:10px;font-size:12px;color:#52677f;font-weight:500}
.uk-ads .check input{width:auto;margin-top:3px}
.uk-ads .check a{color:#0b8c91;text-decoration:underline}
.uk-ads .hp{position:absolute;left:-9999px;height:1px;width:1px;overflow:hidden}
.uk-ads .form-card .btn{width:100%;margin-top:18px}
.uk-ads .form-message{display:none;margin-top:14px;border-radius:10px;padding:12px;font-size:13px}
.uk-ads .form-message.show{display:block}
.uk-ads .form-message.error{background:#fff0ef;color:#9c302a}
.uk-ads .form-message.info{background:#eaf5f2;color:#17685e}
.uk-ads .faq{max-width:850px;margin:auto}
.uk-ads .faq details{background:#fff;border:1px solid var(--line);border-radius:13px;padding:17px 20px;margin-bottom:11px}
.uk-ads .faq summary{font-weight:800;color:var(--navy);cursor:pointer}
.uk-ads .faq p{color:var(--muted);font-size:14px;margin:12px 0 0}
.uk-ads footer{background:#081b33;color:#c5d4e2;padding:38px 0 25px}
.uk-ads .footer-grid{display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap}
.uk-ads .footer-brand{color:#fff;font-weight:800}
.uk-ads .footer-role{font-size:13px;margin-top:5px}
.uk-ads .footer-small{font-size:11px;color:#9db0c2;max-width:720px;margin-top:20px}
.uk-ads .footer-links{display:flex;gap:18px;font-size:13px}
.uk-ads .footer-links a{color:#d9e5ef;text-decoration:none}
@media(max-width:900px){
  .uk-ads .hero-grid,.uk-ads .cost-layout,.uk-ads .form-shell{grid-template-columns:1fr}
  .uk-ads .hero-art{justify-self:stretch;width:100%}
  .uk-ads .hero-photos figure{height:300px}
  .uk-ads .benefits,.uk-ads .steps{grid-template-columns:repeat(2,1fr)}
  .uk-ads .price-grid{grid-template-columns:1fr 1fr}
  .uk-ads .price-grid>div:first-child{grid-column:1/-1}
  .uk-ads .form-intro{position:static}
  .uk-ads .navlinks{display:none}
}
@media(max-width:560px){
  .uk-ads .wrap{width:min(100% - 28px,1160px)}
  .uk-ads .topbar .wrap{font-size:11px}
  .uk-ads .nav{min-height:66px}
  .uk-ads .hero{padding:42px 0}
  .uk-ads .hero p{font-size:16px}
  .uk-ads .hero-photos{gap:8px}
  .uk-ads .hero-photos figure{height:220px;border-radius:18px}
  .uk-ads .hero-photos figcaption{left:8px;bottom:8px;padding:6px 9px}
  .uk-ads .stat{justify-self:stretch;max-width:none;padding:12px 14px}
  .uk-ads .benefits,.uk-ads .steps{grid-template-columns:1fr 1fr}
  .uk-ads .benefit,.uk-ads .step{padding:17px}
  .uk-ads .price-grid{grid-template-columns:1fr}
  .uk-ads .price-grid>div:first-child{grid-column:auto}
  .uk-ads .price-band{padding:25px 0}
  .uk-ads section{padding:55px 0}
  .uk-ads .fields{grid-template-columns:1fr}
  .uk-ads .field.full{grid-column:auto}
  .uk-ads .form-card,.uk-ads .form-intro{padding:20px}
  .uk-ads .form-intro{padding:23px}
  .uk-ads .footer-grid{display:block}
  .uk-ads .footer-links{margin-top:18px;flex-wrap:wrap}
}
`;
