import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTAButton({
  to,
  href,
  children,
  variant = 'primary',
  className = '',
  icon = true,
  type = 'button',
}) {
  const classes = `premium-button ${
    variant === 'primary' ? 'premium-button-primary' : 'premium-button-secondary'
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon ? <ArrowRight size={18} strokeWidth={2.5} /> : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes}>
      {content}
    </button>
  );
}
