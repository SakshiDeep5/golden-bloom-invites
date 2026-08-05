import { lazy, Suspense, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getInvitationData } from "@/data/invitation";
import { useGuestName } from "@/hooks/useGuestName";
import { useLenis } from "@/hooks/useLenis";
import { WelcomeSection } from "@/components/sections/WelcomeSection";
import { HeroSection } from "@/components/sections/HeroSection";

const OpeningAnimation = lazy(() =>
  import("@/components/sections/OpeningAnimation").then((m) => ({ default: m.OpeningAnimation })),
);
const StorySection = lazy(() =>
  import("@/components/sections/StorySection").then((m) => ({ default: m.StorySection })),
);
const EventsSection = lazy(() =>
  import("@/components/sections/EventsSection").then((m) => ({ default: m.EventsSection })),
);
const FamilySection = lazy(() =>
  import("@/components/sections/FamilySection").then((m) => ({ default: m.FamilySection })),
);
const GallerySection = lazy(() =>
  import("@/components/sections/GallerySection").then((m) => ({ default: m.GallerySection })),
);
const CountdownSection = lazy(() =>
  import("@/components/sections/CountdownSection").then((m) => ({ default: m.CountdownSection })),
);
const RsvpSection = lazy(() =>
  import("@/components/sections/RsvpSection").then((m) => ({ default: m.RsvpSection })),
);
const BlessingsSection = lazy(() =>
  import("@/components/sections/BlessingsSection").then((m) => ({ default: m.BlessingsSection })),
);
const ContactVenueSection = lazy(() =>
  import("@/components/sections/ContactVenueSection").then((m) => ({
    default: m.ContactVenueSection,
  })),
);
const ThankYouSection = lazy(() =>
  import("@/components/sections/ThankYouSection").then((m) => ({ default: m.ThankYouSection })),
);

const data = getInvitationData();
const title = `${data.couple.brideFirstName} & ${data.couple.groomFirstName} · Engagement Invitation`;
const description = `Join us as ${data.couple.brideFullName} and ${data.couple.groomFullName} exchange rings on ${data.couple.engagementDateLabel} at ${data.couple.venueShort}.`;

export const Route = createFileRoute("/")({
  component: InvitationPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Event",
          name: title,
          startDate: data.couple.engagementDateISO,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          description,
          location: {
            "@type": "Place",
            name: data.contact.venue.name,
            address: data.contact.venue.address,
          },
        }),
      },
    ],
  }),
});

function InvitationPage() {
  const guestName = useGuestName();
  const [introDone, setIntroDone] = useState(false);

  useLenis(introDone);

  useEffect(() => {
    if (!introDone) {
      document.body.style.overflow = "hidden";
      return;
    }
    document.body.style.overflow = "";
  }, [introDone]);

  return (
    <>
      {!introDone ? (
        <Suspense fallback={<div className="fixed inset-0 z-[100] bg-[color:var(--charcoal)]" />}>
          <OpeningAnimation onComplete={() => setIntroDone(true)} />
        </Suspense>
      ) : null}

      <main className="relative">
        <WelcomeSection data={data} guestName={guestName} />
        <HeroSection data={data} />
        <Suspense fallback={<SectionFallback />}>
          <StorySection data={data} />
          <EventsSection data={data} />
          <FamilySection data={data} />
          <GallerySection data={data} />
          <CountdownSection data={data} />
          <RsvpSection data={data} />
          <BlessingsSection data={data} />
          <ContactVenueSection data={data} />
          <ThankYouSection data={data} />
        </Suspense>
      </main>
    </>
  );
}

function SectionFallback() {
  return <div className="h-[60vh] w-full bg-background" aria-hidden="true" />;
}
