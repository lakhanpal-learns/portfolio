import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { ProjectArt } from './ProjectArt';
import { ArrowUpRight } from './Icons';

/** Large featured card used in Selected Work. Mirrors the approved Sage & Stone mockup. */
export function FeaturedCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      aria-label={`${project.title} — read the case study`}
      className={`work-card group relative flex h-full min-h-[430px] flex-col overflow-hidden rounded-[28px] border bg-[#FBF8F2] ${
        project.flagship
          ? 'border-[rgba(92,112,80,.6)] shadow-[0_0_0_3px_rgba(140,154,123,.16),0_36px_70px_-44px_rgba(63,78,55,.55)]'
          : 'border-[rgba(54,65,47,.1)] shadow-[0_30px_60px_-44px_rgba(54,65,47,.5)]'
      }`}
    >
      <div
        className={`cover-${project.cover} relative h-[196px] flex-none overflow-hidden border-b border-[rgba(54,65,47,.07)] sm:h-[200px]`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[-38px] left-[22px] font-serif text-[160px] leading-none font-medium tracking-[-.03em] text-transparent select-none sm:left-[26px] sm:text-[184px] ${
            project.flagship
              ? '[-webkit-text-stroke:1px_rgba(63,78,55,.5)]'
              : '[-webkit-text-stroke:1px_rgba(54,65,47,.26)]'
          }`}
          style={{ WebkitTextStroke: `1px ${project.flagship ? 'rgba(63,78,55,.5)' : 'rgba(54,65,47,.26)'}` }}
        >
          {project.index}
        </span>

        <span
          className={`absolute top-[22px] left-[26px] inline-flex items-center gap-2.5 font-sans text-[10px] font-extrabold tracking-[.22em] uppercase sm:left-[30px] ${
            project.flagship ? 'text-[#3F4E37]' : 'text-[#4E5D45]'
          }`}
        >
          <span
            className={`block h-[7px] w-[7px] rounded-full ${project.flagship ? 'bg-[#B08968]' : 'bg-[#5C7050]'}`}
          />
          {project.categoryLabel}
        </span>

        {project.flagship && (
          <span className="absolute top-[18px] right-[20px] inline-flex h-[27px] items-center gap-[7px] rounded-full bg-[#3F4E37] px-[13px] font-sans text-[9px] font-extrabold tracking-[.2em] text-[#F8F4EC] uppercase sm:right-[24px]">
            <span className="block h-[5px] w-[5px] rounded-full bg-[#D9BC9E]" />
            Flagship
          </span>
        )}

        <div
          className="absolute top-1/2 right-[10px] h-[150px] w-[268px] -translate-y-1/2 transition-transform duration-500 ease-out group-hover:-translate-y-[54%] group-hover:scale-[1.03] sm:right-[22px] sm:h-[176px] sm:w-[316px]"
          aria-hidden="true"
        >
          <ProjectArt variant={project.art} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pt-5 pb-6 sm:px-7 sm:pb-[24px]">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-[28px] leading-[1.05] font-semibold tracking-[-.005em] text-[#36412F] sm:text-[35px]">
            {project.title}
          </h3>
          <span
            className={`grid h-10 w-10 flex-none place-items-center rounded-full transition-all duration-300 group-hover:rotate-45 ${
              project.flagship
                ? 'border border-[#3F4E37] bg-[#3F4E37] text-[#F8F4EC] shadow-[0_12px_24px_-12px_rgba(63,78,55,.7)]'
                : 'border border-[rgba(54,65,47,.22)] bg-[rgba(255,255,255,.55)] text-[#36412F]'
            }`}
          >
            <ArrowUpRight size={16} />
          </span>
        </div>
        <p className="mt-2.5 max-w-[620px] font-sans text-[14px] leading-[1.62] text-[#5F6757] sm:text-[14.5px]">
          {project.summary}
        </p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-3 pt-5">
          <div className="flex flex-wrap gap-[7px]">
            {project.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 font-sans text-[10.5px] font-extrabold tracking-[.14em] text-[#8A6243] uppercase">
            Case study
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Compact card for the remaining projects in More Projects. */
export function CompactCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      aria-label={`${project.title} — read the case study`}
      className="work-card group relative flex items-center gap-4 overflow-hidden rounded-[24px] border border-[rgba(54,65,47,.11)] bg-[#FBF8F2] p-3.5 shadow-[0_24px_48px_-40px_rgba(54,65,47,.45)] hover:border-[rgba(92,112,80,.45)] hover:shadow-[0_32px_56px_-36px_rgba(54,65,47,.5)] sm:gap-5 sm:p-4"
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      <div
        className={`cover-${project.cover} relative hidden h-[118px] w-[150px] flex-none overflow-hidden rounded-[18px] border border-[rgba(54,65,47,.08)] sm:block xl:w-[170px]`}
        aria-hidden="true"
      >
        <span
          className="absolute top-2.5 left-3 font-serif text-[15px] leading-none font-medium text-[rgba(54,65,47,.55)] italic"
          style={{ WebkitTextStroke: '0' }}
        >
          {project.index}
        </span>
        <div className="absolute inset-x-0 bottom-[-6px] h-[104px] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04]">
          <ProjectArt variant={project.art} />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-1">
        <div className="flex items-center gap-2.5">
          <span className="sm:hidden font-serif text-[15px] font-medium text-[#8A6243] italic">{project.index}</span>
          <span className="inline-flex items-center gap-2 font-sans text-[9.5px] font-extrabold tracking-[.2em] text-[#5C7050] uppercase">
            <span className="block h-[5px] w-[5px] rounded-full bg-[#B08968]" />
            {project.categoryLabel}
          </span>
        </div>
        <h3 className="mt-1.5 font-serif text-[23px] leading-[1.08] font-semibold text-[#36412F] sm:text-[26px]">
          {project.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 font-sans text-[13px] leading-[1.6] text-[#5F6757]">{project.summary}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {project.tags.slice(0, 4).map((t) => (
            <span key={t} className="font-sans text-[9.5px] font-bold tracking-[.09em] text-[#6A7163] uppercase">
              {t}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1 font-sans text-[10px] font-extrabold tracking-[.14em] text-[#8A6243] uppercase">
            Read
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
