import type { ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';

interface Props {
  children: ReactNode;
  className?: string;
  /** Transition delay in milliseconds — used to stagger grids. */
  delay?: number;
}

/** Scroll-reveal wrapper. Elements fade/slide in once they enter the viewport. */
export default function Reveal({ children, className = '', delay = 0 }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
