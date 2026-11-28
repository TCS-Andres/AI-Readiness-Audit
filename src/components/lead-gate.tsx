"use client";

import { useState } from "react";
import clsx from "clsx";
import { leadGate } from "@/lib/content";
import type { LeadFields } from "@/lib/types";

interface LeadGateProps {
  submitting: boolean;
  onSubmit: (lead: LeadFields) => void;
}

type FieldKey = "firstName" | "lastName" | "email" | "phone" | "businessName";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

/** Strip to digits and drop a leading US country code. */
export function normalizePhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  return digits;
}

function validate(values: Record<FieldKey, string>): Partial<Record<FieldKey, string>> {
  const errors: Partial<Record<FieldKey, string>> = {};
  if (!values.firstName.trim()) errors.firstName = "Please enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Please enter your last name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "That email does not look quite right. Mind double checking it?";
  }
  if (normalizePhone(values.phone).length !== 10) {
    errors.phone = "Please enter a 10 digit US phone number.";
  }
  if (!values.businessName.trim()) errors.businessName = "Please enter your business name.";
  return errors;
}

export function LeadGate({ submitting, onSubmit }: LeadGateProps) {
  const [values, setValues] = useState<Record<FieldKey, string>>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    businessName: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});

  function setField(key: FieldKey, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phone: normalizePhone(values.phone),
      businessName: values.businessName.trim(),
    });
  }

  const inputClass = (key: FieldKey) =>
    clsx(
      "mt-1.5 w-full rounded-xl border bg-white px-4 py-3.5 text-base text-navy placeholder-navy-300 outline-none transition focus:ring-4 focus:ring-orange/15",
      errors[key] ? "border-[#D9534F]" : "border-line focus:border-orange"
    );

  const errorText = (key: FieldKey) =>
    errors[key] ? <p className="mt-1.5 text-sm font-medium text-[#B83B37]">{errors[key]}</p> : null;

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-14 pt-2 sm:max-w-lg">
      <h1 className="text-center font-display text-2xl font-bold leading-snug sm:text-3xl">
        {leadGate.headline}
      </h1>
      <p className="mt-2 text-center text-base text-navy-400">{leadGate.subhead}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-4 rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="font-display text-[13px] font-bold text-navy">
              First name
            </label>
            <input
              id="firstName"
              name="firstName"
              autoComplete="given-name"
              value={values.firstName}
              onChange={(e) => setField("firstName", e.target.value)}
              className={inputClass("firstName")}
              placeholder="Jane"
            />
            {errorText("firstName")}
          </div>
          <div>
            <label htmlFor="lastName" className="font-display text-[13px] font-bold text-navy">
              Last name
            </label>
            <input
              id="lastName"
              name="lastName"
              autoComplete="family-name"
              value={values.lastName}
              onChange={(e) => setField("lastName", e.target.value)}
              className={inputClass("lastName")}
              placeholder="Smith"
            />
            {errorText("lastName")}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="font-display text-[13px] font-bold text-navy">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            className={inputClass("email")}
            placeholder="jane@yourbusiness.com"
          />
          {errorText("email")}
        </div>

        <div>
          <label htmlFor="phone" className="font-display text-[13px] font-bold text-navy">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            className={inputClass("phone")}
            placeholder="(305) 555-0123"
          />
          <p className="mt-1.5 text-xs text-navy-400">{leadGate.phoneTrustLine}</p>
          {errorText("phone")}
        </div>

        <div>
          <label htmlFor="businessName" className="font-display text-[13px] font-bold text-navy">
            Business name
          </label>
          <input
            id="businessName"
            name="businessName"
            autoComplete="organization"
            value={values.businessName}
            onChange={(e) => setField("businessName", e.target.value)}
            className={inputClass("businessName")}
            placeholder="Your Business LLC"
          />
          {errorText("businessName")}
        </div>

        <p className="mt-1 text-center text-xs text-navy-400">{leadGate.consentLine}</p>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-orange px-8 py-4 font-display text-lg font-bold text-navy shadow-glow transition hover:bg-orange-600 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
        >
          {submitting ? leadGate.submitting : leadGate.cta}
        </button>
      </form>
    </div>
  );
}
