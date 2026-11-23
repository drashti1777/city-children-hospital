import { BriefcaseMedical, MapPin, Phone } from "lucide-react";

export type Job = { title: string; location: string; summary: string };

/** One opening. Hover lifts the card, sweeps a soft highlight across it and nudges the call icon. */
export function JobCard({ job, phone }: { job: Job; phone: { display: string; tel: string } }) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-card ring-1 ring-cream-200 transition duration-500 hover:-translate-y-1 hover:shadow-soft hover:ring-brand-200 md:p-8">
      {/* Light sweep on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-brand-100/70 to-transparent opacity-0 transition-all duration-1000 ease-out group-hover:left-full group-hover:opacity-100 motion-reduce:hidden"
      />
      {/* Orange accent bar grows on hover */}
      <span aria-hidden className="absolute inset-y-6 left-0 w-1 origin-top scale-y-50 rounded-r-full bg-brand-500 transition-transform duration-500 group-hover:scale-y-100" />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition duration-500 group-hover:rotate-6 group-hover:bg-brand-600 group-hover:text-white">
            <BriefcaseMedical aria-hidden className="h-7 w-7" />
          </span>
          <div>
            <h3 className="text-2xl font-extrabold">{job.title}</h3>
            <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-brand-700">
              <MapPin aria-hidden className="h-4 w-4" /> {job.location}
            </p>
            <p className="mt-3 text-ink-700">{job.summary}</p>
            <p className="mt-3 text-sm text-ink-700">
              *Contact: <a href={`tel:${phone.tel}`} className="font-semibold text-ink-900 hover:text-brand-700">{phone.display}</a>
            </p>
          </div>
        </div>

        <a
          href={`tel:${phone.tel}`}
          className="group/btn inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:bg-brand-700 md:self-center"
        >
          <Phone aria-hidden className="h-5 w-5 transition-transform group-hover/btn:-rotate-12 group-hover/btn:scale-110" />
          Call Now
        </a>
      </div>
    </article>
  );
}
