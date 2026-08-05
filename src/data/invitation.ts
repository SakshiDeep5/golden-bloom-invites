/**
 * Demo content for the engagement invitation template.
 *
 * NOTHING in the UI is hardcoded — every section reads from this typed
 * `invitationData` object. To wire a backend, replace `getInvitationData()`
 * with a fetch/server-function call that returns the same `InvitationData`
 * shape. No component changes are required.
 */

import heroCouple from "@/assets/hero-couple.jpg";
import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";
import story3 from "@/assets/story-3.jpg";
import story4 from "@/assets/story-4.jpg";
import story5 from "@/assets/story-5.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import venueImage from "@/assets/venue.jpg";

export type Couple = {
  brideFirstName: string;
  groomFirstName: string;
  brideFullName: string;
  groomFullName: string;
  engagementDateISO: string;
  engagementDateLabel: string;
  venueShort: string;
  tagline: string;
  description: string;
  portrait: string;
  portraitAlt: string;
};

export type StoryMilestone = {
  id: string;
  title: string;
  date: string;
  caption: string;
  body: string;
  image: string;
  alt: string;
};

export type EventItem = {
  id: string;
  icon: "sparkles" | "gem" | "cake";
  name: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
  mapsUrl: string;
};

export type FamilyMember = {
  id: string;
  name: string;
  relation: string;
  intro: string;
  photo?: string;
};

export type FamilySide = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  members: FamilyMember[];
};

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span: "tall" | "wide" | "regular";
};

export type ContactCardData = {
  id: string;
  role: string;
  name: string;
  phone: string;
  whatsapp: string;
  email?: string;
};

export type VenueData = {
  name: string;
  address: string;
  image: string;
  mapsUrl: string;
};

export type Blessing = {
  id: string;
  name: string;
  message: string;
};

export type InvitationData = {
  couple: Couple;
  welcome: {
    shlokSanskrit: string;
    shlokTransliteration: string;
    shlokMeaning: string;
    greetingPrefix: string;
    title: string;
    ctaLabel: string;
  };
  story: { eyebrow: string; title: string; intro: string; milestones: StoryMilestone[] };
  events: { eyebrow: string; title: string; intro: string; items: EventItem[] };
  family: { eyebrow: string; title: string; intro: string; sides: FamilySide[] };
  gallery: { eyebrow: string; title: string; intro: string; items: GalleryItem[] };
  countdown: { eyebrow: string; title: string; targetISO: string };
  rsvp: {
    eyebrow: string;
    title: string;
    intro: string;
    ctaLabel: string;
    thankYouTitle: string;
    thankYouMessage: string;
  };
  blessings: {
    eyebrow: string;
    title: string;
    intro: string;
    maxLength: number;
    ctaLabel: string;
    successTitle: string;
    successMessage: string;
    items: Blessing[];
  };
  contact: { eyebrow: string; title: string; intro: string; cards: ContactCardData[]; venue: VenueData };
  closing: {
    title: string;
    note: string;
    quote: string;
    quoteAuthor: string;
    image: string;
    imageAlt: string;
  };
};

const ENGAGEMENT_DATE = "2026-12-12T18:30:00+05:30";

