import Link from 'next/link';
import type { ReactNode } from 'react';

interface ScallopButtonBaseProps {
  label: ReactNode;
  className?: string;
}

interface ScallopLinkProps extends ScallopButtonBaseProps {
  href: string;
  type?: never;
}

interface ScallopNativeButtonProps extends ScallopButtonBaseProps {
  href?: never;
  type?: 'button' | 'submit' | 'reset';
}

type ScallopButtonProps = ScallopLinkProps | ScallopNativeButtonProps;

export function ScallopButton({ label, className = '', href, type = 'button' }: ScallopButtonProps) {
  const classes = `btn btn-primary btn-scallop${className ? ` ${className}` : ''}`;
  const inner = (
    <>
      <span className="btn-bg" aria-hidden="true" />
      <span className="btn-dots btn-dots-top" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="btn-dots btn-dots-bot" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="btn-label">{label}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {inner}
    </button>
  );
}
