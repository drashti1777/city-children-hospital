"use client";

import { useEffect } from "react";
import { SelectWrap } from "./SelectWrap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { appointmentSchema, formatPhoneInput, type AppointmentInput } from "@/lib/validators";
import { useSearchParams } from "next/navigation";
import { bookableDoctors, doctors, getDoctor } from "@/data/doctors";
import { specialities } from "@/data/specialities";
import { site } from "@/data/site";
import { Field, inputClass } from "./Field";
import { useSubmit } from "./useSubmit";

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
      <legend className="float-left w-full text-lg font-extrabold">{title}</legend>
      <div className="clear-both grid gap-4 pt-2 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function AppointmentForm() {
  const params = useSearchParams();
  const selected = getDoctor(params.get("doctor") ?? "");
  const requestedSlug = specialities.find((s) => s.name === params.get("speciality"))?.slug;
  const bySpeciality = requestedSlug
    ? doctors.find((d) => !d.staff && d.specialitySlugs?.includes(requestedSlug))
    : undefined;
  const chosen = selected && !selected.staff ? selected : bySpeciality;
  const defaultDoctor = chosen ? `${chosen.name} (${chosen.qualifications})` : "";
  // Speciality comes from the page the user clicked from; for a doctor, fall back to their verified speciality.
  const requested = params.get("speciality") ?? "";
  const fromDoctor = specialities.find((s) => s.slug === selected?.specialitySlugs?.[0])?.name;
  const validNames = [...specialities.map((s) => s.name), "NICU / PICU", "Vaccination", "Counseling", "General Pediatrics"];
  const defaultSpeciality = validNames.includes(requested) ? requested : fromDoctor ?? "";
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { doctor: defaultDoctor, speciality: defaultSpeciality },
  });
  // The page can stay mounted between visits, so re-apply the preselection whenever the link changes.
  useEffect(() => {
    setValue("doctor", defaultDoctor);
    setValue("speciality", defaultSpeciality);
  }, [defaultDoctor, defaultSpeciality, setValue]);
  const { status, message, submit } = useSubmit("/api/appointment");
  const err = (k: keyof AppointmentInput) => (errors[k] ? `${k}-error` : undefined);

  if (status === "done") {
    return (
      <div role="status" className="rounded-3xl bg-leaf-50 p-8">
        <h2 className="text-2xl font-extrabold">Request received</h2>
        <p className="mt-3 text-lg">
          Your appointment request has been sent to the hospital. <strong>It is not confirmed yet.</strong> The hospital will contact you to confirm the date, time and doctor.
        </p>
        <p className="mt-3">
          For urgent needs, call <a className="font-bold underline" href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(async (d) => { if (await submit(d)) reset(); })} className="space-y-6">
      <Group title="1. Parent details">
        <Field id="parentName" label="Parent / guardian name" required error={errors.parentName?.message}>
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
        <div className="sm:col-span-2">
          <Field id="email" label="Email (optional)" error={errors.email?.message}>
            <input id="email" type="email" autoComplete="email" className={inputClass} aria-invalid={!!errors.email} aria-describedby={err("email")} {...register("email")} />
          </Field>
        </div>
      </Group>

      <Group title="2. Child details">
        <Field id="childName" label="Child's name" required error={errors.childName?.message}>
          <input id="childName" className={inputClass} aria-invalid={!!errors.childName} aria-describedby={err("childName")} {...register("childName")} />
        </Field>
        <Field id="childAge" label="Child's age" required error={errors.childAge?.message} hint="For example: 10 days, 3 months, 4 years">
          <input id="childAge" className={inputClass} aria-invalid={!!errors.childAge} aria-describedby={err("childAge") ?? "childAge-hint"} {...register("childAge")} />
        </Field>
        <Field id="gender" label="Gender" required error={errors.gender?.message}>
          <SelectWrap><select id="gender" className={`${inputClass} appearance-none bg-none pr-11`} aria-invalid={!!errors.gender} aria-describedby={err("gender")} {...register("gender")}>
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select></SelectWrap>
        </Field>
        <Field id="weight" label="Weight" required error={errors.weight?.message} hint="For example: 3.2 kg, 12 kg">
          <input id="weight" inputMode="decimal" className={inputClass} aria-invalid={!!errors.weight} aria-describedby={err("weight") ?? "weight-hint"} {...register("weight")} />
        </Field>
      </Group>

      <Group title="3. Appointment preferences">
        <Field id="speciality" label="Speciality" required error={errors.speciality?.message}>
          <SelectWrap><select id="speciality" className={`${inputClass} appearance-none bg-none pr-11`} aria-invalid={!!errors.speciality} aria-describedby={err("speciality")} {...register("speciality")}>
            <option value="">Select a speciality</option>
            {specialities.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
            <option value="NICU / PICU">NICU / PICU</option>
            <option value="Vaccination">Vaccination</option>
            <option value="Counseling">Counseling</option>
            <option value="General Pediatrics">General Pediatrics</option>
          </select></SelectWrap>
        </Field>
        <Field id="doctor" label="Doctor (optional)" hint="A preference only. The hospital confirms the doctor.">
          <SelectWrap><select id="doctor" className={`${inputClass} appearance-none bg-none pr-11`} aria-describedby="doctor-hint" {...register("doctor")}>
            <option value="">No preference</option>
            {bookableDoctors.map((d) => <option key={d} value={d}>{d}</option>)}
          </select></SelectWrap>
        </Field>
        <Field id="date" label="Preferred date" required error={errors.date?.message}>
          <input id="date" type="date" className={inputClass} aria-invalid={!!errors.date} aria-describedby={err("date")} {...register("date")} />
        </Field>
        <Field id="time" label="Preferred time (optional)">
          <input id="time" type="time" className={inputClass} {...register("time")} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Additional message (optional)" error={errors.message?.message} hint="Please do not include detailed medical history.">
            <textarea id="message" rows={4} className={inputClass} aria-invalid={!!errors.message} aria-describedby={err("message") ?? "message-hint"} {...register("message")} />
          </Field>
        </div>
      </Group>

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      {status === "error" && <p role="alert" className="rounded-2xl bg-red-50 p-4 font-semibold text-red-800">{message}</p>}
      <div>
        <button
          disabled={status === "sending"}
          className="w-full rounded-full bg-brand-700 px-8 py-4 text-base font-semibold text-white hover:bg-brand-800 disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Sending request..." : "Request Appointment"}
        </button>
        <p className="mt-3 text-sm text-ink-700">
          This sends a request only. Your appointment is <strong>not confirmed</strong> until the hospital contacts you.
        </p>
      </div>
    </form>
  );
}
