import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Lakhanpal';
  }, []);

  return (
    <main id="main" className="band-cream relative flex min-h-[100svh] flex-col overflow-hidden pt-[72px] lg:pt-[92px]">
      <img
        src="/art/leaf-shadows.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-20 hidden w-[720px] max-w-none opacity-55 select-none sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-180px] bottom-[-200px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(140,154,123,.3),rgba(140,154,123,0)_70%)]"
      />
      <div className="grain" aria-hidden="true" />

      <div className="relative z-[2] mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
        <p className="eyebrow eyebrow-md">Error — 404</p>
        <p
          aria-hidden="true"
          className="text-olive-grad mt-4 font-serif text-[clamp(7rem,26vw,13rem)] leading-[.82] font-medium tracking-[-.03em]"
        >
          4<span className="text-clay-grad italic">0</span>4
        </p>
        <h1 className="mt-6 font-serif text-[clamp(2.2rem,8vw,2.9rem)] leading-[1.05] font-medium tracking-[-.015em] text-[#36412F] lg:text-[46px]">
          This page hasn&rsquo;t been <em className="text-clay-grad font-medium italic">ingested</em> yet.
        </h1>
        <p className="mt-4 max-w-[480px] font-sans text-[15px] leading-[1.8] text-[#5F6757]">
          The address you followed doesn&rsquo;t exist — or it was moved during a pipeline refactor. Let&rsquo;s get
          you back to solid ground.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link to="/" className="btn btn-olive">
            Back to home
            <ArrowRight size={16} />
          </Link>
          <Link to="/#work" className="btn btn-ghost">
            View selected work
          </Link>
        </div>
      </div>
    </main>
  );
}
