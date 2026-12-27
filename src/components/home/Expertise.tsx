import { alsoWorkedWith, skillGroups, toolMarquee } from '../../data/profile';
import { Reveal } from '../Reveal';

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="on-dark band-deep relative overflow-hidden py-20 text-[#E9E2D4] sm:py-24 lg:py-32"
    >
      <div className="grain" aria-hidden="true" />
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-md eyebrow--light">Expertise — 02</p>
            <h2
              id="expertise-title"
              className="mt-4 font-serif text-[clamp(2.7rem,6.6vw,3.6rem)] leading-[.95] font-medium tracking-[-.018em] text-[#F8F4EC] lg:text-[88px]"
            >
              A stack that
              <br />
              <em className="text-clay-grad-light font-medium italic">ships.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="max-w-[380px] lg:pb-2">
            <p className="font-sans text-[14.5px] leading-[1.78] text-[#C9D2BE]">
              Tools I reach for to move data from source to decision — chosen for reliability over hype, and
              practised across real projects rather than tutorials.
            </p>
            <p className="mt-4 flex items-baseline gap-2.5 font-sans text-[10.5px] font-extrabold tracking-[.2em] text-[#C9D4BC] uppercase">
              <b className="font-serif text-[29px] leading-none font-semibold tracking-normal text-[#E7CDB2] italic">
                06
              </b>
              skill groups · {skillGroups.reduce((n, g) => n + g.items.length, 0)}+ tools
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.title}
              delay={(i % 3) * 80}
              as="article"
              className="group relative flex flex-col overflow-hidden rounded-[26px] border border-[rgba(248,244,236,.13)] bg-[rgba(248,244,236,.055)] p-6 transition-colors duration-300 hover:border-[rgba(231,205,178,.36)] hover:bg-[rgba(248,244,236,.085)] sm:p-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 right-5 font-serif text-[86px] leading-none font-medium text-[rgba(248,244,236,.07)] italic select-none"
              >
                0{i + 1}
              </span>
              <span className="font-mono text-[10px] tracking-[.2em] text-[#E7CDB2] uppercase">0{i + 1}</span>
              <h3 className="mt-3 font-serif text-[30px] leading-none font-semibold text-[#FBF7EF] sm:text-[32px]">
                {group.title}
              </h3>
              <p className="mt-2.5 max-w-[300px] font-sans text-[13px] leading-[1.65] text-[#BCC6B1]">
                {group.blurb}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="tag tag-light !text-[10.5px] !py-[7px] !px-[13px]">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#E7CDB2] uppercase">
            Also worked with
          </span>
          <ul className="flex flex-wrap gap-2">
            {alsoWorkedWith.map((tool) => (
              <li key={tool} className="tag tag-light">
                {tool}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Slow tool marquee */}
      <div
        className="marquee relative z-[2] mt-14 border-y border-[rgba(248,244,236,.12)] py-5 lg:mt-16"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {toolMarquee.map((tool) => (
                <span key={`${copy}-${tool}`} className="flex items-center">
                  <span className="font-serif text-[26px] leading-none font-medium text-[#EDE6D8] italic sm:text-[30px]">
                    {tool}
                  </span>
                  <span className="mx-7 block h-[6px] w-[6px] rounded-full bg-[#B08968] sm:mx-9" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
