# Siam Azad Portfolio

## Goal
Build the supplied single-page portfolio design at `/`, plus a browser-only project manager at `/admin`. The screenshots control layout and visual appearance; the written brief controls copy and behavior.

## What will be built
- A cinematic dark-blue glass interface with a floating navigation pill, responsive mobile menu, progress indicator, and smooth section navigation.
- Home, About, Skills, Projects, Contact, and footer sections in the supplied order.
- One persistent uploaded TV-headed character that moves from left to center across Home/About, exits for Skills/Projects, and returns at Contact.
- Layered scrolling atmosphere, restrained particles, cursor response, scroll-linked reveals, and a reduced-motion-aware Motion toggle.
- An animated skills scene using the exact uploaded Photoshop, Python, After Effects, and n8n logos, with orbit paths and expandable skill panels.
- Filterable, paginated project cards with expanded details and polished motion. Missing project thumbnails will use designed gradient/image treatments rather than broken placeholders.
- WhatsApp contact flow using `8801318749980`, including empty-message validation and encoded messages.
- Browser-only `/admin` project management: convenience passcode, add/edit/delete, visibility, showcase setting, reorder, image optimization, preview, import/export/copy/reset.
- Route-specific metadata, accessibility states, keyboard support, mobile/tablet layouts, and a favicon derived from the TV character.

## Technical approach
- Keep the project’s required TanStack Start + React 19 routing rather than introducing the incompatible React Router setup named in the brief.
- Use Motion for React, GSAP ScrollTrigger/MotionPath, and Lenis for the requested transitions and reversible scroll behavior.
- Store uploaded media with Lovable Assets; keep only a small real favicon in `public/`.
- Keep project data local to the browser as requested; no cloud database, authentication provider, or server persistence.
- Keep editable identity, contact, navigation, skills, and project defaults in focused configuration/data files.
- LinkedIn, GitHub, and Facebook controls will be visibly unavailable until their URLs are supplied; WhatsApp will be fully functional.

## Verification
- Check desktop and mobile layouts in the live preview.
- Verify direct load with no Enter gate, navigation, character transitions, orbit motion, skill toggles, filtering, pagination, project expansion, admin workflows, and WhatsApp behavior.
- Confirm reduced-motion behavior, metadata, favicon, keyboard interaction, and a clean preview build.
