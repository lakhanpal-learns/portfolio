import { profile, stats } from '../../data/profile';
import { ResumeMenu } from '../ResumeMenu';
import { ArrowRight } from '../Icons';

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="home-stage relative flex min-h-[100svh] flex-col overflow-hidden pt-[72px] lg:pt-[92px]"
    >
      <img
        src="/art/leaf-shadows.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[-50px] left-[-70px] hidden w-[860px] max-w-none opacity-75 select-none sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-180px] bottom-[-260px] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(140,154,123,.38),rgba(140,154,123,0)_70%)]"
      />
      <div className="grain" aria-hidden="true" />

      <div className="relative z-[4] mx-auto grid w-full max-w-[1600px] flex-1 items-center gap-6 px-5 pt-9 pb-4 sm:px-8 lg:grid-cols-[1.04fr_.96fr] lg:gap-0 lg:px-20 lg:pt-0 lg:pb-0">
        {/* Copy */}
        <div className="reveal is-visible">
          <p className="eyebrow eyebrow-md">{profile.role}</p>
          <h1 className="text-olive-grad mt-5 -ml-[2px] font-serif text-[clamp(4.5rem,20vw,7.6rem)] leading-[.88] font-medium tracking-[-.02em] sm:text-[clamp(5rem,15vw,9rem)] lg:-ml-[7px] lg:text-[clamp(5.5rem,10.4vw,10.4rem)]">
            Lakhanpal
          </h1>
          <p className="text-clay-grad mt-2 font-serif text-[clamp(1.6rem,6vw,2.15rem)] leading-[1.1] font-medium tracking-[-.005em] italic sm:text-[clamp(1.9rem,3vw,2.75rem)]">
            {profile.tagline}
          </p>
          <p className="mt-5 max-w-[535px] font-sans text-[15.5px] leading-[1.78] text-[#5F6757] sm:text-[17px] lg:mt-[26px]">
            {profile.bio}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4 lg:mt-[38px]">
            <a href="#work" className="btn btn-olive">
              View Selected Work
              <ArrowRight size={16} />
            </a>
            <ResumeMenu label="Download Résumé" icon="download" align="left" />
          </div>

          <p className="mt-7 flex items-start gap-3 font-sans text-[10.5px] leading-[1.6] font-extrabold tracking-[.17em] text-[#58624F] uppercase sm:items-center sm:text-[11.5px] lg:mt-[30px]">
            <span className="pulse-dot mt-1 block h-2 w-2 flex-none rounded-full bg-[#B08968] sm:mt-0" />
            {profile.availability}
          </p>
        </div>

        {/* Arch artwork */}
        <div className="relative mx-auto flex h-full w-full max-w-[560px] items-center justify-center lg:max-w-none">
          <p className="absolute top-[64px] right-1 z-[3] hidden items-center gap-3 font-sans text-[10px] font-extrabold tracking-[.26em] text-[#6A7163] uppercase xl:flex">
            Fig. 01 — Data, in balance
            <span className="block h-[1.5px] w-11 bg-gradient-to-r from-[#5C7050] to-[rgba(92,112,80,0)]" />
          </p>
          <img
            src="/art/hero-art.svg"
            alt="Sage-green arch cradling an olive branch, surrounded by data nodes and fine line-art instruments"
            width={700}
            height={700}
            className="sway h-auto w-[min(520px,100%)] max-w-none select-none lg:w-[min(700px,108%)] lg:max-w-none lg:translate-x-4"
            fetchPriority="high"
          />
          <div className="absolute bottom-1 left-0 z-[3] inline-flex h-[42px] items-center gap-2.5 rounded-full border border-[rgba(54,65,47,.15)] bg-[rgba(250,247,241,.88)] px-5 font-sans text-[10px] font-extrabold tracking-[.18em] text-[#36412F] uppercase shadow-[0_22px_44px_-22px_rgba(54,65,47,.45)] backdrop-blur-sm sm:h-[46px] sm:px-[22px] sm:text-[10.5px] lg:bottom-[66px] lg:left-[6px]">
            <span className="block h-[7px] w-[7px] rounded-full bg-[#5C7050] shadow-[0_0_0_3px_rgba(92,112,80,.18)]" />
            Ingest <b className="mx-0.5 font-bold text-[#B08968]">→</b> Transform{' '}
            <b className="mx-0.5 font-bold text-[#B08968]">→</b> Serve
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-[5] mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-20">
        <dl className="grid grid-cols-1 border-t border-[rgba(54,65,47,.16)] sm:grid-cols-3 lg:flex lg:h-[140px] lg:items-center">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-1.5 border-[rgba(54,65,47,.09)] py-4 sm:py-5 lg:mr-10 lg:border-r lg:py-0 lg:pr-10 xl:mr-[58px] xl:pr-[58px] ${
                i < stats.length - 1 ? 'border-b sm:border-b-0' : ''
              } ${i === 0 ? 'sm:border-r sm:pr-5' : ''} ${i === 1 ? 'sm:pr-5' : ''} ${
                i === stats.length - 1 ? 'lg:mr-0 lg:border-r-0 lg:pr-0' : ''
              }`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="order-1 font-serif text-[38px] leading-[.9] font-medium tracking-[-.01em] text-[#36412F] lg:text-[50px]">
                {s.value}
                {s.suffix ? <em className="font-medium text-[#B08968] italic">{s.suffix}</em> : null}
              </dd>
              <dd className="order-2 font-sans text-[10px] font-extrabold tracking-[.2em] text-[#6A7163] uppercase lg:text-[10.5px]">
                {s.label}
              </dd>
            </div>
          ))}
          <a
            href="#about"
            className="group ml-auto hidden items-center gap-3.5 font-sans text-[10px] font-extrabold tracking-[.26em] text-[#6A7163] uppercase transition-colors hover:text-[#36412F] xl:inline-flex"
          >
            Scroll to explore
            <span className="block h-[1.5px] w-16 bg-gradient-to-r from-[#5C7050] to-[rgba(92,112,80,0)] transition-all duration-300 group-hover:w-24" />
          </a>
        </dl>
      </div>
    </section>
  );
}
