import { useEffect, useRef, useState } from 'react';
import { resumes } from '../data/profile';
import { ArrowDown, ChevronDown, DocIcon } from './Icons';

interface ResumeMenuProps {
  compact?: boolean;
  label?: string;
  align?: 'left' | 'right';
  className?: string;
  icon?: 'doc' | 'download' | 'none';
}

/** Pill button that opens a small menu with both résumés (Data Engineering + Data Analyst). */
export function ResumeMenu({
  compact = false,
  label = 'Résumé',
  align = 'right',
  className = '',
  icon,
}: ResumeMenuProps) {
  const shownIcon = icon ?? (compact ? 'download' : 'doc');
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative inline-flex">
      <button
        type="button"
        className={`btn btn-ghost ${compact ? 'btn-sm' : ''} ${className}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {shownIcon === 'download' ? <ArrowDown size={14} /> : null}
        {shownIcon === 'doc' ? <DocIcon size={17} /> : null}
        {label}
        <ChevronDown
          size={13}
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Choose a résumé to download"
          className={`animate-fade-in absolute top-[calc(100%+10px)] z-50 w-[318px] rounded-[22px] border border-[rgba(54,65,47,.14)] bg-[#FBF8F2] p-2 shadow-[0_34px_70px_-28px_rgba(54,65,47,.55)] ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          <p className="px-4 pt-2.5 pb-1.5 font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#6A7163] uppercase">
            Choose a résumé
          </p>
          {resumes.map((r) => (
            <a
              key={r.id}
              role="menuitem"
              href={r.href}
              download
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3.5 rounded-2xl px-3.5 py-3 transition-colors duration-200 hover:bg-[rgba(140,154,123,.16)]"
            >
              <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-gradient-to-br from-[#6E8162] to-[#4E6044] text-[#F8F4EC] shadow-[0_10px_20px_-10px_rgba(63,78,55,.7)]">
                <DocIcon size={18} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-serif text-[21px] leading-none font-semibold text-[#36412F]">
                  {r.label}
                </span>
                <span className="mt-1.5 font-sans text-[9.5px] font-bold tracking-[.1em] text-[#5F6757] uppercase">
                  {r.hint}
                </span>
              </span>
              <span className="flex-none font-sans text-[9px] font-extrabold tracking-[.18em] text-[#8A6243] uppercase">
                PDF
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
