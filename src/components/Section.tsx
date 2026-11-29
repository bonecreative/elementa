import type { ReactNode } from 'react';
import Reveal from '../deck/Reveal';
import { effectiveImageDim } from '../data/imageDim';

export default function Section({
  n,
  kicker,
  title,
  subtitle,
  body,
  logo,
  image,
  dim,
}: {
  n?: number | string;
  kicker?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  body?: ReactNode;
  logo?: string;
  image?: string;
  dim?: number;
}) {
  return (
    <div className="slide center">
      {image && (
        <>
          <img className="cover-img" src={image} alt="" aria-hidden />
          <div
            className="cover-scrim"
            aria-hidden
            style={{ ['--dim' as string]: effectiveImageDim(dim) }}
          />
        </>
      )}
      <div className="sec-glow" aria-hidden />
      {n != null && (
        <div className="sec-ghost" aria-hidden>
          {String(n).padStart(2, '0')}
        </div>
      )}
      <Reveal>
        {logo && (
          <Reveal delay={0.08}>
            <img
              className="sec-logo"
              src={logo}
              alt=""
              style={{ marginBottom: 20 }}
            />
          </Reveal>
        )}
        {kicker && (
          <div className="kicker" style={{ marginBottom: 16 }}>
            {kicker}
          </div>
        )}
        <h2 className="display">{title}</h2>
        {(subtitle || body) && (
          <Reveal delay={0.16}>
            <p
              className="subhead"
              style={{ marginTop: 18, maxWidth: body ? '54ch' : undefined }}
            >
              {subtitle ?? body}
            </p>
          </Reveal>
        )}
      </Reveal>
    </div>
  );
}
