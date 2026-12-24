"use client";

import { PhoneDemoCarousel } from "@/components/PhoneDemoCarousel";

const FEEDBACK_DEMO_IMAGES = [
  {
    src: "/how-it-works/gather_360-degreee_feedback/1.png",
    alt: "360-degree feedback demo step 1 — open Journey to start a personal growth analysis",
  },
  {
    src: "/how-it-works/gather_360-degreee_feedback/2.png",
    alt: "360-degree feedback demo step 2 — collect feedback for the analysis",
  },
  {
    src: "/how-it-works/gather_360-degreee_feedback/3.png",
    alt: "360-degree feedback demo step 3 — invite a coach to share feedback",
  },
  {
    src: "/how-it-works/gather_360-degreee_feedback/4.png",
    alt: "360-degree feedback demo step 4 — coach completes the feedback form",
  },
  {
    src: "/how-it-works/gather_360-degreee_feedback/5.png",
    alt: "360-degree feedback demo step 5 — pick traits that describe the child",
  },
  {
    src: "/how-it-works/gather_360-degreee_feedback/7.png",
    alt: "360-degree feedback demo step 6 — review feedback from others, self, and parent",
  },
  {
    src: "/how-it-works/gather_360-degreee_feedback/8.png",
    alt: "360-degree feedback demo step 7 — view the Johari Window analysis",
  },
  {
    src: "/how-it-works/gather_360-degreee_feedback/9.png",
    alt: "360-degree feedback demo step 8 — read growth strategies from the analysis",
  },
] as const;

type FeedbackDemoProps = {
  previewOnly?: boolean;
};

export function FeedbackDemo({ previewOnly = false }: FeedbackDemoProps) {
  return (
    <PhoneDemoCarousel
      images={FEEDBACK_DEMO_IMAGES}
      dialogTitle="360-degree feedback demo"
      triggerAriaLabel="Open 360-degree feedback demo"
      previewOnly={previewOnly}
      triggerAccent={previewOnly ? undefined : "360-degree feedback"}
      triggerHeading={previewOnly ? undefined : "View feedback demo"}
      triggerHint={
        previewOnly ? undefined : "8-step walkthrough — click to open the interactive demo"
      }
    />
  );
}
