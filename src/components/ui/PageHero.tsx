import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";

type Props = { title: string; description?: string; crumbs: Crumb[] };

export function PageHero({ title, description, crumbs }: Props) {
  return (
    <section className="hero-surface">
      <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 pb-14 pt-8">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg text-ink-700">{description}</p>}
      </div>
    </section>
  );
}
