"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { AlertCircle, Briefcase, CheckCircle2, Mail, MessageSquareText, Phone, Send, User, Wallet } from "lucide-react";

type ContactFormProps = {
  // দেশের কোড সহ, + বা স্পেস ছাড়া (যেমন 8801750018068)
  whatsappNumber: string;
  services: string[];
  budgets: string[];
};

type Values = {
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  details: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const emptyValues: Values = {
  name: "",
  phone: "",
  email: "",
  service: "",
  budget: "",
  details: "",
};

// কন্ট্রোল ক্যারেক্টার সরায়; একলাইনের ফিল্ডে নতুন লাইনও সরায়
function clean(text: string, multiline = false) {
  const noControl = text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  const result = multiline ? noControl : noControl.replace(/[\r\n]+/g, " ");
  return result.trim();
}

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (values.name.length < 2 || values.name.length > 80) {
    errors.name = "Please enter your name (2–80 characters).";
  }
  if (!/^\+?[0-9][0-9\s-]{6,18}$/.test(values.phone)) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  if (values.email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.service) {
    errors.service = "Please choose a service.";
  }
  if (!values.budget) {
    errors.budget = "Please choose a budget range.";
  }
  if (values.details.length < 15) {
    errors.details = "Please share a little more detail (at least 15 characters).";
  } else if (values.details.length > 1200) {
    errors.details = "Please keep the details under 1,200 characters.";
  }

  return errors;
}

export default function ContactForm({ whatsappNumber, services, budgets }: ContactFormProps) {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [waLink, setWaLink] = useState("");

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // টাইপ শুরু করলে ওই ফিল্ডের এরর সরে যাবে
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleaned: Values = {
      name: clean(values.name),
      phone: clean(values.phone),
      email: clean(values.email),
      service: clean(values.service),
      budget: clean(values.budget),
      details: clean(values.details, true),
    };

    const found = validate(cleaned);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setWaLink("");
      return;
    }

    const message = [
      "Hi Asadullah, I'd like to discuss a project.",
      "",
      `Name: ${cleaned.name}`,
      `Phone: ${cleaned.phone}`,
      `Email: ${cleaned.email}`,
      `Service: ${cleaned.service}`,
      `Budget: ${cleaned.budget}`,
      "",
      "Project details:",
      cleaned.details,
    ].join("\n");

    const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    setWaLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  function renderError(field: keyof Values) {
    const message = errors[field];
    if (!message) return null;
    return (
      <span className="field-error" id={`${field}-error`} role="alert">
        <AlertCircle size={13} aria-hidden="true" />
        {message}
      </span>
    );
  }

  function describedBy(field: keyof Values) {
    return errors[field] ? `${field}-error` : undefined;
  }

  return (
    <form className="brief-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name *</label>
          <div className="input-wrap tone-violet">
            <span className="input-icon" aria-hidden="true"><User size={17} /></span>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Nusrat Jahan"
              maxLength={80}
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy("name")}
            />
          </div>
          {renderError("name")}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone / WhatsApp *</label>
          <div className="input-wrap tone-green">
            <span className="input-icon" aria-hidden="true"><Phone size={17} /></span>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+8801XXXXXXXXX"
              maxLength={20}
              value={values.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describedBy("phone")}
            />
          </div>
          {renderError("phone")}
        </div>

        <div className="field field-wide">
          <label htmlFor="email">Email address *</label>
          <div className="input-wrap tone-blue">
            <span className="input-icon" aria-hidden="true"><Mail size={17} /></span>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              maxLength={120}
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy("email")}
            />
          </div>
          {renderError("email")}
        </div>

        <div className="field">
          <label htmlFor="service">Service needed *</label>
          <div className="input-wrap tone-orange">
            <span className="input-icon" aria-hidden="true"><Briefcase size={17} /></span>
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={handleChange}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={describedBy("service")}
            >
              <option value="">Select a service</option>
              {services.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          {renderError("service")}
        </div>

        <div className="field">
          <label htmlFor="budget">Budget range (BDT) *</label>
          <div className="input-wrap tone-teal">
            <span className="input-icon" aria-hidden="true"><Wallet size={17} /></span>
            <select
              id="budget"
              name="budget"
              value={values.budget}
              onChange={handleChange}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={describedBy("budget")}
            >
              <option value="">Select a range</option>
              {budgets.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          {renderError("budget")}
        </div>

        <div className="field field-wide">
          <label htmlFor="details">Project details *</label>
          <div className="input-wrap tone-pink is-area">
            <span className="input-icon" aria-hidden="true"><MessageSquareText size={17} /></span>
            <textarea
              id="details"
              name="details"
              rows={5}
              placeholder="What are you building, who is it for, and what does success look like? Include your ideal timeline if you have one."
              maxLength={1200}
              value={values.details}
              onChange={handleChange}
              aria-invalid={Boolean(errors.details)}
              aria-describedby={describedBy("details")}
            />
          </div>
          {renderError("details")}
        </div>
      </div>

      <div className="form-footer">
        <p>Your brief opens in WhatsApp as a ready message. Nothing is stored on this website.</p>
        <button className="button primary" type="submit">
          <Send size={16} aria-hidden="true" /> Send project brief
        </button>
      </div>

      {waLink && (
        <p className="form-success" role="status">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>
            Your brief is ready. If WhatsApp did not open,{" "}
            <a href={waLink} target="_blank" rel="noreferrer">
              open it here
            </a>
            .
          </span>
        </p>
      )}
    </form>
  );
}
