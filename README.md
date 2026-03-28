# US Digital Marketing Services — Premium Agency Website

This project is a production‑grade, fully animated marketing site for **US Digital Marketing Services** (est. 2020). It is designed to be conversion‑focused, trust‑building, and visually premium, with a cinematic intro, rich interactions, and a secure AI assistant.

**Highlights**
1. Cinematic 3D intro (45–60s script) with skip + music placeholder.
2. Premium hero with image slider, animated caption transitions, and CTAs.
3. Services, About, Stats, Categories, Pricing, Contact, Footer — fully built.
4. 50 business categories with unique content and dedicated detail pages.
5. AI assistant with secure server API integration.
6. Embedded client intake form with success animation.
7. Responsive, SEO‑ready, and performance‑aware.

**Tech Stack**
1. Next.js (App Router)
2. Tailwind CSS
3. Motion (Framer Motion compatible)
4. Three.js (via React Three Fiber + Drei)
5. Gemini AI (server API route)

**Key Pages and Sections**
1. Cinematic Intro
2. Hero Banner (auto‑rotating slider)
3. Services
4. Animated Stats
5. About
6. Business Categories (50)
7. Pricing
8. Contact + Client Form
9. AI Assistant
10. Extra Pages

**Cinematic Intro**
1. Full‑screen overlay on load.
2. 3D animated mascot with rotating scene elements.
3. 45–60 second scripted narrative on digital advertising, growth strategy, lead gen, and ROI.
4. Skip button + music placeholder toggle.

**Hero Banner**
1. Full‑width image slider.
2. Auto‑changes every 2–3 seconds.
3. CTA buttons: Get Started, Book Consultation.
4. Slide indicators and animated gradients.

**Services**
1. Performance Advertising
2. Lead Generation Systems
3. Conversion Optimization
4. Brand Growth Strategy
5. Audience & Retargeting
6. Scale & Expansion

**Animated Stats**
1. 10,000+ Leads Generated
2. 5M+ Reach
3. 300% ROI
4. 5x Growth

**About**
1. Highlights founding year 2020.
2. Data‑driven, results‑driven positioning.
3. Floating “6+ Years of Excellence” badge.

**Business Categories (50)**
Each category includes:
1. Unique description
2. Dedicated detail page
3. Target audience
4. Marketing strategy
5. Expected results
6. CTA

Dynamic route:
1. `app/categories/[slug]/page.tsx`

Data source:
1. `lib/categories.ts`

**Pricing**
Plans:
1. ₹25,000
2. ₹30,000
3. ₹40,000 (Best Value)
4. ₹50,000
5. ₹60,000

Payment methods with logo badges:
1. UPI
2. Google Pay
3. PhonePe
4. PayPal
5. Payoneer

**Contact System**
1. Floating WhatsApp button (direct chat with prefilled message).
2. Floating Email button.
3. Contact section with contact person and CTA.

**Client Form**
1. Embedded form: `https://form.svhrt.com/698ace75247da1e2ca3c9de9`
2. Success animation (confetti + confirmation overlay).

**AI Assistant**
1. Floating chat launcher.
2. Quick prompts for common questions.
3. Secure backend API route to Gemini.

Server endpoint:
1. `app/api/chat/route.ts`

Environment variable required:
1. `GROQ_API_KEY`

**Extra Pages**
1. Terms & Conditions — `app/terms/page.tsx`
2. Privacy Policy — `app/privacy/page.tsx`
3. Help & Support — `app/support/page.tsx`
4. Owner Bio — `app/owner/page.tsx`

**Design System**
1. Brand palette: red, blue, green, white on black.
2. Glassmorphism panels and gradient accents.
3. Motion‑first micro‑interactions.

**SEO and Performance**
1. Open Graph and Twitter metadata.
2. JSON‑LD structured data in homepage.
3. Optimized images via `next/image`.
4. Lazy loading where possible.

**Project Structure**
1. `app/` — App Router pages and API routes
2. `components/` — UI sections and UI primitives
3. `lib/` — data and helpers
4. `public/` — optional static assets (not required)

**Local Development**
Prerequisites:
1. Node.js 18+

Steps:
1. Install dependencies: `npm install`
2. Create `.env.local` with:
   `GROQ_API_KEY=YOUR_KEY`
3. Start the dev server: `npm run dev`

**Scripts**
1. `npm run dev` — start development server
2. `npm run build` — build for production
3. `npm run start` — run production build
4. `npm run lint` — lint codebase

**AI Studio Link**
Use this only if you are deploying through AI Studio:
1. `https://ai.studio/apps/b11d43e6-acb2-4a50-88e1-10f3dac39d26`

**Notes**
1. Configure the WhatsApp number in `components/ContactSystem.tsx`.
2. For production, use a real image/video slider asset instead of placeholders.
3. If mailto does not open, ensure a default email client is configured.

**Deployment Checklist**
1. Add production assets:
   - Replace `/public/brand/udm-logo.svg` with your final logo.
   - Add a real hero video at `/public/media/hero.mp4` (the code will use it automatically).
2. Set environment variables:
   - `GROQ_API_KEY` in `.env.local` or your hosting secrets.
3. Run a production build locally:
   - `npm run build`
4. Verify:
   - All pages load and animations run smoothly.
   - AI assistant responds correctly.
   - Contact buttons open WhatsApp and Gmail.
5. Deploy to your platform (Vercel/Netlify/Render/etc).
