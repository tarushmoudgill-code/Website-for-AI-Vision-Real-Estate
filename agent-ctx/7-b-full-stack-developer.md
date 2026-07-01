# Task 7-b — full-stack-developer

Built 7 public pages for the AI Homes SPA: About, Services, ServiceDetail,
Pricing, FAQ, Contact, Testimonials.

## Work record

- Read `worklog.md` (Task 1-6 foundation) and inspected existing stores
  (`@/store/router`), shared components (`SectionHeading`, `StarRating`,
  `PropertyCard`), `@/lib/constants` (SERVICES, FAQS, STATS, BUSINESS, SOCIAL),
  `@/lib/types`, and the public API routes (`/api/agents`, `/api/services`,
  `/api/services/[slug]`, `/api/testimonials`, `/api/leads`, `/api/contacts`).
- Created the 7 page files under `src/components/public/pages/`, all
  `"use client"`, all using the established design language (pine green
  primary, champagne gold accent, Playfair serif headings, `container-tight`,
  `py-16 sm:py-24` sections, `next/image` with `fill` + `object-cover`, lucide
  icons, sonner toast, `useRouter(s => s.navigate)` for hash routing).
- Followed the data-fetching pattern: plain `fetch` + `useEffect` + `useState`
  with `<Skeleton>` loading states. No TanStack Query, no `any` types.
- All forms (appraisal, contact, leave-a-review, list-property) post to the
  matching API route and show sonner toasts on success/failure.
- Fixed the only lint error in my files (`react-hooks/set-state-in-effect` in
  `service-detail-page.tsx`) by switching to the React-recommended
  "adjust state during render using a prev-prop tracker" pattern instead of
  calling `setState` synchronously inside the effect body.

## Files created

1. `src/components/public/pages/about-page.tsx` — `AboutPage`
   - Hero with company story (founded 2010, $2.4B+ sold, 1800+ families, 15 yrs)
   - Mission card (gold-accent border on cream bg)
   - Stats band (STATS constant)
   - Team grid (fetch `/api/agents`, 3-col cards w/ photo, specialisations,
     suburbs, "View Profile" → `agent/${id}`), skeleton loading
   - Certifications list (6 items, checkmark icons)
   - Service area coverage (Bondi, Mosman, etc. + "across Sydney metro" badge)
   - Community involvement (3 cards: surf lifesaving, food drives, Red Cross)
   - CTA band + AppraisalDialog (POST `/api/leads` type APPRAISAL)

2. `src/components/public/pages/services-page.tsx` — `ServicesPage`
   - Hero "Our Services"
   - Category filter (All / Selling / Buying / Renting / Investing / Valuation)
   - 7 service cards from SERVICES constant, lucide icon mapping object
   - "Not sure which service?" CTA → contact / faq
   - CTA band

3. `src/components/public/pages/service-detail-page.tsx` — `ServiceDetailPage({ slug })`
   - Fetch `/api/services/${slug}`, fallback to SERVICES constant on failure,
     not-found message if missing, loading skeleton
   - Hero (category eyebrow, title, tagline, lucide icon)
   - Description, "Our Process" vertical timeline w/ gold connectors & numbered
     nodes, "What's Included" checklist grid, "Fees & Pricing" gold-accent card
   - Sticky sidebar CTA (Get started → contact, Book free appraisal → dialog)
   - Related services grid (3 cards)
   - AppraisalDialog (POST `/api/leads` type APPRAISAL)

4. `src/components/public/pages/pricing-page.tsx` — `PricingPage`
   - Hero "Transparent Pricing & Fees"
   - Note banner ("Final fees may vary…")
   - 7 curated pricing tier cards (Residential Sales featured w/ gold ring,
     Buyer Advocacy, Property Management, Appraisal Free, Investment Advisory,
     Auction, First Home Buyer Free) each w/ fee range, fee note, included
     bullets, CTA → contact
   - "Why AI Homes" 3-card trust band
   - CTA: FAQ link + "Request a tailored quote" → contact

5. `src/components/public/pages/faq-page.tsx` — `FaqPage`
   - Hero "Frequently Asked Questions"
   - Search input filters FAQS by keyword (q + a)
   - Two-column accordion layout on desktop (split filtered list, two
     `Accordion type="single"` instances), empty-state w/ contact CTA
   - Bottom CTA "Still have questions? Contact us"

6. `src/components/public/pages/contact-page.tsx` — `ContactPage`
   - Hero "Get in Touch"
   - Quick-link cards: "Book a free appraisal" + "List your property" (open
     LeadDialog w/ type APPRAISAL / LIST_PROPERTY → POST `/api/leads`)
   - Two-column: left contact form (name, email, phone, subject Select, message
     Textarea → POST `/api/contacts`, validation, toast, reset); right contact
     info card (tel:, mailto:, address, hours from BUSINESS, social row from
     SOCIAL)
   - "Our Offices" 3 office cards from BUSINESS.offices
   - Map section: Google Maps embed iframe (no API key) for Sydney CBD office
   - CTA band

7. `src/components/public/pages/testimonials-page.tsx` — `TestimonialsPage`
   - Hero "Client Reviews" + 4.9/5 badge
   - Stats band (verified reviews count, computed avg rating, 98% recommend)
   - Service-type filter (All / Sale / Purchase / Property Management / Auction
     / Investment), client-side loose matching
   - Testimonial card grid (StarRating, quote icon, message, name initial
     avatar, location, serviceType badge), skeleton loading, empty state
   - "Leave a Review" card w/ form (name, location, StarPicker for rating,
     serviceType Select, message → POST `/api/testimonials`, success toast
     "Thanks! Your review is pending approval.")
   - CTA band

## Key decisions / notes

- Reused the AppraisalDialog inline in AboutPage and ServiceDetailPage, and a
  shared `LeadDialog` component (defined in contact-page.tsx) for both the
  appraisal and list-property quick links — kept everything within the 7
  allowed files (no new shared files created).
- All `next/image` usages use real Unsplash URLs in the documented format
  (`https://images.unsplash.com/photo-{id}?auto=format&fit=crop&w=...&q=80`).
- Used the React-recommended prev-prop pattern in ServiceDetailPage to avoid
  the `react-hooks/set-state-in-effect` lint error while still resetting
  loading/notFound/service state on slug change.
- No `any` types anywhere; all API responses typed via the `@/lib/types`
  interfaces or local interfaces.
- All my 7 files pass `bun run lint` cleanly. Remaining lint errors are in
  other agents' files (blog-detail, favorites, properties, property-detail,
  suburb-detail, admin pages, app-shell, navbar) which I was instructed not to
  modify.
