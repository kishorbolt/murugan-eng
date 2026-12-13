"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/company";

export interface EnquiryFormPayload {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  projectDetails: string;
}

type FieldErrors = Partial<Record<keyof EnquiryFormPayload, string>>;

const serviceOptions = [
  "Heavy Steel Fabrication",
  "Steel Erection",
  "Engineering Services",
  "Construction",
  "Industrial Contracts",
  "General Enquiry",
];

function buildFormattedEnquiryMessage(data: EnquiryFormPayload): string {
  const lines = [
    `Hello ${siteConfig.companyName} (${siteConfig.brandName}),`,
    "",
    "New Project Enquiry:",
    `Full Name: ${data.fullName.trim()}`,
    `Email: ${data.email.trim()}`,
    `Phone: ${data.phone.trim()}`,
    data.companyName.trim()
      ? `Company: ${data.companyName.trim()}`
      : "Company: Not specified",
    `Service Required: ${data.serviceRequired}`,
    `Project Details: ${data.projectDetails.trim()}`,
  ];
  return lines.join("\n");
}

/**
 * Modular submission adapter:
 * Ready for future backend API integration (e.g., NEXT_PUBLIC_CONTACT_ENDPOINT).
 * When no backend endpoint is configured, routes cleanly through the verified
 * WhatsApp enquiry fallback without faking a server response.
 */
