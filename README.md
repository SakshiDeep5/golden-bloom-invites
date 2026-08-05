# Golden Bloom Invites

Project Overview

Build a luxury, premium, cinematic Engagement Invitation Website Template for Indian engagement ceremonies. This is not a wedding invitation website. The experience should feel like opening a handcrafted luxury invitation combined with a cinematic storytelling website.

The website will later be integrated with an existing backend dashboard. During development, use demo data, but every piece of content must be dynamic and easily replaceable through backend integration. Do not hardcode any business-specific content.

The design should feel elegant, romantic, editorial, timeless, and premium rather than flashy or overly decorative.

Tech Stack

 React + TypeScript + Vite

 Tailwind CSS

 Framer Motion

 GSAP

 Lenis Smooth Scroll

 shadcn/ui

 Lucide Icons

Create reusable components with clean architecture.

Design Philosophy

The UI should feel inspired by:

 Luxury jewelry brands

 Vogue editorial layouts

 Pinterest premium engagement inspiration

 Handcrafted invitation cards

Avoid template-like designs.

Each section should have a unique layout while maintaining a consistent design language.

Color Palette

Background: #F8F5EF

Secondary Background: #F2ECE2

Cards: #FFFCF8

Primary Gold: #C6A15B

Hover Gold: #A97C33

Headings: #3F3125

Body Text: #6F6255

Borders: #D9C39A

Use gold only as an accent.

Avoid bright colors.

Typography

Headings

Playfair Display or Cormorant Garamond

Body

Poppins or Inter

Large editorial typography.

Generous spacing.

Components

Use reusable components throughout the project.

Examples:

 PremiumButton

 SectionHeader

 HeroSection

 StoryTimeline

 EventCard

 FamilyCard

 GalleryCard

 CountdownCard

 RSVPCard

 BlessingCard

 ContactCard

 VenueCard

 Modal

 Carousel

 Lightbox

Animations

Use premium cinematic animations.

Libraries

 Framer Motion

 GSAP

Animation Style

 Fade

 Scale

 Blur Reveal

 Parallax

 Floating Elements

 Soft Glow

 Smooth Scroll

 Stagger Animation

Avoid bounce and flashy effects.

Target 60 FPS.

Website Sections

Build the website in the following order.

1. Opening Animation

Create a cinematic Ring Ceremony Reveal.

Sequence:

 Matte black background

 Floating champagne-gold particles

 Small golden spark appears

 Spark transforms into a premium diamond engagement ring

 Second ring enters

 Both rings orbit each other

 Rings interlock

 Warm golden light expands

 Smooth transition into Welcome section

Duration:

6–7 seconds

Add an optional Skip Intro button.
Cinematic luxury engagement opening inspired by premium jewelry advertisements. Begin with a matte charcoal-black background featuring floating champagne-gold dust particles and a soft volumetric light beam. Reveal a photorealistic diamond engagement ring emerging from the light with realistic metallic reflections and subtle diamond sparkles. Introduce a second matching ring from the opposite side along a graceful curved path. The rings slowly orbit each other while the camera gently zooms in. As they interlock, emit a warm golden pulse, elegant glitter particles, and reveal a delicate floral mandala behind them. The rings then move toward the top center while a golden bloom expands across the screen, transitioning seamlessly into a warm ivory invitation background where the Welcome card fades in from below. Use GSAP for the cinematic timeline and Framer Motion for page transitions. Keep the sequence between 6–7 seconds, maintain 60 FPS, and ensure the animation feels like a luxury jewelry commercial rather than a generic website intro.

2. Welcome Section

Create a luxury floating invitation card.

Include:

 Warm ivory paper texture background

 Floral corner decorations

 Elegant Lord Ganesha illustration

 Sanskrit Ganesha Shlok

 Personalized greeting using {Guest-Name}

 "Happy Engagement"

 Couple names

 Engagement date

 Venue

 Premium "View Invitation" button

