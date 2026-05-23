# Janith Perera — Link-in-Bio Page

A personal link-in-bio page for Janith Perera, built with a hand-drawn notebook aesthetic. Features interactive doodles, a Sri Lankan flag, and a "Work with Me" modal.

**Live demo: [janith-paper.pages.dev](https://janith-paper.pages.dev/)**

Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS 4**.

![Janith Perera Link-in-Bio Page](public/screencapture-janith-paper.png)

## Getting Started

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## Project Structure

```
src/
├── App.tsx       # Main page component
├── App.css       # Styles (notebook ruling, hole punches, animations)
├── index.css     # Tailwind import & font declarations
└── main.tsx      # Entry point
```

## Features

- Hand-drawn / ruled notebook aesthetic
- Interactive laptop doodle (click to toggle wink)
- Minecraft-style robot with dance animation on click
- Animated Sri Lankan flag
- "Work with Me" modal with contact info
- Responsive layout
- All SVG illustrations are inline custom doodles
