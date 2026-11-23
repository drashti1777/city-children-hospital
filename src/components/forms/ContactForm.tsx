"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, formatPhoneInput, type ContactInput } from "@/lib/validators";
import { Field, inputClass } from "./Field";
import { useSubmit } from "./useSubmit";

type Props = { defaultSubject?: string; submitLabel?: string };

export function ContactForm({ defaultSubject = "", submitLabel = "Send Message" }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject: defaultSubject },
  });
  const { status, message, submit } = useSubmit("/api/contact");

  if (status === "done") {
    return (
      <p role="status" className="rounded-3xl bg-leaf-50 p-8 text-lg font-semibold">
        Thank you. Your message has been sent to the hospital. We will contact you using the details you gave.
      </p>
    );
  }

  const err = (k: keyof ContactInput) => (errors[k] ? `${k}-error` : undefined);

  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (d) => {
        if (await submit(d)) reset({ subject: defaultSubject });
      })}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="parentName" label="Parent name" required error={errors.parentName?.message}>
          <input id="parentName" autoComplete="name" className={inputClass} aria-invalid={!!errors.parentName} aria-describedby={err("parentName")} {...register("parentName")} />
        </Field>
        <Field id="phone" label="Phone number" required error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            placeholder="+91 99047 11711"
            className={inputClass}
            aria-invalid={!!errors.phone}
            aria-describedby={err("phone")}
            {...register("phone", {
              onChange: (e) => {
                e.target.value = formatPhoneInput(e.target.value);
              },
            })}
          />
        </Field>
      </div>
      <Field id="email" label="Email" required error={errors.email?.message}>
        <input id="email" type="email" autoComplete="email" className={inputClass} aria-invalid={!!errors.email} aria-describedby={err("email")} {...register("email")} />
      </Field>
      <Field id="subject" label="Subject" required error={errors.subject?.message}>
        <input id="subject" className={inputClass} aria-invalid={!!errors.subject} aria-describedby={err("subject")} {...register("subject")} />
      </Field>
      <Field id="message" label="Message" required error={errors.message?.message} hint="Please do not include detailed medical history.">
        <textarea id="message" rows={5} className={inputClass} aria-invalid={!!errors.message} aria-describedby={err("message") ?? "message-hint"} {...register("message")} />
      </Field>
      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>
      {status === "error" && <p role="alert" className="rounded-2xl bg-red-50 p-4 font-semibold text-red-800">{message}</p>}
      <button
        disabled={status === "sending"}
        className="w-full rounded-full bg-brand-700 px-8 py-3.5 font-semibold text-white hover:bg-brand-800 disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : submitLabel}
      </button>
    </form>
  );
}
