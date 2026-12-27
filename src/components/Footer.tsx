import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className="on-dark relative overflow-hidden border-t border-[rgba(248,244,236,.1)] bg-[#293325] text-[#E9E2D4]">
      <div className="grain" aria-hidden="true" />
      <div className="relative z-[2] mx-auto flex max-w-[1600px] flex-col gap-6 px-5 py-9 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-20">
        <div className="flex items-center gap-3.5">
          <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-gradient-to-br from-[#8A9B79] to-[#5C7050] font-serif text-[25px] leading-none font-medium text-[#F8F4EC]">
            L
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-[22px] leading-none font-medium text-[#F8F4EC]">Lakhanpal</span>
            <span className="mt-1.5 font-sans text-[8.5px] font-bold tracking-[.28em] text-[#B9C2AE] uppercase">
              Data Engineer &amp; Analyst
            </span>
          </div>
        </div>

        <p className="max-w-[420px] font-sans text-[12.5px] leading-[1.7] text-[#B9C2AE]">
          Designed &amp; built with care — React, Vite, TypeScript and the Sage &amp; Stone design system.
        </p>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(248,244,236,.18)] text-[#EDE6D8] transition-colors hover:border-[rgba(248,244,236,.5)] hover:bg-[rgba(248,244,236,.08)]"
          >
            <MailIcon size={16} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(248,244,236,.18)] text-[#EDE6D8] transition-colors hover:border-[rgba(248,244,236,.5)] hover:bg-[rgba(248,244,236,.08)]"
          >
            <GitHubIcon size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(248,244,236,.18)] text-[#EDE6D8] transition-colors hover:border-[rgba(248,244,236,.5)] hover:bg-[rgba(248,244,236,.08)]"
          >
            <LinkedInIcon size={16} />
          </a>
          {pathname === '/' ? (
            <a
              href="#top"
              className="ml-2 inline-flex h-11 items-center rounded-full border border-[rgba(248,244,236,.18)] px-5 font-sans text-[10px] font-extrabold tracking-[.18em] text-[#EDE6D8] uppercase transition-colors hover:border-[rgba(248,244,236,.5)] hover:bg-[rgba(248,244,236,.08)]"
            >
              Back to top ↑
            </a>
          ) : (
            <Link
              to="/"
              className="ml-2 inline-flex h-11 items-center rounded-full border border-[rgba(248,244,236,.18)] px-5 font-sans text-[10px] font-extrabold tracking-[.18em] text-[#EDE6D8] uppercase transition-colors hover:border-[rgba(248,244,236,.5)] hover:bg-[rgba(248,244,236,.08)]"
            >
              ← Home
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
