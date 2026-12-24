import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import { OpeningScene } from "@/components/invitation/OpeningScene";
import { Invitation } from "@/components/invitation/Invitation";
import { MusicProvider } from "@/components/invitation/Music";
import coverAsset from "@/assets/wedding-invitation-cover.jpg.asset.json";

// Messaging apps need a full public address for the preview image.
const SITE_URL = "https://imran-muskan-palace-invites.lovable.app";
const shareImage = `${SITE_URL}${coverAsset.url}`;
const shareDescription =
  "Together with our families, we joyfully invite you to celebrate our special day. Tap to open our wedding invitation.";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Imran & Muskan | Wedding Invitation" },
      { name: "description", content: shareDescription },
      { property: "og:title", content: "Imran & Muskan | Wedding Invitation" },
      { property: "og:description", content: shareDescription },
      { property: "og:type", content: "website" },
      { property: "og:image", content: shareImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Imran & Muskan wedding invitation" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Imran & Muskan | Wedding Invitation" },
      { name: "twitter:description", content: shareDescription },
      { name: "twitter:image", content: shareImage },
    ],
  }),
  component: WeddingExperience,
});

function WeddingExperience() {
  const [entered, setEntered] = useState(false);
  const completeOpening = useCallback(() => setEntered(true), []);

  return (
    <MusicProvider>
      <AnimatePresence mode="wait">
        {!entered ? <OpeningScene key="entrance" onComplete={completeOpening} /> : <Invitation key="invitation" />}
      </AnimatePresence>
    </MusicProvider>
  );
}
