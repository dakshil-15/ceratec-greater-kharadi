import { Fragment } from "react";

/** Wraps each word in a `.w` span so GSAP can stagger them. */
export function Words({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="w">{word}</span>
        </Fragment>
      ))}
    </>
  );
}

/** Wraps each character in a clipped `.char` span for the hero title reveal. */
export function Chars({ text }: { text: string }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} className="char-wrap" aria-hidden="true">
          <span className="char">{c === " " ? "\u00a0" : c}</span>
        </span>
      ))}
    </>
  );
}