export const invitationData: InvitationData = {
  couple: {
    brideFirstName: "Aanya",
    groomFirstName: "Vihaan",
    brideFullName: "Aanya Malhotra",
    groomFullName: "Vihaan Kapoor",
    engagementDateISO: ENGAGEMENT_DATE,
    engagementDateLabel: "Saturday, 12 December 2026",
    venueShort: "The Grand Meridian, Jaipur",
    tagline: "Two families, one promise",
    description:
      "With the blessings of our families, we invite you to witness the evening we exchange our rings — an intimate celebration of a love that grew quietly and completely.",
    portrait: heroCouple,
    portraitAlt: "Aanya and Vihaan in ivory and gold engagement attire",
  },

  welcome: {
    shlokSanskrit: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    shlokTransliteration: "Vakratunda Mahakaya Suryakoti Samaprabha",
    shlokMeaning: "May all our endeavours be free of obstacles, always.",
    greetingPrefix: "Welcome",
    title: "Engagement Ceremony",
    ctaLabel: "View Invitation",
  },

  story: {
    eyebrow: "Our Story",
    title: "How the years quietly conspired",
    intro:
      "Five small moments that were never meant to become a lifetime — and somehow did.",
    milestones: [
      {
        id: "first-meet",
        title: "First Meet",
        date: "March 2019",
        caption: "you laughed before i finished the joke",
        body:
          "A crowded coffee house in Bandra, one shared table, and a conversation that outlasted three refills.",
        image: story1,
        alt: "Aanya and Vihaan meeting for the first time at a sunlit cafe",
      },
      {
        id: "best-friends",
        title: "Best Friends",
        date: "November 2019",
        caption: "two cities, one endless phone call",
        body:
          "Long walks, longer arguments about films, and the slow realisation that home had become a person.",
        image: story2,
        alt: "The couple walking together as best friends",
      },
      {
        id: "first-date",
        title: "First Date",
        date: "February 2021",
        caption: "we finally called it what it was",
        body:
          "Candlelight, a terrible playlist, and the bravest sentence either of us had ever said out loud.",
        image: story3,
        alt: "The couple at a candlelit first date",
      },
      {
        id: "she-said-yes",
        title: "She Said Yes",
        date: "August 2025",
        caption: "yes, yes, a thousand times",
        body:
          "A rooftop at sunset, a velvet box that had waited eleven months, and a yes before the question ended.",
        image: story4,
        alt: "Vihaan proposing to Aanya on a rooftop at sunset",
      },
      {
        id: "forever-begins",
        title: "Forever Begins",
        date: "December 2026",
        caption: "and now, with all of you",
        body:
          "Two families, one evening, and the ring that turns our private story into a shared celebration.",
        image: story5,
        alt: "The couple's hands with the engagement ring",
      },
    ],
  },

  events: {
    eyebrow: "The Evening",
    title: "Three moments, one celebration",
    intro: "A short and unhurried evening — please arrive a little early.",
    items: [
      {
        id: "welcome-refreshments",
        icon: "sparkles",
        name: "Welcome & Refreshments",
        description:
          "Arrival tea, canapés and a quiet hour to greet both families before the ceremony begins.",
        date: "12 December 2026",
        time: "6:30 PM — 7:30 PM",
        venue: "Courtyard Lawn, The Grand Meridian",
        dressCode: "Indian Formal · Ivory & Pastels",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Grand+Meridian+Jaipur",
      },
      {
        id: "ring-ceremony",
        icon: "gem",
        name: "Ring Ceremony",
        description:
          "The exchange of rings, blessings from the elders, and photographs with both families.",
        date: "12 December 2026",
        time: "7:45 PM — 8:45 PM",
        venue: "Darbar Hall, The Grand Meridian",
        dressCode: "Traditional Festive · Gold Accents",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Grand+Meridian+Jaipur",
      },
      {
        id: "cake-dinner",
        icon: "cake",
        name: "Cake Cutting & Dinner",
        description:
          "Cake, toasts, music and a long celebratory dinner under the winter sky.",
        date: "12 December 2026",
        time: "9:00 PM onwards",
        venue: "Terrace Garden, The Grand Meridian",
        dressCode: "Cocktail Festive",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Grand+Meridian+Jaipur",
      },
    ],
  },

  family: {
    eyebrow: "Meet the Family",
    title: "The people behind the promise",
    intro: "Two families who have been quietly planning this evening for a very long time.",
    sides: [
      {
        id: "bride-side",
        title: "Bride's Family",
        subtitle: "The Malhotras · Jaipur",
        description:
          "A house of early risers, loud kitchens and open doors — where Aanya learned that love is best served in second helpings.",
        members: [
          {
            id: "b1",
            name: "Rajeev Malhotra",
            relation: "Father of the Bride",
            intro: "Architect, tea purist, and the calmest person in every room.",
          },
          {
            id: "b2",
            name: "Sunita Malhotra",
            relation: "Mother of the Bride",
            intro: "Classical vocalist who has hummed through every family milestone.",
          },
          {
            id: "b3",
            name: "Ira Malhotra",
            relation: "Sister of the Bride",
            intro: "Chief bridesmaid, self-appointed event manager and lifelong co-conspirator.",
          },
          {
            id: "b4",
            name: "Kamla Devi",
            relation: "Grandmother",
            intro: "Keeper of the family recipes and the sharpest wit at the table.",
          },
        ],
      },
      {
        id: "groom-side",
        title: "Groom's Family",
        subtitle: "The Kapoors · Delhi",
        description:
          "Storytellers, cricket loyalists and incurable hosts — the family that taught Vihaan to show up, always.",
        members: [
          {
            id: "g1",
            name: "Arun Kapoor",
            relation: "Father of the Groom",
            intro: "Retired naval officer with a weakness for old ghazals.",
          },
          {
            id: "g2",
            name: "Meera Kapoor",
            relation: "Mother of the Groom",
            intro: "Textile designer whose sarees have their own waiting list.",
          },
          {
            id: "g3",
            name: "Dev Kapoor",
            relation: "Brother of the Groom",
            intro: "Best man, worst dancer, and the reason the playlist exists.",
          },
          {
            id: "g4",
            name: "Prem Kapoor",
            relation: "Grandfather",
            intro: "Ninety-one years old and still the first on the dance floor.",
          },
        ],
      },
    ],
  },

  gallery: {
    eyebrow: "Memories",
    title: "Little frames of us",
    intro: "A few photographs we keep returning to.",
    items: [
      { id: "gm1", src: gallery1, alt: "Close-up of the engagement ring", caption: "The ring", span: "regular" },
      { id: "gm2", src: gallery2, alt: "Ivory and gold ceremony decor", caption: "The setting", span: "wide" },
      { id: "gm3", src: gallery3, alt: "The couple laughing together", caption: "Golden hour", span: "tall" },
      { id: "gm4", src: gallery4, alt: "Ivory and gold engagement cake", caption: "Something sweet", span: "regular" },
      { id: "gm5", src: gallery5, alt: "Portrait of the bride-to-be", caption: "The bride-to-be", span: "tall" },
      { id: "gm6", src: story5, alt: "Hands with the engagement ring and marigolds", caption: "Promise", span: "regular" },
    ],
  },

  countdown: {
    eyebrow: "Save the Date",
    title: "Engagement begins in",
    targetISO: ENGAGEMENT_DATE,
  },

  rsvp: {
    eyebrow: "RSVP",
    title: "Will you be there?",
    intro: "One click is all we need. Your presence is the only gift we're asking for.",
    ctaLabel: "Accept Invitation",
    thankYouTitle: "Thank you for saying yes",
    thankYouMessage:
      "Your seat is saved and our hearts are full. We cannot wait to celebrate this evening with you.",
  },

  blessings: {
    eyebrow: "Blessings",
    title: "Leave a word for the couple",
    intro: "Every blessing is read aloud at the family dinner the night before.",
    maxLength: 250,
    ctaLabel: "Send Blessings",
    successTitle: "Thank you!",
    successMessage: "Your blessing has been shared with Aanya & Vihaan.",
    items: [
      { id: "bl1", name: "Nikhil & Radha", message: "May your rings be the smallest promise you keep to each other. Endless love from both of us." },
      { id: "bl2", name: "Tara Shah", message: "Watching you two find each other has been the loveliest thing. Here's to a lifetime of second helpings and bad playlists." },
      { id: "bl3", name: "The Iyer Family", message: "Blessings and light on this beautiful beginning. May your home always be full of laughter." },
      { id: "bl4", name: "Ayesha Khan", message: "Aanya, you glow. Vihaan, you deserve her. Congratulations to you both from all of us." },
      { id: "bl5", name: "Colonel R. Menon", message: "A steady heart and a kind word will carry you through everything. Wishing you both a long and gentle journey." },
    ],
  },

  contact: {
    eyebrow: "Contact & Venue",
    title: "We're here to help",
    intro: "For directions, stay arrangements or anything at all — please reach out.",
    cards: [
      {
        id: "family-coordinator",
        role: "Family Coordinator",
        name: "Ira Malhotra",
        phone: "+91 98100 44210",
        whatsapp: "919810044210",
        email: "ira@example.com",
      },
      {
        id: "hotel-coordinator",
        role: "Hotel Coordinator",
        name: "Mr. Sanjay Rao",
        phone: "+91 141 402 8800",
        whatsapp: "911414028800",
        email: "events@grandmeridian.example.com",
      },
    ],
    venue: {
      name: "The Grand Meridian",
      address: "Amber Fort Road, Jalmahal, Jaipur, Rajasthan 302002",
      image: venueImage,
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Grand+Meridian+Jaipur",
    },
  },

  closing: {
    title: "Thank You",
    note:
      "For your love, your blessings and for travelling the distance to stand beside us — thank you. This evening is only complete because you are in it.",
    quote: "And suddenly all the love songs were about you.",
    quoteAuthor: "— Aanya & Vihaan",
    image: heroCouple,
    imageAlt: "Aanya and Vihaan together",
  },
};

/** Swap this for a backend call later — the shape stays identical. */
export function getInvitationData(): InvitationData {
  return invitationData;
}
