# Concentric Geometric Study

A generative motion study: fifteen translucent rounded squares orbit a shared centre, breathing in and out and rotating in sync to form a continuously shifting concentric pattern.

> **Motion notice.** This piece contains continuous, repetitive motion that may be uncomfortable for people with vestibular disorders or motion sensitivity. If your system has **Reduce motion** turned on, the animation is paused and a still frame is shown instead.

## What I was exploring

- How far a single parametric rule (shared radius, phase offset, synchronized rotation) can go before it needs more complexity
- Layering with `mix-blend-mode: plus-lighter` to build depth from flat shapes
- Honouring `prefers-reduced-motion` in an otherwise motion-first piece

## Tech stack

React · TypeScript · [Motion](https://motion.dev) · Tailwind CSS · Vite

Prototyped in [Figma Make](https://www.figma.com/make/) and exported as a standalone app.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Project structure

```
src/
  app/App.tsx        # the animation
  app/components/ui  # shadcn/ui components from the Figma Make export
  styles/            # Tailwind and theme styles
```

## Credits

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
