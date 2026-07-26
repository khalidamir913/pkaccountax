"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, serviceInterestOptions, type ContactFormValues } from "@/lib/contact-schema";
import Button from "./Button";
import { IconCheck } from "./icons";

const inputClasses =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink transition-colors placeholder:text-ink/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2";

export default function ContactForm() {
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      serviceInterest: "not-sure",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Request failed");

      setSubmitState("success");
      reset();
    } catch {
      setSubmitState("error");
    }
  };

  if (submitState === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-gray p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green text-ink">
          <IconCheck className="h-6 w-6" />
        </span>
        <h3 className="text-xl font-bold text-ink">Message sent.</h3>
        <p className="max-w-sm text-[15px] leading-relaxed text-ink/65">
          Thanks for reaching out. We&apos;ll respond within one business day.
        </p>
        <Button variant="outline" onClick={() => setSubmitState("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-bold text-ink">
            Full name
          </label>
          <input id="name" className={inputClasses} placeholder="Jane Rivera" {...register("name")} />
          {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="company" className="text-sm font-bold text-ink">
            Company
          </label>
          <input id="company" className={inputClasses} placeholder="Acme Co." {...register("company")} />
          {errors.company && <p className="text-sm text-red-600">{errors.company.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-bold text-ink">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={inputClasses}
            placeholder="jane@acme.com"
            {...register("email")}
          />
          {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-bold text-ink">
            Phone <span className="font-medium text-ink/40">(optional)</span>
          </label>
          <input id="phone" type="tel" className={inputClasses} placeholder="(555) 123-4567" {...register("phone")} />
          {errors.phone && <p className="text-sm text-red-600">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="serviceInterest" className="text-sm font-bold text-ink">
          Service interest
        </label>
        <select id="serviceInterest" className={inputClasses} {...register("serviceInterest")}>
          {serviceInterestOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.serviceInterest && <p className="text-sm text-red-600">{errors.serviceInterest.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-bold text-ink">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className={inputClasses}
          placeholder="Tell us where your books stand today and what you need help with."
          {...register("message")}
        />
        {errors.message && <p className="text-sm text-red-600">{errors.message.message}</p>}
      </div>

      {submitState === "error" && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong sending your message. Please try again, or email{" "}
          <a href="mailto:info@pkaccountax.com" className="font-bold underline">
            info@pkaccountax.com
          </a>{" "}
          directly.
        </p>
      )}

      <Button type="submit" variant="primary" className="mt-2 w-full sm:w-fit">
        {submitState === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
