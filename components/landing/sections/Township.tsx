import { AIR_VERSE, DECKS, FACT_NUMBERS, FACT_WORDS, TOWNSHIP_PANELS, type Stat } from "@/lib/content";
import { Amenities } from "../Amenities";
import { MapZoom } from "../MapZoom";

/** A number GSAP counts up to; the server renders the final value. */
export function CountUp({ num, decimals = 0, separator }: Stat) {
  const text = separator ? num.toLocaleString("en-IN") : num.toFixed(decimals);
  return (
    <span data-num={num} data-dec={decimals || undefined} data-sep={separator ? "1" : undefined}>
      {text}
    </span>
  );
}

const Suffix = ({ value }: { value?: string }) => {
  if (!value) return null;
  if (value.startsWith(" ")) return <> <small>{value.trim()}</small></>;
  return <small>{value}</small>;
};

export function Facts() {
  return (
    <section className="facts" id="facts" aria-label="Project at a glance">
      <div className="facts__bg" aria-hidden="true"></div>
      <header className="facts__head">
        <p className="kicker kicker--light">26-Acre Development</p>
        <h2 className="display">
          In the heart of
          <br />
          <em>Greater Kharadi.</em>
        </h2>
      </header>
      <ul className="facts__grid">
        {FACT_NUMBERS.map((f) => (
          <li key={f.text} className="fact">
            <b>
              {f.prefix && <small>{f.prefix}</small>}
              <CountUp {...f} />
              <Suffix value={f.suffix} />
            </b>
            <p>{f.text}</p>
          </li>
        ))}
        {FACT_WORDS.map((f) => (
          <li key={f.text} className="fact fact--word">
            <b>
              {f.title[0]}
              <br />
              {f.title[1]}
            </b>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Township() {
  return (
    <section className="township" id="township" aria-label="Township lifestyle">
      <div className="township__track">
        <article className="panel panel--intro">
          <p className="kicker kicker--light">The Township</p>
          <h2 className="display">
            A world,
            <br />
            <em>not</em> a tower.
          </h2>
          <p className="panel__lede">
            Where everything that matters comes together. Planned on 26 acres so that everything you need is already
            within your gates.
          </p>
          <span className="panel__hint">
            Scroll to explore <i>&rarr;</i>
          </span>
        </article>

        <p className="swipe-hint swipe-hint--light">Swipe to see more &rarr;</p>
        <div className="township__cards">
          {TOWNSHIP_PANELS.map((p, i) => (
            <article
              key={p.image.src}
              className={p.shape === "tall" ? "panel panel--feature panel--tall" : "panel panel--feature"}
              data-cursor="view"
            >
              <div className={`panel__media media media--${p.shape}${p.mono ? " media--mono" : ""}`}>
                <img src={p.image.src} srcSet={p.image.srcSet} sizes={p.image.sizes} alt={p.image.alt} loading="lazy" />
              </div>
              <div className="panel__copy">
                <span className="panel__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>
                  {p.title.strong && (
                    <>
                      <b>{p.title.strong}</b>{" "}
                    </>
                  )}
                  {p.title.text}
                  {p.title.small && (
                    <>
                      {" "}
                      <small>{p.title.small}</small>
                    </>
                  )}
                </h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}
        </div>

        <article className="panel panel--outro">
          <p className="display display--sm">
            Everything,
            <br />
            <em>within one circle.</em>
          </p>
          <a href="#masterplan" className="btn btn--light" data-hover>
            <span>See the Masterplan</span>
            <i>&darr;</i>
          </a>
        </article>
      </div>
      <div className="township__progress" aria-hidden="true">
        <span></span>
      </div>
    </section>
  );
}

export function Masterplan() {
  return (
    <section className="plan" id="masterplan" aria-label="Circular masterplan and amenities">
      <header className="section-head">
        <p className="kicker">The Circle of Life</p>
        <h2 className="display display--dark" data-reveal>
          A masterplan
          <br />
          <em>drawn as a circle.</em>
        </h2>
        <p className="section-head__lede" data-reveal>
          From residences and amenities to open spaces and community experiences, the circular masterplan creates a
          balanced ecosystem for better living, stronger connections and a fulfilling lifestyle.
        </p>
      </header>

      <figure className="plan__map" data-cursor="view">
        <div className="plan__map-inner">
          <img
            src="/assets/masterplan.webp"
            srcSet="/assets/masterplan-800.webp 800w, /assets/masterplan.webp 2400w"
            sizes="100vw"
            alt="Circular site masterplan of Greater Kharadi with towers around a central podium"
            loading="lazy"
          />
          <MapZoom
            src="/assets/masterplan.webp"
            alt="Circular site masterplan of Greater Kharadi with towers around a central podium"
            label="Masterplan"
          />
        </div>
        <figcaption>
          <span>N</span>Masterplan for representation only
        </figcaption>
      </figure>

      <div className="decks">
        {DECKS.map((deck) => (
          <article key={deck.key} className={`deck deck--${deck.key}`}>
            <h3>
              {deck.title[0]} <b>{deck.title[1]}</b>
            </h3>
            <ol className={deck.twoColumns ? "deck__2col" : undefined}>
              {deck.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </article>
        ))}
      </div>

      <Amenities />
    </section>
  );
}

const AIR_ICONS = [
  {
    label: "Natural light through the day",
    icon: (
      <>
        <circle cx="20" cy="22" r="6" />
        <path d="M20 8v5M8 22H4M36 22h-4M11 13l3 3M29 13l-3 3M6 30h28" />
      </>
    ),
  },
  {
    label: "Less heat, more refreshing spaces",
    icon: (
      <>
        <path d="M6 18 20 6l14 12v16H6z" />
        <path d="M20 16v12M14 19l12 6M26 19l-12 6" />
      </>
    ),
  },
  {
    label: "Large, well-planned windows",
    icon: (
      <>
        <rect x="7" y="6" width="26" height="28" />
        <path d="M20 6v28M7 20h26" />
      </>
    ),
  },
  { label: "Open layouts for light flow", icon: <path d="M6 6h28v28H6zM6 18h12v16M18 6v6M26 18h8" /> },
  {
    label: "Spacious balconies with open views",
    icon: <path d="M6 20h28M6 20v14h28V20M10 20v14M15 20v14M20 20v14M25 20v14M30 20v14M12 20V8h16v12" />,
  },
];

export function Air() {
  return (
    <section className="air" aria-label="Naturally ventilated, thoughtfully designed">
      <div className="air__copy">
        <p className="kicker">Naturally Ventilated</p>
        <h2 className="display display--dark" data-reveal>
          Thoughtfully
          <br />
          <em>designed.</em>
        </h2>
        <div className="air__verse" data-reveal>
          {AIR_VERSE.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="air__sign" data-reveal>
          Because a better home is one that <b>breathes with you.</b>
        </p>
        <ul className="air__icons">
          {AIR_ICONS.map((item) => (
            <li key={item.label}>
              <svg viewBox="0 0 40 40" aria-hidden="true">
                {item.icon}
              </svg>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="air__visual">
        <figure className="air__wind" data-cursor="view">
          <img
            src="/assets/windflow.webp"
            srcSet="/assets/windflow-800.webp 800w, /assets/windflow.webp 1243w"
            sizes="(max-width: 900px) 100vw, 50vw"
            alt="Aerial view of the circular masterplan with arrows showing natural wind flow"
            loading="lazy"
          />
          <figcaption>Wind flows freely through the circle</figcaption>
        </figure>
        <figure className="air__green">
          <img src="/assets/circle-plan.webp" alt="Circular plan showing strategic green zones" loading="lazy" />
          <figcaption>Strategic green zones for enhanced oxygen and healthier air</figcaption>
        </figure>
      </div>
    </section>
  );
}
