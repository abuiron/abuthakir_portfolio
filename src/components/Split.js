import { Fragment } from 'react';

// Splits text into word spans (which never break apart) holding char spans,
// so anime.js can animate letters without breaking line wrapping.
export default function Split({ text, className = '' }) {
  const words = text.split(' ');
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((w, wi) => (
        <Fragment key={`${w}-${wi}`}>
          <span className="w" aria-hidden="true">
            {Array.from(w).map((c, ci) => (
              <span className="ch" key={ci}>{c}</span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}
