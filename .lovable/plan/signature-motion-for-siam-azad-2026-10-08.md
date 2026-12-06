# Signature motion for Siam Azad

## Direction
Add a cohesive “TV signal coming alive” motion style to the existing portfolio, rather than adding more random bouncing. Preserve all content, layouts, logos, controls, and the character’s centered About pose.

## Planned additions
- **Name reveal:** SIAM AZAD appears with a short, staggered reveal and a single light sweep when Home first opens. No flashing or repeated glitching.
- **Character signal:** a subtle, occasional light pass over the TV character gives it life without moving its established scroll position or changing its artwork.
- **Skills energy:** small light tracers travel around the existing skill rings; the uploaded logos and card positions stay unchanged.
- **Section rhythm:** headings reveal gently as their sections enter view, with coordinated timing rather than simultaneous animation everywhere.
- **Magnetic actions:** primary buttons gently follow the pointer within a small range and spring back on exit; existing box bounce remains intact.

## Safeguards
- Keep effects at the previously chosen medium intensity.
- Connect every new effect to Motion On/Off and reduced-motion preferences.
- Use lighter effects on touch screens; keep contact text and controls steady while typing.
- No new pages, entry gate, content changes, or backend work.

## Technical details
- Use the existing CSS and GSAP system, isolating new animation properties from the character timeline and box bounce.
- Prefer transform and opacity animation; pause repeating effects when their sections are offscreen.
- Verify the character’s About position, skill expansion, project filters, contact interaction, motion controls, and preview errors before completion.