import { PHASES, PRICE_ROWS, RESIDENCE_CARDS, TOKEN_PLATES } from "@/lib/content";
import { ConfigLink, TokenLink } from "../Actions";
import { FloorPlans } from "../FloorPlans";

export function Residences() {
  return (
    <section className="residences" id="residences" aria-label="Residences and pricing">
      <header className="section-head">
        <p className="kicker">The Residences</p>
        <h2 className="display display--dark" data-reveal>
          From smart 2 BHKs <br />
          to <em>luxury duplexes.</em>
        </h2>
        <p className="section-head__lede" data-reveal>
          Spacious homes. Modern living. Thoughtful design. A configuration for every chapter of life.
        </p>
      </header>

      <p className="swipe-hint">Swipe to compare homes &rarr;</p>
      <div className="res-grid">
        {RESIDENCE_CARDS.map((card) => (
          <article key={card.no} className={card.duplex ? "res-card res-card--duplex" : "res-card"} data-tilt>
            <div className="res-card__top">
              <span className="res-card__tag">{card.tag}</span>
              <span className="res-card__no">{card.no}</span>
            </div>
            {card.duplex && (
              <div className="duplex-visual" aria-hidden="true">
                <span className="duplex-visual__line"></span>
                <span className="duplex-visual__label">
                  Double
                  <br />
                  Height
                </span>
              </div>
            )}
            <div className="res-card__big">
              <span>{card.size}</span>
              <small>{card.unit}</small>
            </div>
            <p className="res-card__area">
              {card.area} <small>sq.ft. carpet</small>
            </p>
            <p className="res-card__desc">{card.desc}</p>
            <div className="res-card__price">
              <span>Starting at</span>
              <strong>
                {card.price} <em>{card.priceUnit}</em>
              </strong>
            </div>
            <ConfigLink config={card.config} className="res-card__link">
              Request floor plan <i>&rarr;</i>
            </ConfigLink>
          </article>
        ))}
      </div>

      <div className="price-table">
        <div className="price-table__media media">
          <img
            src="/assets/interior.webp"
            srcSet="/assets/interior-800.webp 800w, /assets/interior.webp 1400w"
            sizes="(max-width: 900px) 100vw, 40vw"
            alt="Living room opening onto a balcony at sunset"
            loading="lazy"
          />
          <span>Representative interior</span>
        </div>
        <div className="price-table__body">
          <h3 className="price-table__title">
            Residence configurations <b>&amp; price range</b>
          </h3>
          <div className="price-table__row price-table__row--head">
            <span>Configuration</span>
            <span>Carpet Area</span>
            <span>Price Range*</span>
          </div>
          {PRICE_ROWS.map((row) => (
            <ConfigLink
              key={row.config}
              config={row.config}
              className={row.highlight ? "price-table__row price-table__row--hl" : "price-table__row"}
            >
              <span>{row.config}</span>
              <span>{row.area}</span>
              <span>{row.price}</span>
              <i>&rarr;</i>
            </ConfigLink>
          ))}
          <div className="phases">
            {PHASES.map((phase) => (
              <div key={phase.label} className="phase">
                <small>{phase.label}</small>
                <b>{phase.wings}</b>
                <span>{phase.text}</span>
              </div>
            ))}
          </div>
          <p className="phases__note">
            Phases 1 and 2 open with 8 towers. The remaining towers of the 26-tower masterplan follow in future phases.
          </p>
        </div>
      </div>

      <FloorPlans />
    </section>
  );
}

export function Advantage() {
  return (
    <section className="advantage" id="advantage" aria-label="Early advantage token offers">
      <div className="advantage__bg" aria-hidden="true"></div>
      <header className="section-head section-head--light">
        <p className="kicker kicker--light">Token Started Now</p>
        <h2 className="display">
          Your early advantage
          <br />
          <em>starts here.</em>
        </h2>
      </header>

      <div className="plates">
        {TOKEN_PLATES.map((plate) => (
          <article key={plate.key} className={`plate plate--${plate.key}`} data-tilt>
            <div className="plate__head">
              <h3>{plate.name}</h3>
              <p>
                Token Amount <b>{plate.token}</b>
              </p>
              <small>{plate.refund}</small>
            </div>
            <ul className="plate__benefits">
              {plate.benefits.map(([label, value]) => (
                <li key={label}>
                  <span>{label}</span>
                  <b>{value}</b>
                </li>
              ))}
            </ul>
            <div className="plate__total">
              <span>Total Benefits</span>
              <strong data-count={plate.total}>{`₹${plate.total} Lacs`}</strong>
            </div>
            <p className="plate__extras">{plate.extras}</p>
            <TokenLink token={plate.name} className={`btn btn--${plate.key}`}>
              <span>Reserve {plate.name}</span>
              <i>&rarr;</i>
            </TokenLink>
          </article>
        ))}
      </div>
    </section>
  );
}
