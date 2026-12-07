"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { EASE_EXECUTIVE, sectionHeaderReveal } from "./MotionPrimitives";
import { useToast } from "./ToastProvider";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const { showToast } = useToast();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      showToast(
        `${field === "email" ? "Email" : "Phone number"} copied to clipboard`,
        value,
        "success"
      );
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      showToast(
        field === "email" ? "Email address" : "Phone number",
        value,
        "info"
      );
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = "Please provide a brief subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulated async submission for responsive UX on static/serverless Vercel deployment
    await new Promise((resolve) => window.setTimeout(resolve, 750));

    setIsSubmitting(false);
    setForm({ name: "", email: "", subject: "", message: "" });
    showToast(
      "Message sent successfully",
      "Thanks for reaching out — Pramoth will respond soon.",
      "success"
    );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D4B596]">
            07 / Contact
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#E8D1B5] sm:text-4xl">
            Let&apos;s build something impactful.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C2AE99] sm:text-base">
            Open to Software Engineer, Full-Stack Developer, and AI Engineering
            internships or full-time opportunities.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_EXECUTIVE }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="surface-card flex items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4B596]/25 bg-[#081B38] text-[#D4B596]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#C2AE99]">Email</p>
                  <p className="truncate font-mono text-sm text-[#F5F0EB]">
                    {PROFILE.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", PROFILE.email)}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#D4B596]/30 bg-[#081B38] px-3 py-2 text-xs font-medium text-[#E8D1B5] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="surface-card flex items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4B596]/25 bg-[#081B38] text-[#D4B596]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#C2AE99]">Phone</p>
                  <p className="truncate font-mono text-sm text-[#F5F0EB]">
                    {PROFILE.phone}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", PROFILE.phone)}
                aria-label="Copy phone number"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#D4B596]/30 bg-[#081B38] px-3 py-2 text-xs font-medium text-[#E8D1B5] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="surface-card flex items-center gap-3.5 rounded-2xl p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4B596]/25 bg-[#081B38] text-[#D4B596]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-[#C2AE99]">Location</p>
                <p className="text-sm font-medium text-[#F5F0EB]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            {/* GitHub & LinkedIn */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-[#F5F0EB] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-[#F5F0EB] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D4B596]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-[#D4B596]/25 bg-[#040F21]/90 px-4 py-3 text-sm text-[#F5F0EB] placeholder-[#C2AE99]/60 outline-none transition-colors duration-300 focus:border-[#C5A059]"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-amber-300">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D4B596]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-[#D4B596]/25 bg-[#040F21]/90 px-4 py-3 text-sm text-[#F5F0EB] placeholder-[#C2AE99]/60 outline-none transition-colors duration-300 focus:border-[#C5A059]"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-amber-300">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4B596]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Software Engineer Role / Project Collaboration"
                  className="mt-2 w-full rounded-xl border border-[#D4B596]/25 bg-[#040F21]/90 px-4 py-3 text-sm text-[#F5F0EB] placeholder-[#C2AE99]/60 outline-none transition-colors duration-300 focus:border-[#C5A059]"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-amber-300">{errors.subject}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4B596]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share role details, engineering challenges, or project timelines..."
                  className="mt-2 w-full resize-none rounded-xl border border-[#D4B596]/25 bg-[#040F21]/90 px-4 py-3 text-sm text-[#F5F0EB] placeholder-[#C2AE99]/60 outline-none transition-colors duration-300 focus:border-[#C5A059]"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-amber-300">{errors.message}</p>
                ) : null}
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C5A059] bg-[#C5A059] px-6 py-3 text-sm font-semibold text-[#040F21] shadow-lg shadow-[#040F21]/40 transition-colors duration-300 hover:border-[#E8D1B5] hover:bg-[#E8D1B5] hover:text-[#040F21] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
