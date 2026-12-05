"use client";

import { useState, type FormEvent } from "react";
import { clientApiFetch } from "@/lib/api";

interface ContactFormProps {
  defaultInquiryType?: "PMC" | "Interior";
  sourcePage?: string;
}

export default function ContactForm({
  defaultInquiryType = "Interior",
  sourcePage = "contact",
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<"PMC" | "Interior">(defaultInquiryType);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!name.trim() || !contact.trim()) {
      setErrorMsg("Please fill in your Name and Contact number.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await clientApiFetch<{ message: string }>("/api/public/inquiries", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          email: email.trim(),
          inquiryType,
          message: message.trim(),
          sourcePage,
        }),
      });
      setSuccessMsg(data.message || "Your message has been sent successfully.");
      setName("");
      setContact("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Sorry there was an error sending your form.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} name="contactForm" id="contact_form">
      <div className="row g-3">
        <div className="col-md-6">
          <div className="field-set mb-2">
            <label htmlFor={`name-${sourcePage}`} className="fs-13 text-uppercase mb-1 d-block">
              Name *
            </label>
            <input
              type="text"
              name="name"
              id={`name-${sourcePage}`}
              className="intrio-form-control"
              placeholder="Your Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="field-set mb-2">
            <label htmlFor={`contact-${sourcePage}`} className="fs-13 text-uppercase mb-1 d-block">
              Contact *
            </label>
            <input
              type="tel"
              name="phone"
              id={`contact-${sourcePage}`}
              className="intrio-form-control"
              placeholder="Your Phone / Contact No. *"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="field-set mb-2">
            <label htmlFor={`email-${sourcePage}`} className="fs-13 text-uppercase mb-1 d-block">
              Email ID
            </label>
            <input
              type="email"
              name="email"
              id={`email-${sourcePage}`}
              className="intrio-form-control"
              placeholder="Your Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="field-set mb-2">
            <label htmlFor={`inquiry-${sourcePage}`} className="fs-13 text-uppercase mb-1 d-block">
              Inquiry *
            </label>
            <select
              id={`inquiry-${sourcePage}`}
              name="inquiryType"
              className="intrio-form-control"
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value as "PMC" | "Interior")}
              required
            >
              <option value="Interior">Interior</option>
              <option value="PMC">PMC</option>
            </select>
          </div>
        </div>

        <div className="col-lg-12">
          <div className="field-set mb-3">
            <label htmlFor={`message-${sourcePage}`} className="fs-13 text-uppercase mb-1 d-block">
              Message
            </label>
            <textarea
              name="message"
              id={`message-${sourcePage}`}
              rows={4}
              className="intrio-form-control"
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 mb-3 bg-danger text-white fs-14">{errorMsg}</div>
      )}

      {successMsg && (
        <div className="p-3 mb-3 bg-success text-white fs-14">{successMsg}</div>
      )}

      <div id="submit">
        <button
          type="submit"
          id="send_message"
          disabled={submitting}
          className="btn-main w-100 border-0"
        >
          {submitting ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
