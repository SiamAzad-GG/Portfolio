<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the public portfolio as a single scrolling `/` route, because its signature transitions depend on continuous scroll progress.
- Keep `/admin` browser-local with no backend, because the requested project manager is explicitly a convenience tool rather than secure publishing.
- Keep editable portfolio content in configuration and JSON data modules, so identity, skills, contact details, and projects remain maintainable.
- Implement cinematic depth with the existing CSS and GSAP motion system rather than WebGL, preserving load speed and the established visual layer stack.
- Tie the persistent character timeline to measured section boundaries and refresh those measurements on resize, so its About pose remains aligned regardless of page height.
- Centralize portfolio box bounce feedback in a delegated presentation effect using independent translate/scale animations, so existing GSAP and Motion layout transforms remain untouched.
- Coordinate signature reveals and magnetic actions in a separate presentation controller and use masked character overlays and duplicated ring strokes, so original artwork, geometry, and scroll choreography remain unchanged.
