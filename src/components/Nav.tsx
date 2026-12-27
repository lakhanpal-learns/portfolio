import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile, resumes } from '../data/profile';
import { ResumeMenu } from './ResumeMenu';
import {
  ArrowDown,
  CloseIcon,
  DocIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';

const links = [
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Journey', id: 'journey' },
  { label: 'Contact', id: 'contact' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setActive('');
      return;
    }
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome, pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled || !isHome || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          solid
            ? 'border-[rgba(54,65,47,.1)] bg-[rgba(243,238,229,.9)] shadow-[0_10px_30px_-24px_rgba(54,65,47,.5)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div
          className="absolute top-0 left-0 h-[2px] origin-left bg-gradient-to-r from-[#8C9A7B] via-[#B08968] to-[#8A6243] transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
          aria-hidden="true"
        />
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-[92px] lg:px-20">
          <Link to="/" className="flex items-center gap-3.5" aria-label="Lakhanpal — home">
            <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-gradient-to-br from-[#6E8162] to-[#4E6044] font-serif text-[26px] leading-none font-medium text-[#F8F4EC] shadow-[0_10px_22px_-10px_rgba(63,78,55,.6)] lg:h-[46px] lg:w-[46px]">
              L
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-[22px] leading-none font-medium tracking-[.03em] text-[#36412F] lg:text-[25px]">
                Lakhanpal
              </span>
              <span className="mt-1.5 font-sans text-[8.5px] font-bold tracking-[.3em] whitespace-nowrap text-[#6A7163] uppercase">
                Portfolio
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
            {links.map((l) => (
              <Link
                key={l.id}
                to={`/#${l.id}`}
                className={`nav-link ${isHome && active === l.id ? 'is-active' : ''}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex">
              <ResumeMenu compact label="Résumé" align="right" />
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 flex-col items-end justify-center gap-[6px] rounded-full border border-[rgba(54,65,47,.18)] bg-[rgba(255,255,255,.4)] pr-[13px] pl-[13px] lg:hidden"
            >
              <span className="block h-[2px] w-[22px] rounded-full bg-[#36412F]" />
              <span className="block h-[2px] w-[14px] rounded-full bg-[#8A6243]" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[70] flex flex-col overflow-hidden bg-[#F3EEE3] lg:hidden"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src="/art/leaf-shadows.svg"
              alt=""
              className="absolute -top-10 -left-16 w-[420px] opacity-60"
            />
            <div className="grain" />
          </div>

          <div className="relative flex h-[72px] flex-none items-center justify-between px-5 sm:px-8">
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <span className="grid h-[40px] w-[40px] place-items-center rounded-full bg-gradient-to-br from-[#6E8162] to-[#4E6044] font-serif text-[24px] leading-none font-medium text-[#F8F4EC]">
                L
              </span>
              <span className="font-serif text-[22px] leading-none font-medium text-[#36412F]">
                Lakhanpal
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              autoFocus
              className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(54,65,47,.22)] text-[#36412F]"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto px-5 pb-10 sm:px-8">
            <ul className="mt-2">
              {links.map((l, i) => (
                <li key={l.id} className="border-b border-[rgba(54,65,47,.12)]">
                  <Link
                    to={`/#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-3.5"
                  >
                    <span className="font-serif text-[36px] leading-none font-medium text-[#36412F]">
                      {l.label}
                    </span>
                    <span className="font-mono text-[11px] tracking-[.16em] text-[#8A6243]">
                      0{i + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="eyebrow mt-8">Résumés — PDF</p>
            <div className="mt-4 grid gap-3">
              {resumes.map((r) => (
                <a
                  key={r.id}
                  href={r.href}
                  download
                  className="flex items-center gap-4 rounded-[24px] border border-[rgba(54,65,47,.12)] bg-[#FBF8F2] px-4 py-4"
                >
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-gradient-to-br from-[#6E8162] to-[#4E6044] text-[#F8F4EC]">
                    <DocIcon size={18} />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-serif text-[22px] leading-none font-semibold text-[#36412F]">
                      {r.label} Résumé
                    </span>
                    <span className="mt-1.5 font-sans text-[9.5px] font-bold tracking-[.14em] text-[#5F6757] uppercase">
                      {r.hint}
                    </span>
                  </span>
                  <ArrowDown size={16} className="ml-auto flex-none text-[#8A6243]" />
                </a>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(54,65,47,.2)] text-[#36412F]"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(54,65,47,.2)] text-[#36412F]"
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(54,65,47,.2)] text-[#36412F]"
              >
                <MailIcon size={16} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
