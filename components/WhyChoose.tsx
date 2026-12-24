import { SectionHeader } from "@/components/SectionHeader";

const pillars = [
  {
    label: "ONE HUB",
    title: "Everything in one place, effortlessly searchable.",
    body: "Occudule turns scattered school and activity emails into organized schedules, key info, and to-dos—giving you one central hub to track milestones, capture progress, and showcase your child’s growth with a competency focused AI agent’s help.",
  },
  {
    label: "PRIVACY FIRST",
    title: "Your family’s data stays yours.",
    body: "Built with a privacy-first architecture, Occudule never sells your data or uses it for advertising. Your family’s information is strictly used to power the app—and nothing else without your explicit consent.",
  },
  {
    label: "BY PARENTS",
    title: "Made by parents, for parents.",
    body: "Created with deep empathy by parents raising kids in a rapidly evolving AI era—designed to help your child build lasting, real-world strengths that schools and workplaces value the most.",
  },
  {
    label: "SCHOOL READY",
    title: "Purpose-built for school & extracurriculars.",
    body: "Tailored to identify your child’s competencies through their daily school activities and extracurriculars backed by established competency frameworks.",
  },
];

export function WhyChoose() {
  return (
    <section
      id="why-occudule"
      className="section-gradient py-section"
      aria-labelledby="why-heading"
    >
      <div className="mesh-overlay opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-content px-gutter">
        <div className="mx-auto text-center">
          <SectionHeader
            label="WHY OCCUDULE"
            title="Built for busy parents. Designed for your child’s future."
            titleId="why-heading"
          />
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2">
          {pillars.map((item) => (
            <li key={item.title}>
              <article className="glass-card-hover h-full p-6 md:p-8">
                <p className="text-xs font-medium tracking-wide text-accent/80">
                  [ {item.label} ]
                </p>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-white md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{item.body}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
