# Add cinematic 3D depth

## Goal
Make the existing portfolio feel more immersive at medium intensity while preserving every current section, word, control, asset, and layout.

## Changes
- Add a lightweight fixed depth layer behind the page using CSS perspective, translucent wire planes, light sweeps, and floating particles that respond gently to pointer and scroll.
- Add scroll-linked depth and rotation to existing section content, cards, skill orbit, and project showcase without changing their positions or interactions.
- Enhance the TV character with subtle pointer-reactive perspective and layered light/shadow while preserving its current scroll path.
- Add polished 3D hover response to education, skill, project, contact, and action elements, including glare that follows the pointer.
- Connect all new effects to the existing Motion toggle and reduced-motion preference; keep phone effects lighter for performance and readability.

## Technical details
- Use the existing GSAP/ScrollTrigger and CSS transforms rather than adding a WebGL dependency; this preserves loading speed and current visuals.
- Centralize pointer/scroll depth in one new presentation component and expose values through CSS custom properties.
- Keep animation to transform and opacity where possible, with cleanup for listeners and animation contexts.
- Verify desktop and mobile views, interactions, console output, and the current build status.
