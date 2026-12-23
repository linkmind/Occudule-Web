"use client";

import { PhoneDemoCarousel } from "@/components/PhoneDemoCarousel";

const GMAIL_DEMO_IMAGES = [
  {
    src: "/how-it-works/gmail-demo/1.png",
    alt: "Gmail setup demo step 1 — create an Occudule account",
  },
  {
    src: "/how-it-works/gmail-demo/2.png",
    alt: "Gmail setup demo step 2 — set up the family profile",
  },
  {
    src: "/how-it-works/gmail-demo/3.png",
    alt: "Gmail setup demo step 3 — copy the unique Occudule forwarding address",
  },
  {
    src: "/how-it-works/gmail-demo/4.png",
    alt: "Gmail setup demo step 4 — connect the Gmail account",
  },
  {
    src: "/how-it-works/gmail-demo/5.png",
    alt: "Gmail setup demo step 5 — add the forwarding address to contacts",
  },
  {
    src: "/how-it-works/gmail-demo/6.png",
    alt: "Gmail setup demo step 6 — confirm adding the address to Google Contacts",
  },
] as const;

type GmailSetupDemoProps = {
  layout?: "compact" | "full";
  title?: string;
  body?: string;
  previewOnly?: boolean;
};

export function GmailSetupDemo({
  layout = "compact",
  title,
  body,
  previewOnly = false,
}: GmailSetupDemoProps) {
  return (
    <PhoneDemoCarousel
      images={GMAIL_DEMO_IMAGES}
      dialogTitle="Gmail setup demo"
      dialogLabel="For Gmail users"
      triggerAriaLabel="Open Gmail setup demo"
      layout={layout}
      title={title}
      body={body}
      previewOnly={previewOnly}
      triggerAccent={previewOnly ? undefined : "For Gmail users"}
      triggerHeading={previewOnly ? undefined : "View setup demo"}
      triggerHint={
        previewOnly ? undefined : "6-step walkthrough — click to open the interactive demo"
      }
    />
  );
}
