import Link from 'next/link';

interface SubpageHeroProps {
  breadcrumbLabel: string;
  title: string;
  description: string;
}

export function SubpageHero({ breadcrumbLabel, title, description }: SubpageHeroProps) {
  return (
    <section className="h-hero nb-sub-hero nb-in">
      <span className="nb-dot nb-dot-1" aria-hidden="true" />
      <span className="nb-dot nb-dot-2" aria-hidden="true" />
      <span className="nb-dot nb-dot-3" aria-hidden="true" />
      <span className="nb-dot nb-dot-4" aria-hidden="true" />

      <div className="container h-hero-grid">
        <div className="h-hero-copy">
          <span className="h-hero-kicker">
            <Link href="/">Home</Link> &nbsp;|&nbsp; {breadcrumbLabel}
          </span>
          <h1 className="h-hero-title">{title}</h1>
          <p className="h-hero-text">{description}</p>
        </div>
      </div>
    </section>
  );
}
