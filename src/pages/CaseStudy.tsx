import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getAdjacentProjects, getProject } from '../data/projects';
import { profile } from '../data/profile';
import { ProjectArt } from '../components/ProjectArt';
import { Reveal } from '../components/Reveal';
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  GitHubIcon,
} from '../components/Icons';
import NotFound from './NotFound';

function SectionLabel({ num, label }: { num: string; label: string }) {
  return (
    <p className="eyebrow eyebrow-md">
      {num} — {label}
    </p>
  );
}

const h2Class =
  'mt-3.5 font-serif text-[clamp(2rem,4.6vw,2.4rem)] leading-[1.02] font-medium tracking-[-.015em] text-[#36412F] sm:text-[40px]';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study · Lakhanpal`;
    }
    return () => {
      document.title = 'Lakhanpal — Data Engineer & Analyst';
    };
  }, [project]);

  if (!project) return <NotFound />;

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <main id="main" className="bg-[#F7F3EB]">
      {/* ── Case-study header ───────────────────────────────── */}
      <header className="band-sand relative overflow-hidden pt-[100px] pb-12 sm:pt-[120px] lg:pt-[140px] lg:pb-16">
        <img
          src="/art/leaf-shadows.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-[-70px] left-[-90px] hidden w-[720px] max-w-none opacity-50 select-none sm:block"
        />
        <div className="grain" aria-hidden="true" />

        <div className="relative z-[2] mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 font-sans text-[10.5px] font-extrabold tracking-[.2em] text-[#58624F] uppercase transition-colors hover:text-[#36412F]"
          >
            <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span>
            All work
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-[30px] items-center gap-2 rounded-full border border-[rgba(54,65,47,.16)] bg-[rgba(251,248,242,.7)] px-3.5 font-sans text-[9.5px] font-extrabold tracking-[.2em] text-[#4A5642] uppercase">
              <span className="block h-[6px] w-[6px] rounded-full bg-[#5C7050]" />
              {project.categoryLabel}
            </span>
            <span className="inline-flex h-[30px] items-center rounded-full border border-[rgba(54,65,47,.16)] bg-[rgba(251,248,242,.7)] px-3.5 font-sans text-[9.5px] font-extrabold tracking-[.2em] text-[#8A6243] uppercase">
              Case study {project.index} / 14
            </span>
            {project.flagship && (
              <span className="inline-flex h-[30px] items-center gap-2 rounded-full bg-[#3F4E37] px-3.5 font-sans text-[9.5px] font-extrabold tracking-[.2em] text-[#F8F4EC] uppercase">
                <span className="block h-[5px] w-[5px] rounded-full bg-[#D9BC9E]" />
                Flagship project
              </span>
            )}
          </div>

          <h1 className="mt-5 max-w-[1080px] font-serif text-[clamp(2.5rem,7vw,3.6rem)] leading-[.96] font-medium tracking-[-.02em] text-[#36412F] lg:text-[80px]">
            {project.title}
          </h1>
          <p className="text-clay-grad mt-4 font-serif text-[clamp(1.4rem,3.4vw,1.8rem)] leading-[1.18] font-medium tracking-[-.005em] italic lg:text-[36px]">
            {project.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
            <p className="max-w-[640px] font-sans text-[15.5px] leading-[1.8] text-[#5F6757] sm:text-[16px]">
              {project.summary}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-olive btn-sm !h-[48px] !px-6 !text-[11px] !tracking-[.13em] sm:!h-[50px] sm:!px-7"
              >
                <GitHubIcon size={16} />
                View on GitHub
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-sm !h-[48px] !px-6 !text-[11px] !tracking-[.13em] sm:!h-[50px] sm:!px-7"
                >
                  Open live demo
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>

          {/* Cover art */}
          <div
            className={`cover-${project.cover} relative mt-10 h-[220px] overflow-hidden rounded-[28px] border border-[rgba(54,65,47,.12)] shadow-[0_40px_80px_-52px_rgba(54,65,47,.55)] sm:h-[320px] sm:rounded-[36px] lg:mt-12 lg:h-[410px]`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-34px] left-5 font-serif text-[190px] leading-none font-medium tracking-[-.03em] text-transparent select-none sm:bottom-[-56px] sm:left-10 sm:text-[300px] lg:bottom-[-76px] lg:text-[380px]"
              style={{ WebkitTextStroke: '1.5px rgba(54,65,47,.3)' }}
            >
              {project.index}
            </span>
            <span className="absolute top-5 left-5 z-[2] inline-flex items-center gap-2.5 font-sans text-[9.5px] font-extrabold tracking-[.22em] text-[#4E5D45] uppercase sm:top-7 sm:left-9 sm:text-[10px]">
              <span className="block h-[7px] w-[7px] rounded-full bg-[#B08968]" />
              {project.type}
            </span>
            <div
              className="absolute top-1/2 right-[-4%] h-[108%] w-[88%] -translate-y-1/2 sm:right-[2%] sm:h-full sm:w-[64%] lg:right-[4%] lg:w-[56%]"
              aria-hidden="true"
            >
              <ProjectArt variant={project.art} />
            </div>
          </div>
        </div>
      </header>

      {/* ── Body ────────────────────────────────────────────── */}
      <div className="relative">
        <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_312px] lg:gap-14">
            {/* Sidebar (first on mobile so stack + links are easy to reach) */}
            <aside className="order-1 grid gap-4 sm:grid-cols-2 lg:sticky lg:top-24 lg:order-2 lg:block lg:space-y-4 lg:self-start">
              <div className="rounded-[26px] border border-[rgba(54,65,47,.11)] bg-[#FBF8F2] p-5 shadow-[0_26px_50px_-44px_rgba(54,65,47,.45)]">
                <p className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#8A6243] uppercase">
                  Tech stack
                </p>
                <div className="mt-4 space-y-4">
                  {project.stack.map((g) => (
                    <div key={g.group}>
                      <p className="font-sans text-[9px] font-extrabold tracking-[.2em] text-[#6A7163] uppercase">
                        {g.group}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {g.items.map((item) => (
                          <li key={item} className="tag">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[26px] border border-[rgba(54,65,47,.11)] bg-[#FBF8F2] p-5 shadow-[0_26px_50px_-44px_rgba(54,65,47,.45)]">
                <p className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#8A6243] uppercase">
                  Details
                </p>
                <dl className="mt-3 divide-y divide-[rgba(54,65,47,.1)]">
                  {[
                    ['Category', project.category],
                    ['Type', project.type],
                    ['Status', project.status],
                    ['Case study', `${project.index} of 14`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="font-sans text-[9px] font-extrabold tracking-[.2em] text-[#6A7163] uppercase">
                        {k}
                      </dt>
                      <dd className="text-right font-sans text-[12px] leading-[1.5] font-bold text-[#36412F]">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[26px] border border-[rgba(54,65,47,.11)] bg-[#FBF8F2] p-5 shadow-[0_26px_50px_-44px_rgba(54,65,47,.45)] sm:col-span-2 lg:col-span-1">
                <p className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#8A6243] uppercase">
                  Links
                </p>
                <div className="mt-3 grid gap-2">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[rgba(54,65,47,.12)] bg-[rgba(255,255,255,.5)] px-4 py-3 transition-colors hover:border-[rgba(92,112,80,.5)] hover:bg-white"
                  >
                    <span className="inline-flex items-center gap-2.5 font-sans text-[12px] font-extrabold text-[#36412F]">
                      <GitHubIcon size={15} />
                      Repository on GitHub
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="flex-none text-[#8A6243] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-[rgba(54,65,47,.12)] bg-[rgba(255,255,255,.5)] px-4 py-3 transition-colors hover:border-[rgba(92,112,80,.5)] hover:bg-white"
                    >
                      <span className="inline-flex items-center gap-2.5 font-sans text-[12px] font-extrabold text-[#36412F]">
                        <span className="block h-[7px] w-[7px] rounded-full bg-[#5C7050] shadow-[0_0_0_3px_rgba(92,112,80,.18)]" />
                        Live demo
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="flex-none text-[#8A6243] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  )}
                </div>
              </div>
            </aside>

            {/* Narrative */}
            <article className="order-2 min-w-0 space-y-14 lg:order-1 lg:space-y-16">
              {/* 01 Overview */}
              <Reveal>
                <SectionLabel num="01" label="Overview" />
                <h2 className={h2Class}>What it is</h2>
                <div className="mt-5 space-y-4">
                  {project.overview.map((para, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? 'font-sans text-[16.5px] leading-[1.85] text-[#3F4A38] sm:text-[17.5px]'
                          : 'font-sans text-[15px] leading-[1.85] text-[#5F6757] sm:text-[15.5px]'
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>
                {project.pullQuote && (
                  <blockquote className="relative mt-8 rounded-[26px] border border-[rgba(176,137,104,.3)] bg-[#FBF8F2] px-6 py-7 sm:px-9 sm:py-8">
                    <span
                      aria-hidden="true"
                      className="absolute -top-5 left-6 font-serif text-[76px] leading-none text-[#B08968] italic select-none"
                    >
                      &ldquo;
                    </span>
                    <p className="font-serif text-[25px] leading-[1.22] font-medium text-[#36412F] italic sm:text-[31px]">
                      {project.pullQuote}
                    </p>
                  </blockquote>
                )}
              </Reveal>

              {/* 02 Problem */}
              <Reveal>
                <SectionLabel num="02" label="The problem" />
                <h2 className={h2Class}>What needed solving</h2>
                <div className="mt-5 space-y-4 rounded-[26px] border border-[rgba(54,65,47,.1)] border-l-[3px] border-l-[#B08968] bg-[#FBF8F2] p-5 sm:p-7">
                  {project.problem.map((para, i) => (
                    <p key={i} className="font-sans text-[15px] leading-[1.85] text-[#4A5642] sm:text-[15.5px]">
                      {para}
                    </p>
                  ))}
                </div>
              </Reveal>

              {/* 03 Approach */}
              <Reveal>
                <SectionLabel num="03" label="Approach" />
                <h2 className={h2Class}>How it was built</h2>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.approach.map((step, i) => (
                    <li
                      key={step.title}
                      className="flex h-full flex-col rounded-[24px] border border-[rgba(54,65,47,.1)] bg-[#FBF8F2] p-5 shadow-[0_24px_48px_-42px_rgba(54,65,47,.45)] sm:p-6"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-serif text-[30px] leading-none font-medium text-[#B08968] italic">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="block h-px flex-1 bg-gradient-to-r from-[rgba(176,137,104,.4)] to-transparent" />
                      </div>
                      <h3 className="mt-3 font-serif text-[23px] leading-[1.12] font-semibold text-[#36412F] sm:text-[25px]">
                        {step.title}
                      </h3>
                      <p className="mt-2 font-sans text-[13.5px] leading-[1.72] text-[#5F6757]">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>

              {/* 04 Highlights */}
              <Reveal>
                <SectionLabel num="04" label="Highlights" />
                <h2 className={h2Class}>What stands out</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 rounded-[20px] border border-[rgba(54,65,47,.1)] bg-[#FBF8F2] px-4 py-4"
                    >
                      <span className="mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-full bg-[rgba(92,112,80,.14)] text-[#3F4E37]">
                        <CheckIcon size={13} />
                      </span>
                      <span className="font-sans text-[13.5px] leading-[1.68] text-[#4A5642]">{h}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* 05 Learnings */}
              <Reveal>
                <SectionLabel num="05" label="Learnings" />
                <h2 className={h2Class}>What I took away</h2>
                <ol className="mt-6 space-y-4">
                  {project.learnings.map((l, i) => (
                    <li
                      key={l}
                      className="flex items-start gap-4 border-b border-[rgba(54,65,47,.1)] pb-4 last:border-b-0 last:pb-0 sm:gap-5"
                    >
                      <span className="w-8 flex-none font-serif text-[26px] leading-none font-medium text-[#B08968] italic">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="font-sans text-[14.5px] leading-[1.78] text-[#4A5642] sm:text-[15px]">{l}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>

              {/* 06 Limitations */}
              {project.limitations && project.limitations.length > 0 && (
                <Reveal>
                  <SectionLabel num="06" label="Honest notes" />
                  <h2 className={h2Class}>Limits &amp; next steps</h2>
                  <ul className="mt-6 space-y-3 rounded-[26px] border border-dashed border-[rgba(54,65,47,.26)] bg-[rgba(239,232,219,.6)] p-5 sm:p-7">
                    {project.limitations.map((l) => (
                      <li key={l} className="flex items-start gap-3">
                        <span className="mt-[9px] block h-[6px] w-[6px] flex-none rounded-full bg-[#B08968]" />
                        <span className="font-sans text-[14px] leading-[1.75] text-[#4A5642]">{l}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              {/* Closing CTA */}
              <Reveal className="flex flex-col gap-5 rounded-[28px] border border-[rgba(54,65,47,.12)] bg-[#FBF8F2] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <p className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#8A6243] uppercase">
                    Curious about the details?
                  </p>
                  <p className="mt-2 font-serif text-[27px] leading-[1.1] font-semibold text-[#36412F] sm:text-[30px]">
                    Read the code, or ask me <em className="font-medium text-[#8A6243] italic">anything.</em>
                  </p>
                </div>
                <div className="flex flex-none flex-wrap gap-3">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-olive btn-sm !h-[46px]"
                  >
                    <GitHubIcon size={15} />
                    GitHub repo
                  </a>
                  <a href={`mailto:${profile.email}`} className="btn btn-ghost btn-sm !h-[46px]">
                    Ask a question
                  </a>
                </div>
              </Reveal>
            </article>
          </div>

          {/* Prev / Next */}
          <nav aria-label="More case studies" className="mt-16 grid gap-4 border-t border-[rgba(54,65,47,.14)] pt-8 sm:grid-cols-2 lg:mt-20 lg:pt-10">
            <Link
              to={`/work/${prev.slug}`}
              className="work-card group flex flex-col rounded-[26px] border border-[rgba(54,65,47,.11)] bg-[#FBF8F2] p-5 sm:p-6"
            >
              <span className="inline-flex items-center gap-2 font-sans text-[9.5px] font-extrabold tracking-[.22em] text-[#8A6243] uppercase">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span>
                Previous — {prev.index}
              </span>
              <span className="mt-3 font-serif text-[25px] leading-[1.1] font-semibold text-[#36412F] sm:text-[28px]">
                {prev.title}
              </span>
              <span className="mt-2 font-sans text-[9.5px] font-extrabold tracking-[.18em] text-[#5C7050] uppercase">
                {prev.categoryLabel}
              </span>
            </Link>
            <Link
              to={`/work/${next.slug}`}
              className="work-card group flex flex-col items-start rounded-[26px] border border-[rgba(54,65,47,.11)] bg-[#FBF8F2] p-5 sm:items-end sm:p-6 sm:text-right"
            >
              <span className="inline-flex items-center gap-2 font-sans text-[9.5px] font-extrabold tracking-[.22em] text-[#8A6243] uppercase">
                Next — {next.index}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
              <span className="mt-3 font-serif text-[25px] leading-[1.1] font-semibold text-[#36412F] sm:text-[28px]">
                {next.title}
              </span>
              <span className="mt-2 font-sans text-[9.5px] font-extrabold tracking-[.18em] text-[#5C7050] uppercase">
                {next.categoryLabel}
              </span>
            </Link>
          </nav>

          <div className="mt-10 flex justify-center">
            <Link to="/#work" className="btn btn-ghost btn-sm !h-[46px]">
              <ArrowRight size={15} className="rotate-180" />
              Back to all projects
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
