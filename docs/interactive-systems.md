# Interactive AI systems

The cover introduces Akshat and his work at Intapp. The primary action goes to Work Experience. The project section remains hidden.

## Portraits and reading motion

The cover uses the existing lake and forest photographs. Press the front photograph or use the arrow buttons to change the picture. The caption and a live counter identify the current photo. As the cover scrolls away, the back print fans out and the section headings ease into place.

[Lenis](https://github.com/darkroomengineering/lenis) softens wheel input on devices with a fine pointer and hover. The browser handles touch, keyboard, anchor links, and scrolling inside the résumé dialog. Pointer presses, keystrokes and history navigation interrupt a glide. Pausing motion or switching on the system’s reduced-motion setting removes wheel smoothing.

The default palette uses cream paper, dark type and a peach underline. The header toggles light and dark themes. The footer can follow the device theme. Newsreader, DM Sans and La Belle Aurore ship locally through Fontsource.

## Scroll cinema

`system-story.tsx` provides one large CSS 3D sculpture. On supported browsers, the section spans 220svh, with 120svh of pinned travel. The client report example connects personal memory, firm-specific context, and specialist agents. Native CSS view timelines rotate the diagram and separate its layers. Scrolling backward reverses every pose. Each chapter uses the same third of the scroll distance for its text and progress line. On phones and tablets the diagram fits between the text and chapter controls. Chapter buttons scroll to the relevant point and support keyboard activation.

Native scroll timelines move the diagram and chapter progress bars without per-frame React updates. The dark frame opens to full width before pinning and narrows again on exit. Only the current chapter is visible while the stage is pinned. Gradients and shadows remain static. Windows up to 600px tall, unsupported browsers, and motion-off mode present all three chapters in normal document flow. The persistent pause control honors the operating system's reduced-motion preference.

## Other interactions

- The biography, experience, education, skills, contact link and footer use CSS view timelines. Work and education entries follow scroll in either direction without a second timed reveal. The timeline rail fills as each role passes through the viewport. Turning off motion or requesting reduced motion keeps these elements still.
- Experience buttons expand individual roles. Skill category buttons update the list and the three example tools together.
- The résumé dialog previews the local PDF and offers separate open and download actions. The contact form posts to Formspree.

## Verification

Run `pnpm typecheck`, `pnpm build`, `pnpm test:e2e` and `git diff --check`. Check day and night at phone, landscape, tablet, and desktop sizes.

`tests/e2e/intro.spec.ts` covers theme persistence, keyboard navigation for photographs, landscape menus, the return link and phone layout.

`tests/e2e/cinematic-scroll.spec.ts` checks that the camera changes within the same chapter, reverses to the same pose, stays pinned, and presents all chapters in document flow under reduced motion. `tests/e2e/lower-sections.spec.ts` covers stable skills replacement and independent mobile workflow keyboard controls. `tests/e2e/journey-motion.spec.ts` verifies continuous scroll movement across all seven lower-page motion subjects and a static, usable mobile reduced-motion state. The full Playwright suite runs in GitHub Actions; physical-device GPU profiling was not performed.

The build reports an existing workspace-root warning because a lockfile exists above this checkout. It does not prevent compilation.

## Documentation consulted

- [Motion scroll animation](https://motion.dev/docs/react-scroll-animations)
- [Motion useScroll](https://motion.dev/docs/react-use-scroll)
- [Motion useTransform](https://motion.dev/docs/react-use-transform)
- [Motion reduced motion](https://motion.dev/docs/react-use-reduced-motion)
- [shadcn Button composition](https://ui.shadcn.com/docs/components/radix/button)
- [Apple product-page framing reference](https://www.apple.com/iphone-18-pro/)
