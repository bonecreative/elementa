import type { ReactNode } from 'react';
import Reveal from '../deck/Reveal';
import { effectiveImageDim } from '../data/imageDim';

export default function Cover({
  kicker,
  title,
  subtitle,
  image,
  foot,
  dim,
  partner,
  partnerLogo,
}: {
  kicker?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  image?: string;
  dim?: number;
  foot?: string;
  partner?: ReactNode;
  partnerLogo?: string;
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
      <Reveal>
        {kicker && (
          <div className="kicker" style={{ marginBottom: 14 }}>
            {kicker}
          </div>
        )}
      </Reveal>
      <Reveal delay={0.08}>
        <h1 className="display">{title}</h1>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p
            className="subhead cover-subhead"
            style={{ marginTop: 18 }}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
      {partnerLogo && (
        <Reveal delay={0.22} className="cover-partner-wrap">
          <img
            className="cover-partner-logo"
            src={partnerLogo}
            alt="Partner logo"
          />
        </Reveal>
      )}
      {partner && (
        <Reveal delay={0.22}>
          <div className="cover-partner">
            <span>{partner}</span>
          </div>
        </Reveal>
      )}
      {foot && (
        <Reveal delay={0.3} className="cover-foot">
          <div className="foot">{foot}</div>
        </Reveal>
      )}
    </div>
  );
}
