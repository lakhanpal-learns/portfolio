import type { ReactNode } from 'react';
import { profile, resumes } from '../../data/profile';
import { CopyButton } from '../CopyButton';
import { Reveal } from '../Reveal';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  DocIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from '../Icons';

interface SocialCardProps {
  href: string;
  label: string;
  handle: string;
  icon: ReactNode;
  compact?: boolean;
}

function SocialCard({ href, label, handle, icon, compact = false }: SocialCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group flex min-w-0 flex-1 flex-col rounded-[22px] border border-[rgba(248,244,236,.15)] bg-[rgba(248,244,236,.055)] transition-colors duration-300 hover:border-[rgba(231,205,178,.4)] hover:bg-[rgba(248,244,236,.1)] ${
        compact ? 'gap-2.5 px-4 py-3.5' : 'gap-3 px-5 py-4'
      }`}
    >
      <span className="flex items-center gap-3">
        <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[rgba(248,244,236,.1)] text-[#F0E8DA]">
          {icon}
        </span>
        <span className="font-sans text-[9px] font-extrabold tracking-[.22em] text-[#B9C2AE] uppercase">
          {label}
        </span>
        <ArrowUpRight
          size={16}
          className="ml-auto flex-none text-[#E7CDB2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
      <span
        className={`font-serif leading-tight font-semibold break-all text-[#FBF7EF] ${
          compact ? 'text-[19px]' : 'text-[19px] xl:text-[21px]'
        }`}
      >
        {handle}
      </span>
    </a>
  );
}

export function Contact() {
  const socials = [
    {
      href: profile.linkedin,
      label: 'LinkedIn',
      handle: profile.linkedinLabel,
      icon: <LinkedInIcon size={16} />,
    },
    {
      href: profile.github,
      label: 'GitHub',
      handle: profile.githubLabel,
      icon: <GitHubIcon size={17} />,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark band-contact relative overflow-hidden py-20 text-[#F8F4EC] sm:py-24 lg:py-32"
    >
      <img
        src="/art/leaf-shadows.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-24 hidden w-[720px] max-w-none rotate-180 opacity-25 select-none sm:block"
      />
      <div className="grain" aria-hidden="true" />

      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_.98fr] lg:items-start lg:gap-20">
          {/* CTA copy */}
          <div>
            <Reveal>
              <p className="eyebrow eyebrow-md eyebrow--clay">Contact — 06</p>
              <h2
                id="contact-title"
                className="mt-5 font-serif text-[clamp(3rem,8.4vw,4.2rem)] leading-[.93] font-medium tracking-[-.018em] text-[#FBF8F2] lg:text-[92px]"
              >
                Good data starts
                <br />
                with a{' '}
                <em className="text-clay-grad-light font-medium italic">conversation.</em>
              </h2>
              <p className="mt-6 max-w-[500px] font-sans text-[15.5px] leading-[1.8] text-[#D3DBC9]">
                I&rsquo;m open to Data Engineering and Analytics internships, freelance dashboards and
                data-pipeline collaborations. Tell me what you&rsquo;re building — email is the fastest way to
                reach me.
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-8 flex flex-col gap-4">
              <p className="flex items-start gap-3 font-sans text-[11px] leading-[1.6] font-extrabold tracking-[.18em] text-[#E7D2BA] uppercase sm:items-center">
                <span className="pulse-dot mt-0.5 block h-2 w-2 flex-none rounded-full bg-[#B08968] sm:mt-0" />
                {profile.availability}
              </p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[11px] font-bold tracking-[.14em] text-[#B9C2AE] uppercase">
                <span>{profile.location}</span>
                <span className="hidden h-1 w-1 rounded-full bg-[#B08968] sm:block" />
                <span>B.Tech CSE · Class of 2027</span>
              </p>
            </Reveal>

            <Reveal delay={160} className="mt-10 hidden gap-3 sm:flex">
              {socials.map((s) => (
                <SocialCard key={s.label} href={s.href} label={s.label} handle={s.handle} icon={s.icon} />
              ))}
            </Reveal>
          </div>

          {/* Contact cards */}
          <Reveal delay={80} className="grid gap-4">
            {/* Email */}
            <div className="rounded-[28px] border border-[rgba(248,244,236,.16)] bg-[rgba(248,244,236,.07)] p-5 shadow-[0_30px_60px_-40px_rgba(0,0,0,.5)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gradient-to-br from-[#E7CDB2] to-[#C79E77] text-[#33402D]">
                  <MailIcon size={17} />
                </span>
                <span className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#E7D2BA] uppercase">
                  Email — preferred
                </span>
              </div>
              <p className="mt-5 font-serif text-[clamp(1.35rem,5.6vw,1.8rem)] leading-[1.1] font-semibold break-all text-[#FBF7EF] sm:text-[30px]">
                {profile.email}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-cream btn-sm">
                  Write an email
                  <ArrowRight size={14} />
                </a>
                <CopyButton value={profile.email} label="Email address" />
                <span className="font-sans text-[10px] font-bold tracking-[.12em] text-[#B9C2AE] uppercase">
                  or copy the address
                </span>
              </div>
            </div>

            {/* Phone */}
            <div className="rounded-[28px] border border-[rgba(248,244,236,.16)] bg-[rgba(248,244,236,.05)] p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full border border-[rgba(248,244,236,.2)] bg-[rgba(248,244,236,.08)] text-[#F0E8DA]">
                  <PhoneIcon size={17} />
                </span>
                <span className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#E7D2BA] uppercase">
                  Phone — India
                </span>
              </div>
              <p className="mt-5 font-serif text-[36px] leading-none font-semibold tracking-[.01em] text-[#FBF7EF] sm:text-[42px]">
                {profile.phone}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a href={profile.phoneHref} className="btn btn-ghost-light btn-sm">
                  Call now
                  <ArrowRight size={14} />
                </a>
                <CopyButton value={profile.phone} label="Phone number" />
                <span className="font-sans text-[10px] font-bold tracking-[.12em] text-[#B9C2AE] uppercase">
                  or copy the number
                </span>
              </div>
            </div>

            {/* Socials — mobile only (desktop has them under the CTA copy) */}
            <div className="grid gap-3 sm:hidden">
              {socials.map((s) => (
                <SocialCard key={s.label} href={s.href} label={s.label} handle={s.handle} icon={s.icon} compact />
              ))}
            </div>
          </Reveal>
        </div>

        {/* Résumés */}
        <Reveal className="mt-14 border-t border-[rgba(248,244,236,.14)] pt-9 lg:mt-20 lg:pt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#E7D2BA] uppercase">
                Résumés — PDF · Both included
              </p>
              <h3 className="mt-2.5 font-serif text-[30px] leading-none font-medium text-[#FBF7EF] sm:text-[38px]">
                Two versions, <em className="font-medium text-[#E7CDB2] italic">one story.</em>
              </h3>
            </div>
            <p className="max-w-[360px] font-sans text-[13px] leading-[1.7] text-[#BCC6B1]">
              Pick the lens that fits the role — pipelines and cloud, or SQL, dashboards and insight.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {resumes.map((r) => (
              <a
                key={r.id}
                href={r.href}
                download
                className="group flex items-center gap-4 rounded-[24px] border border-[rgba(248,244,236,.15)] bg-[rgba(248,244,236,.055)] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(231,205,178,.45)] hover:bg-[rgba(248,244,236,.1)] sm:p-5"
              >
                <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-gradient-to-br from-[#E7CDB2] to-[#C39A72] text-[#33402D] shadow-[0_14px_26px_-14px_rgba(0,0,0,.5)]">
                  <DocIcon size={20} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-serif text-[23px] leading-none font-semibold text-[#FBF7EF] sm:text-[26px]">
                    {r.label} Résumé
                  </span>
                  <span className="mt-1.5 font-sans text-[9.5px] font-bold tracking-[.14em] text-[#B9C2AE] uppercase">
                    {r.hint}
                  </span>
                </span>
                <span className="flex flex-none flex-col items-end gap-1.5">
                  <span className="font-sans text-[9px] font-extrabold tracking-[.2em] text-[#E7CDB2] uppercase">
                    PDF
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-[rgba(248,244,236,.24)] text-[#F0E8DA] transition-colors duration-300 group-hover:border-[#E7CDB2] group-hover:bg-[#E7CDB2] group-hover:text-[#33402D]">
                    <ArrowDown size={15} />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
