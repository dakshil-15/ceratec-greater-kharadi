import { BrandMark } from "@/components/Brand";
import { FILM_FRAMES, FILM_LINES, MANIFESTO, MANIFESTO_EMPHASIS, MARQUEE_ITEMS, TRINITY } from "@/lib/content";
import { WhatsAppLink } from "../Actions";
import { SilkCanvas } from "../SilkCanvas";
import { Chars, Words } from "../Words";

// Hides the preloader if the app bundle never boots, so the page is still usable.
const LOADER_SAFETY_NET = `document.body.classList.add("is-loading");setTimeout(function(){if(window.__gkMotion)return;var l=document.querySelector(".loader");if(l)l.classList.add("is-done");document.body.classList.remove("is-loading");},6000);`;

export function Loader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: LOADER_SAFETY_NET }} />
      <div className="loader" aria-hidden="true">
        <div className="loader__inner">
          <BrandMark className="loader__mark" stroke="#fff" />
          <div className="loader__count">
            <span className="loader__num">26</span>
          </div>
          <p className="loader__line">Years in the making</p>
        </div>
        <div className="loader__panel loader__panel--a"></div>
        <div className="loader__panel loader__panel--b"></div>
      </div>
    </>
  );
}

export function CursorAndGrain() {
  return (
    <>
      <div className="cursor" aria-hidden="true">
        <span className="cursor__dot"></span>
        <span className="cursor__ring">
          <em>View</em>
        </span>
      </div>
      <div className="grain" aria-hidden="true"></div>
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-label="Codename Greater Kharadi">
      <SilkCanvas />
      <div className="hero__fallback" aria-hidden="true"></div>
      <div className="hero__veil" aria-hidden="true"></div>

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span className="rule"></span>Codename<span className="rule"></span>
        </p>
        <h1 className="hero__title">
          <span className="hero__greater" aria-label="Greater">
            <Chars text="Greater" />
          </span>
          <span className="hero__script">
            Kharadi<i className="chev">&raquo;</i>
          </span>
        </h1>
        <p className="hero__place">
          Awhalwadi <i></i> East Pune
        </p>
        <p className="hero__sub">
          <span>Own</span> <strong>Greater</strong> <span>
            <i className="hero__dot">&middot; </i>The Art of Living Well
          </span>
        </p>
      </div>

      <div className="hero__base">
        <ul className="hero__trio">
          <li>
            <b>26</b>
            <span>Acres</span>
          </li>
          <li>
            <b>26</b>
            <span>Towers</span>
          </li>
          <li>
            <b>26</b>
            <span>Years of Legacy</span>
          </li>
        </ul>
        <div className="hero__offer">
          <p>
            2 &amp; 3 BHK &middot; 4.5 BHK Duplexes
            <br />
            <span>from</span> <strong>&#8377;78.99 Lacs*</strong>
          </p>
          <div className="hero__ctas">
            <a href="#enquire" className="btn btn--light" data-hover>
              <span>Get Price Sheet</span>
              <i>&rarr;</i>
            </a>
            <WhatsAppLink className="hero__wa" hover>
              or WhatsApp us
            </WhatsAppLink>
          </div>
        </div>
      </div>

      <a href="#story" className="hero__scroll" aria-label="Scroll to explore">
        <span>Scroll</span>
        <i></i>
      </a>
    </section>
  );
}

export function Marquee() {
  const run = (copy: number) =>
    MARQUEE_ITEMS.flatMap((item, i) => [
      <span key={`${copy}-${i}`} className={i % 2 ? "o" : undefined}>
        {item}
      </span>,
      <em key={`${copy}-${i}-star`}>&#10022;</em>,
    ]);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}

export function Film() {
  return (
    <section className="film" id="story" aria-label="Dear Pune, there's a new story in town">
      <div className="film__stage">
        <div className="film__frames" aria-hidden="true">
          {FILM_FRAMES.map((src, i) => (
            <img key={src} src={src} alt="" className={i === 0 ? "is-on" : undefined} />
          ))}
        </div>
        <div className="film__tint" aria-hidden="true"></div>
        <div className="film__mist" aria-hidden="true"></div>

        <div className="film__lines">
          <p className="film__line film__line--dear" data-frame="0">
            <span>
              <Words text="Dear" />
            </span>
            <em className="script">
              <Words text="Pune" />
            </em>
          </p>
          {FILM_LINES.map((line) => (
            <p key={line.text} className="film__line" data-frame={line.frame}>
              <Words text={line.text} />
            </p>
          ))}
          <div className="film__line film__line--end" data-frame="5">
            <p className="film__mark">
              <Words text="Greater" />
              <span className="script">
                <Words text="Kharadi" />
                <i>
                  <Words text="»" />
                </i>
              </span>
            </p>
            <p className="film__chapter">
              <Words text="A new chapter begins here" />
            </p>
          </div>
        </div>

        <div className="film__hud" aria-hidden="true">
          <span className="film__count">
            <b>01</b> / {String(FILM_LINES.length + 2).padStart(2, "0")}
          </span>
          <span className="film__bar">
            <i></i>
          </span>
        </div>
      </div>
    </section>
  );
}

export function Trinity() {
  return (
    <section className="trinity" id="legacy-26" aria-label="26 Acres, 26 Towers, 26 Years">
      <div className="trinity__stage">
        <p className="kicker trinity__kicker">One number &middot; Three promises</p>
        <div className="trinity__num" aria-hidden="true">
          <span className="trinity__outline">26</span>
          <span className="trinity__fill">26</span>
        </div>
        <div className="trinity__labels">
          {TRINITY.map((item, i) => (
            <div key={item.title} className={i === 0 ? "trinity__label is-active" : "trinity__label"}>
              <h2>{item.title}</h2>
              <p>
                <Words text={item.text} />
              </p>
            </div>
          ))}
        </div>
        <ol className="trinity__dots" aria-hidden="true">
          {TRINITY.map((item, i) => (
            <li key={item.title} className={i === 0 ? "is-active" : undefined}></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reveal() {
  return (
    <section className="reveal" aria-label="Presenting Greater Kharadi">
      <div className="reveal__stage">
        <div className="reveal__media">
          <img
            src="/assets/render-arrival.webp"
            srcSet="/assets/render-arrival-800.webp 800w, /assets/render-arrival.webp 2400w"
            sizes="100vw"
            alt="Artist's impression of the Greater Kharadi towers along the main road"
          />
        </div>
        <div className="reveal__shade" aria-hidden="true"></div>
        <div className="reveal__intro" aria-hidden="true">
          <span>Welcome to</span>
          <b>The Circle of Joy</b>
        </div>
        <div className="reveal__copy">
          <p className="kicker kicker--light">Presenting</p>
          <h2 className="display">
            Everything you love,
            <br />
            <em>all within one circle.</em>
          </h2>
        </div>
        <span className="reveal__note">Artist&rsquo;s impression</span>
      </div>
    </section>
  );
}

export function Manifesto() {
  return (
    <section className="manifesto" aria-label="Positioning">
      <p className="kicker kicker--light">The Greater Idea</p>
      <p className="manifesto__text">
        <Words text={MANIFESTO} />{" "}
        <em>
          <Words text={MANIFESTO_EMPHASIS} />
        </em>
      </p>
    </section>
  );
}
