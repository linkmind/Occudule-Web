"use client";

import { PhoneDemoCarousel } from "@/components/PhoneDemoCarousel";

const PROCESSING_DEMO_IMAGES = [
  {
    src: "/how-it-works/intelligent-processing/7.png",
    alt: "Intelligent processing demo step 1 — review event and info confirmations",
  },
  {
    src: "/how-it-works/intelligent-processing/8.png",
    alt: "Intelligent processing demo step 2 — confirm the extracted event details",
  },
  {
    src: "/how-it-works/intelligent-processing/9.png",
    alt: "Intelligent processing demo step 3 — open the saved event card",
  },
  {
    src: "/how-it-works/intelligent-processing/10.png",
    alt: "Intelligent processing demo step 4 — review the extracted to-dos",
  },
] as const;

type ProcessingDemoProps = {
  previewOnly?: boolean;
};

export function ProcessingDemo({ previewOnly = false }: ProcessingDemoProps) {
  return (
    <PhoneDemoCarousel
      images={PROCESSING_DEMO_IMAGES}
      dialogTitle="Intelligent processing demo"
      triggerAriaLabel="Open intelligent processing demo"
      previewOnly={previewOnly}
      triggerAccent={previewOnly ? undefined : "Intelligent processing"}
      triggerHeading={previewOnly ? undefined : "View processing demo"}
      triggerHint={
        previewOnly ? undefined : "4-step walkthrough — click to open the interactive demo"
      }
    />
  );
}
