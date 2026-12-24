"use client";

import { PhoneDemoCarousel } from "@/components/PhoneDemoCarousel";

const VAULT_DEMO_IMAGES = [
  {
    src: "/how-it-works/put_your_vault_to_work/1.png",
    alt: "School application essay demo step 1 — enter school application details",
  },
  {
    src: "/how-it-works/put_your_vault_to_work/2.png",
    alt: "School application essay demo step 2 — review the school research report",
  },
  {
    src: "/how-it-works/put_your_vault_to_work/3.png",
    alt: "School application essay demo step 3 — create or view the application essay",
  },
  {
    src: "/how-it-works/put_your_vault_to_work/4.png",
    alt: "School application essay demo step 4 — read the generated application essay",
  },
  {
    src: "/how-it-works/put_your_vault_to_work/5.png",
    alt: "School application essay demo step 5 — copy the essay and finish",
  },
] as const;

type VaultDemoProps = {
  previewOnly?: boolean;
};

export function VaultDemo({ previewOnly = false }: VaultDemoProps) {
  return (
    <PhoneDemoCarousel
      images={VAULT_DEMO_IMAGES}
      dialogTitle="School application essay demo"
      triggerAriaLabel="Open school application essay demo"
      previewOnly={previewOnly}
      triggerAccent={previewOnly ? undefined : "Vault"}
      triggerHeading={previewOnly ? undefined : "View school application essay demo"}
      triggerHint={
        previewOnly ? undefined : "5-step walkthrough — click to open the interactive demo"
      }
    />
  );
}
