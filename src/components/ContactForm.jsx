import { useState } from "react";
import { Icon } from "./Icons";
import { person } from "../data/profile";

/** Keep in step with the `inquiries` set in api/contact.js. */
const inquiries = [
  "Engineering role",
  "Blockchain or smart contract work",
  "Project collaboration",
  "Freelance work",
  "Just saying hello",
];

const post = (url, body) => fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify(body),
});

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [delivered, setDelivered] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.get("_honey")) return;
    const value = (key) => String(fields.get(key) || "").trim();
    const message = { name: value("name"), email: value("email"), inquiry: value("inquiry"), message: value("message") };

    setSending(true);
    setDelivered(false);
    setStatus("");
    try {
      let useFormSubmit = import.meta.env.DEV;
      if (!useFormSubmit) {
        const response = await post("/api/contact", { ...message, website: "" });
        const result = await response.json().catch(() => ({}));
        if (response.status === 503 && result.code === "EMAIL_NOT_CONFIGURED") {
          // Resend is not set up in this environment, so fall back to FormSubmit.
          useFormSubmit = true;
        } else if (!response.ok || result.success !== true) {
          throw new Error(result.error || "Your message could not be sent.");
        }
      }
      if (useFormSubmit) {
        const response = await post("https://formsubmit.co/ajax/" + person.email, {
          ...message, _subject: "New portfolio inquiry", _captcha: "false",
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || (result.success !== true && result.success !== "true")) {
          throw new Error(result.message || "Your message could not be sent.");
        }
      }
      setDelivered(true);
      setStatus(`Thanks, ${message.name}. Your message is in my inbox, and I'll reply within 24 hours.`);
      form.reset();
    } catch (error) {
      setStatus(`${error?.message || "Your message could not be sent."} You can also email me at ${person.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="honeypot" aria-hidden="true"><label>Leave empty<input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="contact-fields">
        <label>Your name<input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
        <label>Your email<input type="email" name="email" required maxLength={160} autoComplete="email" placeholder="you@company.com" /></label>
      </div>
      <fieldset className="topics">
        <legend>What is this about?</legend>
        {inquiries.map((item) => (
          <label key={item}><input type="radio" name="inquiry" value={item} required /><span>{item}</span></label>
        ))}
      </fieldset>
      <label>Your message<textarea name="message" required minLength={10} maxLength={3000} rows={5} /></label>
      <button type="submit" className="button button-primary" disabled={sending}>{sending ? "Sending" : "Send message"}<Icon.Send aria-hidden="true" /></button>
      <div className={delivered ? "form-status is-sent" : "form-status"} role="status" aria-live="polite">
        {delivered && <Icon.Check aria-hidden="true" />}<span>{status}</span>
      </div>
    </form>
  );
}
