"use client";

import { PhoneDemoCarousel } from "@/components/PhoneDemoCarousel";

const GROWTH_STORIES_DEMO_IMAGES = [
  {
    src: "/how-it-works/capture_your_child_growth_stories/1.png",
    alt: "Growth stories demo step 1 — open an event from the calendar",
  },
  {
    src: "/how-it-works/capture_your_child_growth_stories/2.png",
    alt: "Growth stories demo step 2 — choose a Journey option",
  },
  {
    src: "/how-it-works/capture_your_child_growth_stories/3.png",
    alt: "Growth stories demo step 3 — describe the moment in chat",
  },
  {
    src: "/how-it-works/capture_your_child_growth_stories/4.png",
    alt: "Growth stories demo step 4 — review Occudule’s guided prompt",
  },
  {
    src: "/how-it-works/capture_your_child_growth_stories/5.png",
    alt: "Growth stories demo step 5 — save the moment as a Progress card",
  },
  {
    src: "/how-it-works/capture_your_child_growth_stories/6.png",
    alt: "Growth stories demo step 6 — see the saved story in Journey",
  },
  {
    src: "/how-it-works/capture_your_child_growth_stories/7.png",
    alt: "Growth stories demo step 7 — open the saved Progress card",
  },
] as const;

type GrowthStoriesDemoProps = {
  previewOnly?: boolean;
};

export function GrowthStoriesDemo({ previewOnly = false }: GrowthStoriesDemoProps) {
  return (
    <PhoneDemoCarousel
      images={GROWTH_STORIES_DEMO_IMAGES}
      dialogTitle="Growth stories demo"
      triggerAriaLabel="Open growth stories demo"
      previewOnly={previewOnly}
      triggerAccent={previewOnly ? undefined : "Growth stories"}
      triggerHeading={previewOnly ? undefined : "View growth stories demo"}
      triggerHint={
        previewOnly ? undefined : "7-step walkthrough — click to open the interactive demo"
      }
    />
  );
}
