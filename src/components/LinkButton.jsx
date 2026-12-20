import { useEffect, useState } from 'react';

// A link when a URL exists; otherwise a button that says plainly it has not been added.
export function LinkButton({ href, children, missing = 'Not added yet', className = 'btn', download, ...rest }) {
  const [notice, setNotice] = useState(false);
  useEffect(() => {
    if (!notice) return undefined;
    const t = setTimeout(() => setNotice(false), 2500);
    return () => clearTimeout(t);
  }, [notice]);

  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={className} download={download} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={`${className} is-pending`} onClick={() => setNotice(true)} {...rest}>
      <span aria-live="polite" className="inline-flex items-center gap-2">{notice ? missing : children}</span>
    </button>
  );
}
