import { aboutFacts, journey } from '../../data/profile';
import { Reveal } from '../Reveal';

const positions = [journey[3], journey[2]];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="band-cream relative overflow-hidden py-20 sm:py-24 lg:py-32">
      <div className="grain" aria-hidden="true" />
      <div className="relative z-[2] mx-auto grid max-w-[1600px] gap-14 px-5 sm:px-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-20 lg:px-20">
        {/* Arch monogram */}
        <Reveal className="relative mx-auto w-full max-w-[360px] self-start lg:max-w-[420px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[32px] border border-[rgba(54,65,47,.14)] bg-[radial-gradient(120%_90%_at_50%_0%,#fbf8f2_0%,#e6ebde_45%,#c9d4bc_100%)] shadow-[0_44px_80px_-48px_rgba(54,65,47,.55)]">
            <img
              src="/art/leaf-shadows.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -left-10 w-[420px] max-w-none opacity-60"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-t-full rounded-b-[24px] border border-[rgba(54,65,47,.16)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-t-full rounded-b-[20px] border border-dashed border-[rgba(54,65,47,.14)]"
            />

            <div className="relative flex h-full flex-col items-center justify-center px-8 pt-14 pb-10 text-center">
              <span className="grid h-[168px] w-[168px] place-items-center rounded-full border border-[rgba(54,65,47,.16)] bg-[rgba(251,248,242,.72)] shadow-[inset_0_0_0_10px_rgba(140,154,123,.14)] sm:h-[190px] sm:w-[190px]">
                <span className="font-serif text-[112px] leading-none font-medium tracking-[-.03em] text-[#36412F] sm:text-[128px]">
                  L<span className="text-[#B08968] italic">.</span>
                </span>
              </span>
              <p className="mt-7 font-serif text-[30px] leading-none font-medium text-[#36412F] sm:text-[34px]">
                Lakhanpal
              </p>
              <p className="mt-3 font-sans text-[9.5px] font-extrabold tracking-[.26em] text-[#5C7050] uppercase">
                Pipelines · Analytics · Decisions
              </p>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-center border-t border-[rgba(54,65,47,.12)] bg-[rgba(251,248,242,.62)] px-6 py-3.5 font-sans text-[9px] font-extrabold tracking-[.22em] text-[#58624F] uppercase backdrop-blur-sm">
              <span>Punjab · India</span>
            </div>

          </div>

          <div className="absolute -right-2 -bottom-5 z-10 flex items-center gap-3 rounded-full border border-[rgba(54,65,47,.14)] bg-[#FBF8F2] px-4 py-2.5 shadow-[0_24px_44px_-24px_rgba(54,65,47,.5)] sm:-right-5 sm:px-5 sm:py-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#6E8162] to-[#4E6044] font-serif text-[18px] leading-none font-semibold text-[#F8F4EC]">
              L
            </span>
            <span className="flex flex-col">
              <span className="font-sans text-[9px] font-extrabold tracking-[.2em] whitespace-nowrap text-[#5C7050] uppercase">
                B.Tech CSE · 2027
              </span>
              <span className="mt-0.5 font-serif text-[19px] leading-none font-semibold whitespace-nowrap text-[#36412F]">
                CGPA 7.8 <span className="font-medium text-[#8A6243] italic">/ 10</span>
              </span>
            </span>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="eyebrow">About — 01</p>
            <h2
              id="about-title"
              className="mt-4 font-serif text-[clamp(2.6rem,6.4vw,3.6rem)] leading-[.96] font-medium tracking-[-.018em] text-[#36412F] lg:text-[76px]"
            >
              Quiet systems,
              <br />
              <em className="text-clay-grad font-medium italic">clear</em> decisions.
            </h2>
          </Reveal>

          <Reveal delay={80} className="mt-7 space-y-4 font-sans text-[15px] leading-[1.8] text-[#5F6757] sm:text-[15.5px] lg:max-w-[660px]">
            <p>
              I&rsquo;m Lakhanpal — a B.Tech Computer Science student at GNA University, Phagwara. I build the
              unglamorous part of data: ingestion, modelling, validation and orchestration that make everything
              downstream trustworthy.
            </p>
            <p>
              The work sits on both sides of the pipeline. On the engineering side: Kafka and Debezium streams,
              Azure lakehouses with Delta Lake, and CDC into object storage. On the analytics side: SQL analysis,
              DAX measures and Power BI or Streamlit dashboards that turn numbers into decisions.
            </p>
            <p>
              My flagship project, <strong className="font-bold text-[#36412F]">Banking CDC Pipeline</strong>, brings both
              together — fraud scoring, AML rules and a Bronze–Silver–Gold data lake behind one analyst workspace.
              I&rsquo;m looking for data engineering and analytics internships where I can keep learning from people
              who ship at scale.
            </p>
          </Reveal>

          <Reveal delay={140} className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-[rgba(54,65,47,.14)] bg-[rgba(54,65,47,.12)]">
            {aboutFacts.map((f) => (
              <div key={f.label} className="bg-[#FBF8F2] px-4 py-4 sm:px-5 sm:py-5">
                <p className="font-sans text-[9px] font-extrabold tracking-[.22em] text-[#6A7163] uppercase">
                  {f.label}
                </p>
                <p className="mt-1.5 font-serif text-[20px] leading-[1.15] font-semibold text-[#36412F] sm:text-[23px]">
                  {f.value}
                </p>
              </div>
            ))}
          </Reveal>

          <div className="mt-9">
            <Reveal>
              <p className="font-sans text-[9.5px] font-extrabold tracking-[.24em] text-[#8A6243] uppercase">
                Positions of responsibility
              </p>
            </Reveal>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {positions.map((p, i) => (
                <Reveal
                  key={p.title}
                  delay={i * 90}
                  className="group relative flex flex-col rounded-[24px] border border-[rgba(54,65,47,.11)] bg-[#FBF8F2] p-5 transition-shadow duration-300 hover:shadow-[0_28px_50px_-36px_rgba(54,65,47,.45)] sm:p-6"
                >
                  <span className="font-mono text-[10px] tracking-[.12em] text-[#8A6243]">{p.period}</span>
                  <h3 className="mt-2 font-serif text-[26px] leading-[1.05] font-semibold text-[#36412F]">
                    {p.title}
                  </h3>
                  <p className="mt-1 font-sans text-[10.5px] font-extrabold tracking-[.16em] text-[#5C7050] uppercase">
                    {p.org}
                  </p>
                  <p className="mt-3 font-sans text-[13.5px] leading-[1.7] text-[#5F6757]">{p.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
