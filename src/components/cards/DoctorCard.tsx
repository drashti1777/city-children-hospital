import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarCheck, GraduationCap } from "lucide-react";
import type { Doctor } from "@/data/doctors";

/** Image and name link to the profile; the action bar keeps profile and booking links separate. */
export function DoctorCard({ doctor, showActions = false }: { doctor: Doctor; showActions?: boolean }) {
  const profile = `/doctors/${doctor.slug}`;
  const badge = doctor.speciality ?? doctor.designation ?? (doctor.staff ? "Administration" : "Medical Specialist");
  const canBook = showActions && !doctor.staff;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-card transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-brand-500 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
      />

      <div className="p-2.5 pb-0">
        <Link
          href={profile}
          tabIndex={-1}
          aria-hidden
          className="relative block aspect-[10/9] overflow-hidden rounded-xl bg-cream-100"
        >
          <Image
            src={doctor.image}
            alt=""
            fill
            sizes="(min-width:1280px) 22vw, (min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-900/50 to-transparent"
          />
          <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand-600 group-hover:text-white motion-reduce:transition-none">
            {badge}
          </span>
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-5 pt-4">
        <h3 className="font-display text-xl font-bold leading-snug text-ink-900">
          <Link href={profile} className="transition-colors duration-200 group-hover:text-brand-700">
            {doctor.name}
          </Link>
        </h3>

        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-700">
          <GraduationCap
            aria-hidden
            className="h-4 w-4 shrink-0 text-brand-600 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
          />
          <span>{doctor.qualifications}</span>
        </p>

        {showActions && doctor.experience && (
          <p className="mt-1.5 text-xs font-medium text-ink-500">Experience: {doctor.experience}</p>
        )}

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-cream-200/80 pt-3.5">
            <Link
              href={profile}
              className={`group/link inline-flex items-center gap-1 text-sm font-semibold text-ink-700 transition-colors hover:text-brand-700 ${
                canBook ? "" : "w-full justify-between"
              }`}
            >
              <span>View Profile</span>
              <ArrowUpRight
                aria-hidden
                className="h-4 w-4 text-brand-600 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>

            {canBook && (
              <Link
                href={`/appointment?doctor=${doctor.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-soft active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <CalendarCheck aria-hidden className="h-3.5 w-3.5" />
                Book Visit
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
