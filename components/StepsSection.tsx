import type { ReactNode } from "react";
import { FeedbackDemo } from "@/components/FeedbackDemo";
import { GmailSetupDemo } from "@/components/GmailSetupDemo";
import { GrowthStoriesDemo } from "@/components/GrowthStoriesDemo";
import { ProcessingDemo } from "@/components/ProcessingDemo";
import { SectionHeader } from "@/components/SectionHeader";
import { VaultDemo } from "@/components/VaultDemo";

/**
 * Step 01 shows the Gmail demo carousel from `public/how-it-works/gmail-demo/`.
 * Step 02 shows the processing demo carousel from `public/how-it-works/intelligent-processing/`.
 * Step 03 shows the growth stories demo carousel from `public/how-it-works/capture_your_child_growth_stories/`.
 * Step 04 shows the feedback demo carousel from `public/how-it-works/gather_360-degreee_feedback/`.
 * Step 05 shows the vault demo carousel from `public/how-it-works/put_your_vault_to_work/`.
 */
type Step = {
  step: string;
  title: string;
  body: string;
};

const steps: Step[] = [
  {
    step: "01",
    title: "Forward your child-related emails.",
    body: "Works with Gmail and Microsoft accounts (Outlook, Live, MSN, and Hotmail). Save your unique Occudule forwarding address to your contacts and send school or activity emails with a single tap.",
  },
  {
    step: "02",
    title: "Review and confirm structured cards.",
    body: "Occudule strips out email clutter, summarizes key details, and organizes them into clean Events (time-sensitive schedules), Info (reference material), and ready-to-use To-Dos.",
  },
  {
    step: "03",
    title: "Capture your child’s growth stories.",
    body: "Occudule scans your calendar and to-do list to spot moments where key competencies shine—sending timely nudges with guided probe questions.\nAlready have a moment in mind? Open any event or to-do to log the story directly in your Journey section.",
  },
  {
    step: "04",
    title: "Gather 360-degree feedback.",
    body: "Invite coaches, instructors, or teammates to share their perspective. Occudule combines outside feedback, your observations, and your child’s self-assessment using the Johari Window framework to map hidden strengths and blind spots.",
  },
  {
    step: "05",
    title: "Put your vault to work whenever you need it.",
    body: "Turn your child’s accumulated milestones and competency insights into tailored school application essays, interview prep answers, personalized growth advice, and a lasting personal memory hub.",
  },
];

function StepDemoPanel({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-[280px] w-full items-center justify-center overflow-hidden bg-[#050d18] px-4 py-6 sm:w-[42%] sm:shrink-0 sm:self-stretch sm:border-l sm:border-white/10">
      <div
        className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />
      <div className="relative">{children}</div>
    </div>
  );
}

export function StepsSection() {
  return (
    <section
      id="how-it-works"
      className="section-gradient py-section"
      aria-labelledby="steps-heading"
    >
      <div className="relative mx-auto max-w-content px-gutter">
        <div className="md:sticky md:top-0 md:z-10 md:flex md:h-[40vh] md:items-center md:justify-center md:py-8">
          <div className="mx-auto text-center">
            <SectionHeader
              label="HOW IT WORKS"
              title="Five simple steps from inbox clutter to future-ready stories."
              titleId="steps-heading"
            />
          </div>
        </div>

        <ol className="relative mt-8 space-y-6 md:mt-0 md:space-y-8">
          {steps.map((step) => (
            <li key={step.step}>
              <article className="glass-card flex flex-col overflow-hidden sm:flex-row">
                <div className="flex flex-1 flex-col justify-center border-b border-white/10 p-6 sm:border-b-0 md:p-8">
                  <p className="whitespace-nowrap text-xs font-medium tracking-wide text-white/45">
                    {`[${step.step}]`}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-white md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-white/55 md:text-base">
                    {step.body}
                  </p>
                </div>
                {step.step === "01" ? (
                  <StepDemoPanel>
                    <GmailSetupDemo previewOnly />
                  </StepDemoPanel>
                ) : step.step === "02" ? (
                  <StepDemoPanel>
                    <ProcessingDemo previewOnly />
                  </StepDemoPanel>
                ) : step.step === "03" ? (
                  <StepDemoPanel>
                    <GrowthStoriesDemo previewOnly />
                  </StepDemoPanel>
                ) : step.step === "04" ? (
                  <StepDemoPanel>
                    <FeedbackDemo previewOnly />
                  </StepDemoPanel>
                ) : (
                  <StepDemoPanel>
                    <VaultDemo previewOnly />
                  </StepDemoPanel>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
