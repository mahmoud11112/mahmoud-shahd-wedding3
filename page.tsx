"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const EnvelopeScene = dynamic(() => import("./components/EnvelopeScene"), { ssr: false });
const Navigation = dynamic(() => import("./components/Navigation"), { ssr: false });
const MusicButton = dynamic(() => import("./components/MusicButton"), { ssr: false });
const HeroSection = dynamic(() => import("./components/HeroSection"), { ssr: false });
const CountdownSection = dynamic(() => import("./components/CountdownSection"), { ssr: false });
const VenueSection = dynamic(() => import("./components/VenueSection"), { ssr: false });
const TimelineSection = dynamic(() => import("./components/TimelineSection"), { ssr: false });
const GallerySection = dynamic(() => import("./components/GallerySection"), { ssr: false });
const DressCodeSection = dynamic(() => import("./components/DressCodeSection"), { ssr: false });
const RsvpSection = dynamic(() => import("./components/RsvpSection"), { ssr: false });
const Footer = dynamic(() => import("./components/Footer"), { ssr: false });

export default function Home() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  return (
    <main>
      {!envelopeOpened && (
        <EnvelopeScene onOpen={() => setEnvelopeOpened(true)} />
      )}

      {envelopeOpened && (
        <>
          <Navigation />
          <MusicButton />
          <HeroSection />
          <CountdownSection />
          <VenueSection />
          <TimelineSection />
          <GallerySection />
          <DressCodeSection />
          <RsvpSection />
          <Footer />
        </>
      )}
    </main>
  );
}
