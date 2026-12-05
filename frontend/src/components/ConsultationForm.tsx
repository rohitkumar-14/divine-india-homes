"use client";

import { useState, type FormEvent } from "react";
import { clientApiFetch } from "@/lib/api";

const ADDITIONAL_SERVICE_OPTIONS = [
  { id: "furniture", label: "Furniture Selection" },
  { id: "lighting", label: "Lighting Design" },
  { id: "custom", label: "Custom Cabinetry" },
  { id: "3d", label: "3D Visualization" },
  { id: "decor", label: "Decor Styling" },
  { id: "supervision", label: "Project Supervision" },
];

export default function ConsultationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState("");
  const [propertySize, setPropertySize] = useState("");
  const [designStyle, setDesignStyle] = useState("");
  const [timeline, setTimeline] = useState("");
  const [additionalServices, setAdditionalServices] = useState<string[]>([]);
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  function toggleService(label: string) {
    setAdditionalServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!name.trim() || (!email.trim() && !contact.trim())) {
      setErrorMsg("Please provide your Name and Email Address or Phone Number.");
      return;
    }

    setSubmitting(true);
    try {
      await clientApiFetch("/api/public/inquiries", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          contact: contact.trim(),
          inquiryType: "Consultation",
          sourcePage: "consultation",
          projectType,
          propertySize,
          designStyle,
          timeline,
          additionalServices,
          budgetRange,
          message: message.trim(),
        }),
      });
      setSuccessMsg(
        "Your request has been submitted successfully. Our design & PMC team will contact you shortly."
      );
      setName("");
      setEmail("");
      setContact("");
      setProjectType("");
      setPropertySize("");
      setDesignStyle("");
      setTimeline("");
      setAdditionalServices([]);
      setBudgetRange("");
      setMessage("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Sorry, there was an error sending your form."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      name="interior-estimator-form"
      id="interior-estimator-form"
      className="position-relative"
    >
      <div className="row g-4">
        {/* Name */}
        <div className="col-md-6">
          <div className="field-set">
            <label htmlFor="name">Your Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-control"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="col-md-6">
          <div className="field-set">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Contact Number */}
        <div className="col-md-6">
          <div className="field-set">
            <label htmlFor="contact">Phone / Contact No.</label>
            <input
              type="tel"
              id="contact"
              name="contact"
              className="form-control"
              placeholder="+91 98XXX XXXXX"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>
        </div>

        {/* Project Type */}
        <div className="col-md-6">
          <div className="field-set">
            <label htmlFor="project_type">Project Type</label>
            <div className="relative">
              <select
                id="project_type"
                name="project_type"
                className="form-control"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
              >
                <option value="">Select Project Type</option>
                <option>Living Room Design</option>
                <option>Bedroom Interior</option>
                <option>Kitchen Design</option>
                <option>Office Interior</option>
                <option>Apartment Renovation</option>
                <option>Full Home Interior (Softair)</option>
                <option>Project Management Consultancy (PMC)</option>
              </select>
              <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-simple-down" />
            </div>
          </div>
        </div>

        {/* Property Size */}
        <div className="col-md-6">
          <div className="field-set">
            <label htmlFor="property_size">Property Size</label>
            <div className="relative">
              <select
                id="property_size"
                name="property_size"
                className="form-control"
                value={propertySize}
                onChange={(e) => setPropertySize(e.target.value)}
              >
                <option value="">Select Property Size</option>
                <option>Small (Under 500 Sq. Ft.)</option>
                <option>Medium (500 - 1,500 Sq. Ft.)</option>
                <option>Large (1,500 - 3,500 Sq. Ft.)</option>
                <option>Luxury Residence / Commercial (3,500+ Sq. Ft.)</option>
              </select>
              <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-simple-down" />
            </div>
          </div>
        </div>

        {/* Design Style */}
        <div className="col-md-6">
          <div className="field-set">
            <label htmlFor="design_style">Design Style</label>
            <div className="relative">
              <select
                id="design_style"
                name="design_style"
                className="form-control"
                value={designStyle}
                onChange={(e) => setDesignStyle(e.target.value)}
              >
                <option value="">Select Style</option>
                <option>Modern Minimalist</option>
                <option>Contemporary</option>
                <option>Scandinavian</option>
                <option>Industrial</option>
                <option>Classic Luxury</option>
                <option>Japandi</option>
              </select>
              <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-simple-down" />
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="col-md-6">
          <div className="field-set">
            <label htmlFor="timeline">Project Timeline</label>
            <div className="relative">
              <select
                id="timeline"
                name="timeline"
                className="form-control"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
              >
                <option value="">Select Timeline</option>
                <option>Flexible</option>
                <option>1-3 Months</option>
                <option>3-6 Months</option>
                <option>Urgent Project</option>
              </select>
              <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-simple-down" />
            </div>
          </div>
        </div>

        {/* Budget */}
        <div className="col-md-6">
          <div className="field-set">
            <label htmlFor="budget_range">Estimated Budget Range</label>
            <div className="relative">
              <select
                id="budget_range"
                name="budget_range"
                className="form-control"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
              >
                <option value="">Select Budget Range</option>
                <option>₹5 Lakhs - ₹15 Lakhs</option>
                <option>₹15 Lakhs - ₹35 Lakhs</option>
                <option>₹35 Lakhs - ₹75 Lakhs</option>
                <option>₹75 Lakhs+</option>
              </select>
              <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-simple-down" />
            </div>
          </div>
        </div>

        {/* Additional Services */}
        <div className="col-md-12">
          <label className="mb-3">Additional Services</label>
          <div className="row gx-3">
            {ADDITIONAL_SERVICE_OPTIONS.map((opt) => (
              <div key={opt.id} className="col-md-4">
                <div className="d-checkbox">
                  <input
                    id={opt.id}
                    name="services[]"
                    type="checkbox"
                    value={opt.label}
                    checked={additionalServices.includes(opt.label)}
                    onChange={() => toggleService(opt.label)}
                  />
                  <label htmlFor={opt.id}>{opt.label}</label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="col-md-12">
          <div className="field-set">
            <label htmlFor="message">Project Details</label>
            <textarea
              id="message"
              name="message"
              className="form-control"
              placeholder="Tell us about your interior design or PMC project, goals, preferred style, and requirements..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>

        {/* Submit */}
        <div className="col-md-12">
          <input
            type="submit"
            id="send_message"
            value={submitting ? "Submitting..." : "Get Free Estimate"}
            disabled={submitting}
            className="btn-main"
          />
        </div>
      </div>

      {successMsg && (
        <div id="success_message" className="success d-block mt-4">
          {successMsg}
        </div>
      )}

      {errorMsg && (
        <div id="error_message" className="error d-block mt-4">
          {errorMsg}
        </div>
      )}
    </form>
  );
}
