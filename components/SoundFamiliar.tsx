type PainPoint = {
  id: string;
  line1: string;
  line2: string;
  position: string;
};

const painPoints: PainPoint[] = [
  {
    id: "essays",
    line1: "School application essays",
    line2: "Turn saved progress into competency-backed stories for admissions and scholarships.",
    position: "top-[32%] left-[4%] md:left-[7%]",
  },
  {
    id: "interviews",
    line1: "Interview story bank",
    line2: "Draft real-life examples from your child’s experiences for behavioral interview questions.",
    position: "bottom-[38%] right-[2%] md:right-[5%]",
  },
  {
    id: "insights",
    line1: "Competency insights",
    line2: "Get tailored development advice based on your child’s own growth history.",
    position: "top-[14%] left-[18%] md:left-[22%]",
  },
  {
    id: "memory",
    line1: "A living digital memory",
    line2: "Preserve projects, reflections, and proud moments in one organized hub.",
    position: "bottom-[12%] right-[2%] md:right-[4%]",
  },
  {
    id: "capture",
    line1: "Guided activity capture",
    line2: "Process school and club emails automatically, then guide you to log milestones.",
    position: "top-[52%] left-[6%] md:left-[10%]",
  },
];

function CornerOrnament({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      fill="none"
      className={`absolute h-2 w-2 text-white ${className}`}
      aria-hidden
    >
      <path d="M12 0H0V12" stroke="currentColor" />
    </svg>
  );
}

function PainPointCard({ point }: { point: PainPoint }) {
  return (
    <div className="relative mx-auto max-w-[340px] text-center">
      <div className="relative px-4 py-3">
        <CornerOrnament className="left-0 top-0" />
        <p className="text-lg font-semibold leading-snug tracking-tight text-white md:text-xl">
          {point.line1}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-white md:text-base">{point.line2}</p>
        <CornerOrnament className="bottom-0 right-0 rotate-180" />
      </div>
    </div>
  );
}

export function SoundFamiliar() {
  return (
    <section
      className="relative border-b border-white/10 bg-primary"
      aria-labelledby="sound-familiar-heading"
    >
      <div className="pointer-events-none z-10 flex items-center justify-center px-gutter py-14 md:sticky md:top-0 md:h-screen md:py-0">
        <h2
          id="sound-familiar-heading"
          className="bg-gradient-to-br from-white from-[20%] to-accent to-[65%] bg-clip-text text-center text-3xl font-semibold tracking-tight text-transparent md:text-5xl lg:text-6xl"
        >
          Vault? What for?
        </h2>
      </div>

      {/* Desktop: scattered scroll-reveal layout (Bima “Is This You?”) */}
      <div className="relative mx-auto hidden max-w-5xl px-gutter md:block">
        <div className="relative h-[220vh]">
          {painPoints.map((point) => (
            <div
              key={point.id}
              className={`absolute min-h-[18vh] w-full max-w-[min(340px,42vw)] ${point.position}`}
            >
              <PainPointCard point={point} />
            </div>
          ))}
          <div className="h-[45%]" aria-hidden />
        </div>
      </div>

      {/* Mobile: stacked corner-bracket statements */}
      <ul className="mx-auto max-w-md space-y-10 px-gutter pb-section md:hidden">
        {painPoints.map((point) => (
          <li key={point.id}>
            <div className="relative px-4 py-3 text-center">
              <CornerOrnament className="left-0 top-0" />
              <p className="text-lg font-semibold leading-snug text-white">{point.line1}</p>
              <p className="mt-2 text-sm leading-relaxed text-white">{point.line2}</p>
              <CornerOrnament className="bottom-0 right-0 rotate-180" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
