import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from './Icons';

interface CopyButtonProps {
  value: string;
  label: string;
  className?: string;
}

/** Copies a value to the clipboard and confirms visually + for screen readers. */
export function CopyButton({ value, label, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      title={copied ? 'Copied!' : `Copy ${label}`}
      className={`relative inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border transition-all duration-200 ${
        copied
          ? 'border-[#D9BC9E] bg-[#D9BC9E] text-[#2B2219]'
          : 'border-[rgba(248,244,236,.22)] bg-[rgba(248,244,236,.06)] text-[#EDE6D8] hover:border-[rgba(248,244,236,.5)] hover:bg-[rgba(248,244,236,.14)]'
      } ${className}`}
    >
      {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
      <span role="status" className="sr-only">
        {copied ? `${label} copied to clipboard` : ''}
      </span>
    </button>
  );
}
