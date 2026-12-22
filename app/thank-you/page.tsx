import { Suspense, type CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Brand } from "@/components/Brand";
import { CurrentYear } from "@/components/CurrentYear";
import { CERATEC_URL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { ThankYouTracker } from "./ThankYouTracker";

export const metadata: Metadata = {
  title: { absolute: "Thank You | Codename Greater Kharadi by Ceratec Group" },
  robots: { index: false, follow: false },
};

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

export default function ThankYouPage({ searchParams }: PageProps<"/thank-you">) {
  return (
    <div className="ty">
      <header className="ty__nav">
        <Brand href="/" />
        <Link href="/" className="ty__back">
          &larr; <span>Back to Greater Kharadi</span>
        </Link>
      </header>

      <main className="ty__main">
        <span className="ty__ring" aria-hidden="true"></span>
        <Suspense fallback={<ThankYouCopy name="" visit={false} />}>
          <PersonalisedCopy searchParams={searchParams} />
        </Suspense>
      </main>

      <footer className="ty__foot">
        <p className="footer__big" aria-hidden="true">
          GREATER <span className="script">Kharadi</span>
        </p>
        <p className="ty__legal">
          &copy; <CurrentYear /> Ceratec Group &middot;{" "}
          <a href={CERATEC_URL} target="_blank" rel="noopener">
            www.ceratecgroup.com
          </a>{" "}
          &middot; MahaRERA Registration No.: <span className="tbd">[to be updated]</span>
        </p>
      </footer>
    </div>
  );
}

async function PersonalisedCopy({ searchParams }: Pick<PageProps<"/thank-you">, "searchParams">) {
  const query = await searchParams;
  const rawName = Array.isArray(query.name) ? query.name[0] : query.name;
  const visit = query.intent === "visit";
  return (
    <>
      <ThankYouCopy name={(rawName ?? "").trim().slice(0, 30)} visit={visit} />
      <ThankYouTracker intent={visit ? "visit" : "enquiry"} />
    </>
  );
}

function ThankYouCopy({ name, visit }: { name: string; visit: boolean }) {
  return (
    <section className="ty__copy">
      <svg className="ty__check" viewBox="0 0 120 120" aria-hidden="true">
        <circle className="ty__check-ring" cx="60" cy="60" r="54" />
        <path className="ty__check-tick" d="M38 62 L53 77 L84 45" />
      </svg>

      <p className="kicker kicker--light ty__in" style={delay(".5s")}>
        Registration received
      </p>
      <h1 className="display ty__title ty__in" style={delay(".6s")}>
        <span className="ty__hello">{name ? `Thank you, ${name}.` : "Thank you."}</span>
        Welcome to <em>the circle.</em>
      </h1>
      <p className="ty__lede ty__in" style={delay(".75s")}>
        {visit ? (
          "Your site visit request for Codename Greater Kharadi is in. Our relationship manager will call you shortly to confirm a date and time that suits your family."
        ) : (
          <>
            Your priority access to <b>Codename Greater Kharadi</b> is reserved. Our relationship manager will call you
            shortly with floor plans, launch pricing and the early advantage offer.
          </>
        )}
      </p>

      <ol className="ty__steps">
        <li className="ty__in" style={delay(".9s")}>
          <small>01</small>
          <b>{visit ? "A call to confirm your visit" : "A call from your relationship manager"}</b>
          <span>Usually within a few working hours.</span>
        </li>
        <li className="ty__in" style={delay("1s")}>
          <small>02</small>
          <b>Floor plans &amp; price sheet</b>
          <span>Shared on WhatsApp and email.</span>
        </li>
        <li className="ty__in" style={delay("1.1s")}>
          <small>03</small>
          <b>A private site visit</b>
          <span>At a time that suits your family.</span>
        </li>
      </ol>

      <div className="ty__actions ty__in" style={delay("1.2s")}>
        <a href={PHONE_TEL} className="btn btn--red">
          <span>Call {PHONE_DISPLAY}</span>
          <i>&rarr;</i>
        </a>
        <a
          href={whatsappLink("Hi, I just registered for Greater Kharadi")}
          target="_blank"
          rel="noopener"
          className="btn ty__ghost"
        >
          <span>WhatsApp Us</span>
        </a>
      </div>
    </section>
  );
}
