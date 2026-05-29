import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MotionLink = motion.create(Link);
const MotionAnchor = motion.a;
const MotionButton = motion.button;

const interactionProps = {
  whileHover: { y: -2, scale: 1.015 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring', stiffness: 420, damping: 28 },
};

export default function CTAButton({
  to,
  href,
  children,
  variant = 'primary',
  className = '',
  icon = true,
  type = 'button',
}) {
  const classes = `premium-button group/button ${
    variant === 'primary' ? 'premium-button-primary' : 'premium-button-secondary'
  } ${className}`;

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
      {icon ? (
        <ArrowRight
          className="relative z-10 transition-transform duration-300 group-hover/button:translate-x-1"
          size={18}
          strokeWidth={2.5}
        />
      ) : null}
    </>
  );

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...interactionProps}>
        {content}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <MotionAnchor href={href} className={classes} {...interactionProps}>
        {content}
      </MotionAnchor>
    );
  }

  return (
    <MotionButton type={type} className={classes} {...interactionProps}>
      {content}
    </MotionButton>
  );
}
