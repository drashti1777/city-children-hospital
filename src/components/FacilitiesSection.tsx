import { FACILITIES } from '@/data/hospital';

export function FacilitiesSection() {
  return (
    <section className="h-sec h-sec-tint">
      <div className="container">
        <div className="h-head" data-animate="">
          <h2 className="h-title">
            Our <em>Facilities</em>
          </h2>
          <svg className="nb-squiggle" viewBox="0 0 220 18" aria-hidden="true">
            <path d="M3 11 C 23 1, 43 1, 58 9 S 93 17, 113 9 S 148 1, 168 9 S 203 17, 217 7" />
          </svg>
        </div>

        <div className="h-fac-grid" data-stagger="">
          {FACILITIES.map((facility) => (
            <article key={facility.title} className="h-fac">
              <div className="h-fac-img">
                <img src={facility.image} alt={facility.alt} loading="lazy" />
              </div>
              <h3>{facility.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
