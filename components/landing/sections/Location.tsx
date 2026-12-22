import { GROWTH_POINTS, LEDGER, LEGACY_STATS } from "@/lib/content";
import { ConnectTabs } from "../ConnectTabs";
import { CountUp } from "./Township";

export function Location() {
  return (
    <section className="location" id="location" aria-label="Location and connectivity">
      <header className="section-head">
        <p className="kicker">Kharadi &ndash; Awhalwadi</p>
        <h2 className="display display--dark" data-reveal>
          The next
          <br />
          <em>growth circle.</em>
        </h2>
        <p className="section-head__lede" data-reveal>
          At the heart of Pune&rsquo;s eastern IT corridor, surrounded by business hubs, reputed schools, healthcare and
          everyday conveniences. An address where families can live, grow and thrive for years to come.
        </p>
      </header>

      <figure className="loc-map">
        <div className="loc-map__scroller">
          <div className="loc-map__canvas">
            <img
              src="/assets/location-map.webp"
              srcSet="/assets/location-map-800.webp 800w, /assets/location-map.webp 2400w"
              sizes="100vw"
              alt="Location map showing Greater Kharadi in Awhalwadi near Wagholi, EON IT Park, Kharadi and the Pune–Solapur highway"
              loading="lazy"
            />
            <span className="loc-map__pin" aria-hidden="true"></span>
          </div>
        </div>
        <span className="loc-map__hint" aria-hidden="true">&larr; Swipe the map &rarr;</span>
        <figcaption>Map not to scale.</figcaption>
      </figure>

      <ConnectTabs />

      <ul className="growth">
        {GROWTH_POINTS.map((point, i) => (
          <li key={point}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Why() {
  return (
    <section className="why" aria-label="Why Greater Kharadi">
      <div className="why__intro">
        <p className="kicker">Why Greater Kharadi</p>
        <h2 className="display display--dark" data-reveal>
          Scale. Lifestyle.
          <br />
          Connectivity. <em>Value.</em>
        </h2>
        <p className="why__lede" data-reveal>
          Compare it with developments across Kharadi Annex, nearby townships and Wagholi. This combination is rare.
        </p>
      </div>
      <ol className="ledger">
        {LEDGER.map((row) => (
          <li key={row.key} className="ledger__row">
            <span className="ledger__k">{row.key}</span>
            <span className="ledger__v">{row.value}</span>
            <span className="ledger__check"></span>
          </li>
        ))}
        <li className="ledger__row ledger__row--hl">
          <span className="ledger__k">Value</span>
          <span className="ledger__v">
            Starting at <b>&#8377;78.99 Lacs*</b>, competitively priced for East Pune
          </span>
          <span className="ledger__check"></span>
        </li>
      </ol>
    </section>
  );
}

export function Legacy() {
  return (
    <section className="legacy" aria-label="26 years of trusted legacy">
      <div className="legacy__media media media--legacy">
        <img
          src="/assets/family-sky.webp"
          srcSet="/assets/family-sky-800.webp 800w, /assets/family-sky.webp 1400w"
          sizes="(max-width: 900px) 100vw, 50vw"
          alt="A joyful young family outdoors"
          loading="lazy"
        />
      </div>
      <div className="legacy__copy">
        <div className="legacy__badge">
          <b>26</b>
          <span className="script">years</span>
          <small>of Trusted Legacy</small>
        </div>
        <h2 className="legacy__title">
          <span>One Landmark Destination.</span>Built by Cera<b>tec</b>
        </h2>
        <p>
          For over two decades, Ceratec Group has shaped Pune&rsquo;s skyline with developments built on trust,
          innovation and quality, driven by transparency and timely delivery. Now comes its most ambitious vision yet.
        </p>
      </div>
      <ul className="legacy__stats">
        {LEGACY_STATS.map((stat) => (
          <li key={stat.label}>
            <b>
              <CountUp {...stat} />
              {stat.suffix}
            </b>
            <small>{stat.label}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Own() {
  return (
    <section className="own" aria-label="Own Greater">
      <div className="own__circle">
        <img src="/assets/piano.webp" alt="A couple at a grand piano in a sky-high living room" loading="lazy" />
      </div>
      <p className="own__title">
        Own Greater<i>&raquo;</i>
      </p>
      <p className="own__tag">The Art of Living Well</p>
    </section>
  );
}
