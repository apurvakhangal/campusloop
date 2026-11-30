# 0

Act as a senior frontend engineer and UI/UX designer. Build the initial foundation and landing page for **CampusLoop**, a campus placement and alumni networking platform.

I am attaching a website screenshot as the primary visual design reference. Study its visual language carefully and use it as the design direction for CampusLoop.

## 1. Scope — IMPORTANT

For this first stage, build ONLY:

1. The frontend project structure.
2. The global design system and reusable design variables.
3. Reusable foundational UI components.
4. The complete, responsive CampusLoop landing page.

Do not build the student dashboard, placement listings, mentorship pages, TPC workspace or other internal pages yet.

Do not generate unnecessary features or backend functionality at this stage.

## 2. Product context

CampusLoop connects the campus placement ecosystem:

- Students looking for placement opportunities, preparation resources and guidance.
- Seniors and alumni sharing their experiences and mentoring students.
- TPCs/POCs managing placement drives, student queries and recruitment updates.

The platform brings together placement information, applications, deadlines, interview preparation, mentorship and peer learning in one organized experience.

## 3. Visual direction — follow the attached reference

The attached reference is the primary design inspiration. Do not create a generic SaaS landing page.

Recreate its overall visual character:

- Warm, editorial, playful and thoughtfully handcrafted.
- Off-white or cream backgrounds.
- Subtle graph-paper/grid textures in selected sections.
- Pastel pink, muted sage green and soft powder blue.
- Strong typography contrast using expressive serif display headings and clean sans-serif body text.
- Handwritten-style annotations and small decorative stickers used sparingly.
- Editorial layouts with asymmetric sections and interesting visual compositions.
- Rounded cards with subtle borders.
- Realistic photography and thoughtfully arranged image cards.
- Small decorative details that make the website feel designed by a human.

Avoid:
- Generic AI-generated SaaS layouts.
- Excessive gradients and glassmorphism.
- Overused floating blobs.
- Repetitive card grids.
- Huge empty sections.
- Excessive animations.
- Random decorative icons.
- Generic dashboard aesthetics on the landing page.

The reference should guide the visual language, layout, typography and colours. The actual content must be relevant to CampusLoop, not copied from the reference website.

## 4. Design variables and tokens

Create a centralized design system using CSS variables. Do not hardcode colours, spacing or typography independently in every component.

Suggested colour tokens:

- Background: warm off-white / cream.
- Primary text: near-black charcoal.
- Secondary text: muted grey.
- Accent pink: soft pastel pink.
- Accent green: muted sage.
- Accent blue: powder blue.
- Borders: soft neutral grey.

Create variables for:
- Primary and secondary colours.
- Backgrounds and surfaces.
- Text colours.
- Borders.
- Typography families and sizes.
- Spacing scale.
- Border radii.
- Shadows.
- Container widths.
- Breakpoints.
- Button styles.

Use a display serif font for large headings and a clean sans-serif font for body text. A handwritten font may be used sparingly for annotations.

Keep all tokens easy to modify globally.

## 5. Project architecture

Use a clean, scalable React + TypeScript frontend with reusable components and organized files.

Suggested structure:

- src/
  - assets/
  - components/
    - layout/
    - common/
    - navigation/
  - pages/
  - styles/
    - variables.css
    - global.css
  - App.tsx
  - main.tsx

Use reusable components instead of duplicating markup.

Keep the project easy to extend with additional pages later.

Do not install unnecessary dependencies.

## 6. Landing page sections

Create a complete landing page with the following sections:

### A. Announcement strip
A slim strip at the top for a short announcement or platform message.

### B. Navigation bar
- CampusLoop logo/wordmark.
- Home.
- Explore Opportunities.
- Interview Prep.
- Mentorship.
- Community.
- Login.
- Join CampusLoop CTA.

Keep the navigation elegant and consistent with the reference.

### C. Hero section
Create a distinctive editorial-style hero section.

Suggested headline:

"Your placement journey, all in one loop."

Supporting copy:

"Discover opportunities, prepare with real experiences, connect with seniors and stay on top of every placement update."

Include:
- Primary CTA: Explore CampusLoop.
- Secondary CTA: See How It Works.
- A visually interesting collage or composition using realistic campus, student collaboration and career-preparation imagery.
- Small handwritten annotations or stickers.

The hero should feel visually memorable, not like a standard corporate website.

### D. Introduction section
Heading:

"Placements are a journey. Make every step count."

Briefly explain how CampusLoop connects opportunities, preparation, people and information.

### E. Feature showcase
Present the platform's core features in visually varied editorial cards:

1. Placement Opportunities — discover companies, roles and eligibility.
2. Application Tracker — follow applications and selection progress.
3. Smart Updates — stay informed about deadlines and important changes.
4. Interview Experiences — explore company-specific preparation resources.
5. Mentor Connect — connect with relevant seniors and alumni.
6. Peer Learning — learn and prepare together.

Use a mixture of card sizes, backgrounds and image placements. Avoid making every card identical.

### F. How it works
Show a simple three-step journey:

1. Discover — explore relevant opportunities.
2. Prepare — learn from interview experiences, mentors and peers.
3. Connect — stay updated and move forward through your placement journey.

### G. Community section
Emphasize that CampusLoop is not just a placement portal. It connects students, seniors, alumni and placement coordinators.

Use realistic collaborative imagery and editorial typography.

### H. Final CTA
Heading:

"Make your next placement move count."

CTA: Get Started.

### I. Footer
Include the CampusLoop wordmark, navigation links, relevant platform links and a clean footer layout.

## 7. UX and responsive behaviour

- Design desktop first, but ensure the page works on tablet and mobile.
- Maintain consistent spacing and readable typography.
- Use semantic HTML.
- Ensure keyboard accessibility and visible focus states.
- Buttons and navigation should have appropriate hover and focus states.
- Avoid unnecessary motion and ensure animations do not interfere with usability.
- Use appropriate image cropping and aspect ratios.

## 8. Implementation requirements

- Build the actual working frontend, not a static screenshot.
- Keep components reusable.
- Keep styling centralized.
- Use realistic CampusLoop content.
- Use consistent naming conventions.
- Do not create fake functionality for sections that are not being built yet.
- Do not build internal product pages in this stage.

## Final instruction

Prioritize faithfully translating the attached reference's visual identity into a polished CampusLoop landing page.

The result should feel like a thoughtfully designed, human-crafted university community website — playful but professional, visually distinctive but easy to use.

Before finishing, check the entire landing page for visual consistency, spacing, responsiveness and typography.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7408fc7d-e1c2-456e-b451-54d38c62608c).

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