Clicking the button should smoothly scroll to the Hero section.

3. Hero Section

Create a premium editorial hero.

Desktop:

Split layout.

Left:

 Couple Names

 Engagement Date

 Venue

 Short Description

 View Events Button

Right:

Large premium couple portrait.

Add:

 Floating floral SVGs

 Soft gradients

 Parallax movement

 Fade-up animation

Mobile:

Image first.

Text below.

4. Our Story

Create a Pinterest-inspired scrapbook timeline.

Story milestones:

 First Meet

 Best Friends

 First Date

 She Said Yes

 Forever Begins

Design:

 Torn paper effect

 Polaroid photos

 Connecting timeline

 Handwritten captions

Clicking any image opens a fullscreen lightbox with carousel navigation.

Desktop:

Alternating timeline.

Mobile:

Single-column vertical timeline.

5. Events

Display three event cards inside a premium centered carousel.

Cards:

 Welcome & Refreshments

 Ring Ceremony

 Cake Cutting & Dinner Celebration

Each card contains:

 Icon

 Event Name

 Description

 Date

 Time

 Venue

 Dress Code

 View Location button

Clicking View Location opens Google Maps.

Cards use glassmorphism with premium hover animations.

6. Meet the Family

Display two large cards.

Bride Side Family

Groom Side Family

Each card contains:

 Family title

 Short description

 View Members button

Clicking View Members opens an elegant modal containing:

 Member photo

 Name

 Relationship

 Small introduction

7. Memories Gallery

Create a luxury gallery.

Layout:

Pinterest-style masonry grid.

Features:

 Hover zoom

 Soft glow

 Lightbox

 Carousel navigation

 Swipe support

Use premium AI-generated engagement images.

8. Countdown

Display a live countdown.

Show:

 Days

 Hours

 Minutes

 Seconds

Glass cards

Floating particles

Live update every second.

9. RSVP

Keep this section minimal.

Display:

One premium button.

"Accept Invitation"

Clicking it opens a luxury Thank You modal.

Include:

 Heart animation

 Confetti

 Appreciation message

 Soft glow

10. Blessings

Create a blessing wall.

Form:

Guest Name

Blessing

Maximum 250 characters

Send Blessings button

After submission:

Show success popup.

Below:

Display blessing messages inside an auto-scrolling carousel.

11. Contact & Venue

Display:

Two contact cards.

Card 1

Family Coordinator

Card 2

Hotel Coordinator

Each card:

 Name

 Phone

 WhatsApp

 Email (optional)

Below:

Venue card.

Contains:

 Venue image

 Address

 Google Maps button

12. Thank You

Create an elegant ending screen.

Include:

 Large couple photo

 Thank You title

 Couple names

 Engagement date

 Short thank-you note

 Romantic quote

 Floating petals

No additional CTA.

The website ends here.

Backend Integration

Initially use demo data.

Later every field must become dynamic.

Support:

 Couple information

 Story

 Events

 Family

 Gallery

 Countdown

 Contacts

 Venue

 Blessings

 RSVP

 Guest List

Guest Personalization

Support guest-wise personalization.

Use:

{Guest-Name}

Example:

Welcome, {Guest-Name}

If guest name is unavailable:

Display:

Welcome, Dear Guest

Performance
Responsive to all devices: Mobile, tablet, & Desktop

Target Lighthouse Score

Performance >95

Accessibility >95

Best Practices >95

SEO >95

Use:

 Lazy Loading

 Code Splitting

 WebP Images

 GPU Animations

Final Instruction

This is a premium commercial template, not a simple landing page. Every section should have its own identity while maintaining a cohesive luxury design language. Focus on refined typography, generous whitespace, subtle animations, and reusable React components. Avoid generic templates, repetitive layouts, and placeholder styling. Build the project so it is production-ready and easily integrable with a backend CMS.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c4750182-a641-41e2-9c99-58e9fc1c3988).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
