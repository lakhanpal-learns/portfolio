import { Link } from 'react-router-dom';
import { continuousLearning, journey } from '../../data/profile';
import { Reveal } from '../Reveal';
import { ArrowUpRight } from '../Icons';

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="band-cream relative overflow-hidden py-20 sm:py-24 lg:py-32">
      <div className="grain" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[10%] right-[-180px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(140,154,123,.22),rgba(140,154,123,0)_70%)]"
      />

      <div className="relative z-[2] mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:px-20">
        <div>
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow eyebrow-md">Journey — 05</p>
              <h2
                id="journey-title"
                className="mt-4 font-serif text-[clamp(2.7rem,6.4vw,3.6rem)] leading-[.95] font-medium tracking-[-.018em] text-[#36412F] lg:text-[80px]"
              >
                The road
                <br />
                <em className="text-clay-grad font-medium italic">so far.</em>
              </h2>
              <p className="mt-5 max-w-[380px] font-sans text-[14.5px] leading-[1.78] text-[#5F6757]">
                From senior secondary school in Moga to building streaming data platforms — a short timeline of
                the milestones, roles and learning that shape the work.
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-9 rounded-[26px] border border-[rgba(54,65,47,.12)] bg-[#EFE8DB]/70 p-6">
              <p className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#8A6243] uppercase">
                Always in progress
              </p>
              <h3 className="mt-2.5 font-serif text-[28px] leading-none font-semibold text-[#36412F]">
                Continuous learning
              </h3>
              <ul className="mt-5 space-y-3">
                {continuousLearning.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-sans text-[13.5px] leading-[1.55] text-[#4A5642]">
                    <span className="mt-[7px] block h-[6px] w-[6px] flex-none rounded-full bg-[#5C7050] shadow-[0_0_0_3px_rgba(92,112,80,.16)]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-[rgba(54,65,47,.12)] pt-4 font-sans text-[12px] leading-[1.7] text-[#6A7163]">
                Practice repositories on GitHub — DSA, SQL drills, data engineering notes and an analyst
                case-study playbook.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="relative space-y-5 border-l border-[rgba(54,65,47,.16)] pl-6 sm:pl-10">
          {journey.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 60} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-[30px] -left-[calc(1.5rem+6.5px)] block h-[13px] w-[13px] rounded-full border-2 border-[#F8F4EC] bg-[#B08968] shadow-[0_0_0_3px_rgba(176,137,104,.2)] sm:-left-[calc(2.5rem+6.5px)]"
              />
              <article className="rounded-[24px] border border-[rgba(54,65,47,.11)] bg-[#FBF8F2] p-5 shadow-[0_26px_50px_-42px_rgba(54,65,47,.45)] transition-shadow duration-300 hover:shadow-[0_30px_56px_-36px_rgba(54,65,47,.45)] sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-mono text-[10.5px] tracking-[.1em] text-[#8A6243]">{item.period}</span>
                  {i === journey.length - 1 && (
                    <span className="inline-flex h-[22px] items-center gap-1.5 rounded-full bg-[rgba(92,112,80,.12)] px-2.5 font-sans text-[8.5px] font-extrabold tracking-[.18em] text-[#3F4E37] uppercase">
                      <span className="block h-[4px] w-[4px] rounded-full bg-[#5C7050]" />
                      Latest
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-serif text-[26px] leading-[1.08] font-semibold text-[#36412F] sm:text-[30px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-sans text-[10px] font-extrabold tracking-[.16em] text-[#5C7050] uppercase sm:text-[10.5px]">
                  {item.org}
                </p>
                <p className="mt-3 font-sans text-[14px] leading-[1.72] text-[#5F6757]">{item.description}</p>
                {item.link && (
                  <Link
                    to={item.link}
                    className="group mt-4 inline-flex items-center gap-1.5 font-sans text-[10.5px] font-extrabold tracking-[.16em] text-[#8A6243] uppercase transition-colors hover:text-[#36412F]"
                  >
                    {item.linkLabel ?? 'Read the case study'}
                    <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
