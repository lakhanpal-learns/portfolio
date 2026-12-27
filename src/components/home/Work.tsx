import { useMemo, useState } from 'react';
import {
  categories,
  featuredProjects,
  moreProjects,
  projects,
  type Category,
} from '../../data/projects';
import { profile } from '../../data/profile';
import { Reveal } from '../Reveal';
import { CompactCard, FeaturedCard } from '../ProjectCard';
import { ArrowUpRight } from '../Icons';

type Filter = 'All' | Category;

export function Work() {
  const [filter, setFilter] = useState<Filter>('All');

  const counts = useMemo(() => {
    const map = new Map<Filter, number>();
    map.set('All', projects.length);
    categories.forEach((c) => {
      if (c !== 'All') map.set(c, projects.filter((p) => p.category === c).length);
    });
    return map;
  }, []);

  const featured = useMemo(
    () => featuredProjects.filter((p) => filter === 'All' || p.category === filter),
    [filter],
  );
  const more = useMemo(
    () => moreProjects.filter((p) => filter === 'All' || p.category === filter),
    [filter],
  );
  const shown = featured.length + more.length;

  return (
    <section id="work" aria-labelledby="work-title" className="band-sand relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <img
        src="/art/leaf-shadows.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[-70px] left-[-90px] hidden w-[760px] max-w-none opacity-50 select-none sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-220px] bottom-[-240px] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(140,154,123,.26),rgba(140,154,123,0)_70%)]"
      />
      <div className="grain" aria-hidden="true" />

      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-20">
        {/* Head */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-md">Selected Work — 03</p>
            <h2
              id="work-title"
              className="mt-4 font-serif text-[clamp(2.7rem,6.8vw,3.6rem)] leading-[.94] font-medium tracking-[-.018em] text-[#36412F] lg:text-[94px]"
            >
              Projects, crafted
              <br />
              with <em className="text-clay-grad font-medium italic">intent.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:w-[345px] lg:pb-2.5">
            <p className="font-sans text-[14.5px] leading-[1.75] text-[#5F6757]">
              A selection of pipelines, dashboards and intelligent systems — each built to answer a real business
              question.
            </p>
            <p className="mt-4 flex items-baseline gap-2.5 font-sans text-[10.5px] font-extrabold tracking-[.2em] text-[#4A5642] uppercase">
              <b className="font-serif text-[29px] leading-none font-semibold tracking-normal text-[#8A6243] italic">
                04
              </b>
              featured · 14 in-depth case studies
            </p>
          </Reveal>
        </div>

        {/* Filter bar */}
        <Reveal className="mt-9 flex flex-col gap-5 border-t border-[rgba(54,65,47,.14)] pt-7 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div role="group" aria-label="Filter projects by category" className="-mx-1 flex flex-wrap gap-2.5 px-1">
            {categories.map((c) => {
              const active = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(c)}
                  className={`chip ${active ? 'is-active' : ''}`}
                >
                  {c}
                  <span
                    className={`font-mono text-[9.5px] tracking-normal ${
                      active ? 'text-[#D9BC9E]' : 'text-[#8A8069]'
                    }`}
                  >
                    {String(counts.get(c) ?? 0).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex flex-none items-center gap-2.5 font-sans text-[11.5px] font-extrabold tracking-[.14em] text-[#36412F] uppercase transition-colors hover:text-[#5C7050]"
          >
            All repositories on GitHub
            <span className="block h-[2px] w-8 rounded-[2px] bg-gradient-to-r from-[#8A6243] to-[rgba(138,98,67,0)] transition-all duration-300 group-hover:w-12" />
          </a>
        </Reveal>

        {/* Featured grid */}
        {featured.length > 0 ? (
          <div className="mt-7 grid gap-5 lg:grid-cols-2 lg:gap-[26px]">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 90} className="h-full">
                <FeaturedCard project={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div
            role="status"
            className="mt-7 flex flex-col items-start gap-2 rounded-[24px] border border-dashed border-[rgba(54,65,47,.24)] bg-[rgba(251,248,242,.55)] px-6 py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="max-w-[600px] font-sans text-[14px] leading-[1.7] text-[#5F6757]">
              <span className="font-bold text-[#36412F]">{filter}</span> work is a build-first story — there are no
              featured cards in this category, so the {shown} matching {shown === 1 ? 'project is' : 'projects are'}{' '}
              collected in <a href="#more-projects" className="font-bold text-[#8A6243] underline underline-offset-4">More Projects</a> below.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="btn btn-ghost btn-sm flex-none"
            >
              Show all
            </button>
          </div>
        )}

        {/* More projects */}
        <div id="more-projects" className="mt-16 scroll-mt-28 lg:mt-20">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow eyebrow-md">More Projects — 04</p>
              <h3 className="mt-3.5 font-serif text-[clamp(2.2rem,5vw,2.4rem)] leading-[.98] font-medium tracking-[-.015em] text-[#36412F] lg:text-[54px]">
                More from the <em className="text-clay-grad font-medium italic">vault.</em>
              </h3>
            </div>
            <p
              aria-live="polite"
              className="font-sans text-[10.5px] font-extrabold tracking-[.2em] text-[#5F6757] uppercase sm:pb-1.5"
            >
              {filter === 'All' ? (
                <>
                  <span className="text-[#8A6243]">{String(more.length).padStart(2, '0')}</span> more case studies
                </>
              ) : (
                <>
                  <span className="text-[#8A6243]">{String(more.length).padStart(2, '0')}</span> {filter} ·{' '}
                  {String(shown).padStart(2, '0')} of 14 shown
                </>
              )}
            </p>
          </Reveal>

          {more.length > 0 ? (
            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:gap-5">
              {more.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 2) * 70}>
                  <CompactCard project={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-7 rounded-[24px] border border-dashed border-[rgba(54,65,47,.24)] bg-[rgba(251,248,242,.55)] px-6 py-6 font-sans text-[14px] leading-[1.7] text-[#5F6757]">
              {filter === 'All' ? (
                'More projects are on the way.'
              ) : (
                <>
                  All {filter} projects are featured above.{' '}
                  <button
                    type="button"
                    onClick={() => setFilter('All')}
                    className="font-bold text-[#8A6243] underline underline-offset-4"
                  >
                    Show every project
                  </button>
                  .
                </>
              )}
            </p>
          )}
        </div>

        {/* Footline */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[rgba(54,65,47,.14)] pt-6 font-sans text-[10px] font-extrabold tracking-[.16em] text-[#58624F] uppercase sm:flex-row sm:items-center sm:gap-6">
          <span>Every project has a full case study — 14 of 14</span>
          <span className="hidden h-px flex-1 bg-gradient-to-r from-[rgba(54,65,47,.22)] to-[rgba(54,65,47,0)] sm:block" />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#5C7050] transition-colors hover:text-[#36412F]"
          >
            Code on GitHub
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
