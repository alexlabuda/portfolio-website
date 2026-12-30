'use client';

import { ReactNode } from 'react';
import Link from 'next/link';

interface AnimatedButtonProps {
  href: string;
  text: string;
  icon?: ReactNode;
  /** Use 'primary' once per group of buttons, and 'secondary' for the rest. */
  variant?: 'primary' | 'secondary';
  download?: string;
  className?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;
}

export function AnimatedButton({ 
  href, 
  text, 
  icon, 
  variant = 'primary',
  download, 
  className = '',
  target,
  rel
}: AnimatedButtonProps) {
  // Check if this is an external link (starts with http or mailto)
  const isExternalLink = href.startsWith('http') || href.startsWith('mailto');
  
  const variantClasses =
    variant === 'secondary'
      ? 'border border-primary-600 bg-white text-primary-600 hover:bg-primary-50'
      : 'bg-primary-600 text-white hover:bg-primary-700';

  const buttonClasses = `inline-flex items-center justify-center rounded px-5 py-2.5 text-base font-semibold transition-colors ${variantClasses} ${className}`;

  const content = (
    <>
      {icon && <span className="mr-2">{icon}</span>}
      {text}
    </>
  );
  
  // For external links (or download links), use a regular <a> tag
  if (isExternalLink || download) {
    return (
      <a 
        href={href}
        download={download}
        className={buttonClasses}
        target={target}
        rel={rel}
      >
        {content}
      </a>
    );
  }
  
  // For internal links, use Next.js Link component
  return (
    <Link 
      href={href}
      className={buttonClasses}
      target={target}
      rel={rel}
    >
      {content}
    </Link>
  );
} 