async function submitEnquiry(
  payload: EnquiryFormPayload
): Promise<{ mode: "api" | "whatsapp_fallback"; whatsappUrl: string }> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
  const formattedMessage = buildFormattedEnquiryMessage(payload);
  const whatsappUrl = getWhatsAppUrl(formattedMessage);

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(
        "Unable to submit enquiry to the server right now. Please use WhatsApp or email directly."
      );
    }

    return { mode: "api", whatsappUrl };
  }

  return { mode: "whatsapp_fallback", whatsappUrl };
}

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service") ?? "";

  const matchedService =
    serviceOptions.find(
      (opt) => opt.toLowerCase() === initialServiceParam.toLowerCase()
    ) || "Heavy Steel Fabrication";

  const [serviceOverride, setServiceOverride] = useState<string | null>(null);
  const effectiveService = serviceOverride ?? matchedService;

  const [formFields, setFormFields] = useState({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    projectDetails: "",
  });

  const formData: EnquiryFormPayload = {
    ...formFields,
    serviceRequired: effectiveService,
  };

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    mode: "api" | "whatsapp_fallback";
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const validate = (data: EnquiryFormPayload): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const cleanedDigits = data.phone.replace(/[^\d+]/g, "");
    if (!data.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (cleanedDigits.length < 10) {
      nextErrors.phone = "Please enter a valid phone number (at least 10 digits).";
    }

    if (!data.serviceRequired.trim()) {
      nextErrors.serviceRequired = "Please select a required service.";
    }

    if (!data.projectDetails.trim() || data.projectDetails.trim().length < 15) {
      nextErrors.projectDetails =
        "Please provide brief project details (at least 15 characters).";
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof EnquiryFormPayload,
    value: string
  ) => {
    if (field === "serviceRequired") {
      setServiceOverride(value);
    } else {
      setFormFields((prev) => ({ ...prev, [field]: value }));
    }
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiry(formData);
      const subject = `Project Enquiry: ${formData.serviceRequired} - ${formData.fullName.trim()}`;
      const body = buildFormattedEnquiryMessage(formData);
      const mailtoUrl = `mailto:${siteConfig.emails[0]}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      setSubmittedResult({
        mode: result.mode,
        whatsappUrl: result.whatsappUrl,
        mailtoUrl,
      });

      if (result.mode === "whatsapp_fallback") {
        window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while preparing your enquiry."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="enquiry-form"
      className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6">
        <h2 className="font-heading text-2xl font-bold text-[#0B1F4B]">
          Send a Project Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Fill in your project requirements below. Submitting prepares a
          prefilled WhatsApp enquiry to our team ({siteConfig.whatsapp.display})
          and provides a direct email option.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      )}

      {submittedResult && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div className="space-y-3">
              <div>
                <p className="font-heading text-base font-bold text-emerald-950">
                  {submittedResult.mode === "api"
                    ? "Enquiry Submitted Successfully"
                    : "Enquiry Ready — Continue via WhatsApp or Email"}
                </p>
                <p className="mt-1 text-emerald-900">
                  {submittedResult.mode === "api"
                    ? "Thank you for contacting Sri Murugan Engineering Company. Our team will respond shortly."
                    : "Your enquiry details have been validated and formatted into a WhatsApp message. If WhatsApp did not open automatically, click below to send it directly."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={submittedResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1E8E3E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#177833]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Open WhatsApp Enquiry</span>
                </a>
                <a
                  href={submittedResult.mailtoUrl}
                  className="inline-flex items-center gap-2 rounded-md border border-[#0B1F4B] bg-white px-4 py-2 text-xs font-semibold text-[#0B1F4B] hover:bg-[#F4F6F9]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email App</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              placeholder="Your full name"
              className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#182333] focus:outline-none focus:ring-2 ${
                errors.fullName
                  ? "border-red-500 focus:ring-red-200"
                  : "border-slate-300 focus:border-[#123D82] focus:ring-[#123D82]/20"
              }`}
            />
            {errors.fullName && (
              <p id="fullName-error" className="mt-1 text-xs text-red-600">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="name@company.com"
              className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#182333] focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-500 focus:ring-red-200"
                  : "border-slate-300 focus:border-[#123D82] focus:ring-[#123D82]/20"
              }`}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-xs text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              placeholder="+91 98XXX XXXXX"
              className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#182333] focus:outline-none focus:ring-2 ${
                errors.phone
                  ? "border-red-500 focus:ring-red-200"
                  : "border-slate-300 focus:border-[#123D82] focus:ring-[#123D82]/20"
              }`}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-1 text-xs text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Company Name */}
          <div>
            <label
              htmlFor="companyName"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Company Name
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              value={formData.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
              placeholder="Organization / Plant name (optional)"
              className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#182333] focus:border-[#123D82] focus:outline-none focus:ring-2 focus:ring-[#123D82]/20"
            />
          </div>
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-sm font-semibold text-[#0B1F4B]"
          >
            Service Required <span className="text-red-600">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={formData.serviceRequired}
            onChange={(e) => handleChange("serviceRequired", e.target.value)}
            aria-invalid={Boolean(errors.serviceRequired)}
            aria-describedby={
              errors.serviceRequired ? "serviceRequired-error" : undefined
            }
            className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#182333] focus:outline-none focus:ring-2 ${
              errors.serviceRequired
                ? "border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:border-[#123D82] focus:ring-[#123D82]/20"
            }`}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p id="serviceRequired-error" className="mt-1 text-xs text-red-600">
              {errors.serviceRequired}
            </p>
          )}
        </div>

        {/* Project Details */}
        <div>
          <label
            htmlFor="projectDetails"
            className="block text-sm font-semibold text-[#0B1F4B]"
          >
            Project Details <span className="text-red-600">*</span>
          </label>
          <textarea
            id="projectDetails"
            name="projectDetails"
            required
            rows={5}
            value={formData.projectDetails}
            onChange={(e) => handleChange("projectDetails", e.target.value)}
            aria-invalid={Boolean(errors.projectDetails)}
            aria-describedby={
              errors.projectDetails ? "projectDetails-error" : undefined
            }
            placeholder="Describe your site location, structural steel or civil scope, estimated timeline, or drawing availability..."
            className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#182333] focus:outline-none focus:ring-2 ${
              errors.projectDetails
                ? "border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:border-[#123D82] focus:ring-[#123D82]/20"
            }`}
          />
          {errors.projectDetails && (
            <p id="projectDetails-error" className="mt-1 text-xs text-red-600">
              {errors.projectDetails}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F28C00] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#D97B00] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F4B] sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>
            {submitting ? "Preparing Enquiry..." : "Submit Project Enquiry"}
          </span>
        </button>
      </form>
    </div>
  );
}
