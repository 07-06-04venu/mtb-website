import type { ReactNode } from 'react';

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  variant?: 'solutions' | 'services' | 'industries' | 'technology' | 'projects' | 'about' | 'contact';
}

/** Shared navy header band for inner pages. */
export default function PageHero({ eyebrow, title, lead, children, variant }: Props) {
  return (
    <section className={`page-hero${variant ? ` page-hero--${variant}` : ''}`}>
      <div className="page-hero-media" aria-hidden="true">
        <img src="/images/hero-elevator-lobby.png" alt="" />
      </div>
      <div className="container page-hero-inner">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="page-hero-title">{title}</h1>
        {lead && <p className="page-hero-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
