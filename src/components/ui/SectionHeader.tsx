import type { ReactNode } from 'react';

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
}

export default function SectionHeader({ eyebrow, title, lead, align = 'center', dark = false }: Props) {
  return (
    <div className={`section-head section-head--${align}${dark ? ' section-head--dark' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h2">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
