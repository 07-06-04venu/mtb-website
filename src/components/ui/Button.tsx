import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from '../svg/Icons';

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'white';
type Size = 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  className?: string;
  children: ReactNode;
}

interface RouterLinkProps extends BaseProps {
  to: string;
  href?: never;
}
interface AnchorProps extends BaseProps {
  href: string;
  to?: never;
}
interface ButtonProps extends BaseProps {
  to?: never;
  href?: never;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}

type Props = RouterLinkProps | AnchorProps | ButtonProps;

export default function Button(props: Props) {
  const { variant = 'primary', size = 'md', icon, className = '', children } = props;
  const cls = `btn btn--${variant} btn--${size}${className ? ` ${className}` : ''}`;

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={cls}>
        <span className="btn-label">{children}</span>
        {icon && <Icon name={icon} size={18} className="btn-icon" />}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={cls} target={props.href.startsWith('http') ? '_blank' : undefined} rel={props.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        <span className="btn-label">{children}</span>
        {icon && <Icon name={icon} size={18} className="btn-icon" />}
      </a>
    );
  }

  const { type = 'button', onClick, disabled } = props as ButtonProps;
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      <span className="btn-label">{children}</span>
      {icon && <Icon name={icon} size={18} className="btn-icon" />}
    </button>
  );
}
