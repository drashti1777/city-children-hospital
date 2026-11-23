import Link from "next/link";
import Image from "next/image";
import type { Doctor } from "@/data/doctors";

/** Image and name link to the profile; the two buttons are separate links (no nested interactive elements). */
export function DoctorCard({ doctor, showActions = false }: { doctor: Doctor; showActions?: boolean }) {
  const profile = `/doctors/${doctor.slug}`;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <Link
        href={profile}
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-square overflow-hidden bg-gradient-to-br from-brand-100 to-leaf-100"
      >
        <Image
          src={doctor.image}
          alt=""
          fill
          sizes="(min-width:1280px) 22vw, (min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
          className="object-cover object-top transition duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">
          <Link href={profile} className="hover:text-brand-700">{doctor.name}</Link>
        </h3>
        <p className="mt-1 text-sm text-ink-700">Qualification: ({doctor.qualifications})</p>
        {showActions && (
          <>
            <p className="mt-3">
              {doctor.speciality ? (
                <span className="inline-block rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-600">
                  {doctor.speciality}
                </span>
              ) : (
                <span className="inline-block rounded-full bg-sun-100 px-3 py-1 text-xs font-semibold text-ink-700">
                  Speciality: to be provided
                </span>
              )}
            </p>
            <p className="mt-2 text-sm text-ink-500">
              Experience: {doctor.experience ?? "to be provided"}
            </p>
          </>
        )}
        {!showActions && doctor.designation && <p className="mt-1 text-sm text-brand-700">{doctor.designation}</p>}
        <div className={`mt-auto pt-5 ${showActions ? "grid grid-cols-[auto_1fr] gap-2" : "flex flex-wrap gap-2"}`}>
          <Link
            href={profile}
            className={`rounded-full border border-brand-300 py-2 font-semibold text-brand-700 transition hover:bg-brand-50 ${showActions ? "whitespace-nowrap px-3 text-center text-[13px]" : "px-4 text-sm"}`}
          >
            View Profile
          </Link>
          {showActions && (
            <Link
              href={`/appointment?doctor=${doctor.slug}`}
              className="whitespace-nowrap rounded-full bg-brand-600 px-3 py-2 text-center text-[13px] font-semibold text-white transition hover:bg-brand-700"
            >
              Book Appointment
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
