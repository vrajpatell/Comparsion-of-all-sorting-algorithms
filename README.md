# Sorting Algorithms Platform

![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwindcss)

A modern educational platform for learning and comparing **major classical, practical, and educational sorting algorithms**.

> Historical note: this repository started as a Java/NetBeans sorting project. That legacy codebase is preserved in [`/sorting`](./sorting) for reference.

## Why this project exists

Sorting is a foundational CS topic, but beginners often struggle to connect complexity notation, implementation tradeoffs, and practical use cases. This project provides:

- approachable explanations,
- structured comparisons,
- a responsive UI,
- and safe interactive visualization.

## Features

- React + TypeScript + Vite web application in [`/web`](./web)
- Mobile-first responsive interface with pages for:
  - Home
  - Algorithms
  - Compare
  - Learn
  - Visualizer
  - About / project history
- Typed metadata model for broad algorithm coverage
- Comparison tools:
  - search by name/family
  - filter by stability, in-place, comparison/non-comparison, recursive/iterative, adaptive, practical/educational
- Educational details per algorithm:
  - what it is
  - how it works
  - time/space complexity
  - stability, in-place, adaptive properties
  - strengths/weaknesses
  - pseudocode-style explanation
- Visualization controls:
  - random, nearly sorted, reversed, and few-unique arrays
  - adjustable size and speed
  - start/reset
  - live metrics (comparisons, swaps, writes, elapsed time)
- Testing with Vitest for core filtering/comparison utilities
- Render deployment support via root-level [`render.yaml`](./render.yaml)

## Supported algorithms

This platform intentionally focuses on a **broad high-value catalog** instead of claiming every known sort ever invented.

Included families and representative algorithms:

- Classical comparison sorts: Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, Tree, Cocktail, Comb, Gnome, Odd-Even, Cycle
- Hybrid/practical: TimSort, IntroSort, Dual-Pivot Quick Sort, 3-Way Quick Sort, Natural Merge Sort, Block Merge Sort, Binary Insertion Sort
- Non-comparison/distribution: Counting, Radix, Bucket, Pigeonhole, Flash Sort, American Flag Sort
- Special/academic: Bitonic, Strand, Pancake, Stooge, Slow, Bogo, Sleep, Bead (Gravity), Smoothsort, Tournament Sort

Some niche or high-risk algorithms are intentionally marked **educational-only** and excluded from heavy browser visualization.

## Tech stack

- Frontend: React, TypeScript, Vite
- Styling: Tailwind CSS
- Routing: React Router
- Charts: Recharts
- Icons: lucide-react
- Tests: Vitest

## Project structure

```text
.
├── sorting/                # Legacy Java/NetBeans project (preserved)
├── web/                    # New modern web platform
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── test/
│   │   └── types/
│   ├── package.json
│   └── ...
├── render.yaml
└── README.md
```

## Local development

```bash
cd web
npm install
npm run dev
```

Other scripts:

```bash
npm run build
npm run preview
npm run test
```

## Render deployment

This repository includes a root-level `render.yaml` configured for a static site:

- service type: `web` with `env: static`
- root directory: `web`
- build command: `npm install && npm run build`
- publish directory: `dist`
- auto-deploy enabled

### Deploy steps

1. Push this repository to GitHub.
2. In Render, choose **New + Blueprint**.
3. Select this repository.
4. Render reads `render.yaml` and creates the static site automatically.

## Screenshots

> Add screenshots after running locally.

![Home page placeholder](./docs/screenshots/home-placeholder.png)
![Comparison page placeholder](./docs/screenshots/compare-placeholder.png)
![Visualizer page placeholder](./docs/screenshots/visualizer-placeholder.png)

## Contribution guidelines

1. Fork and create a feature branch.
2. Keep changes modular and typed.
3. Add/update tests for filtering, data logic, or visualization behavior.
4. Run `npm run build` and `npm run test` before opening a PR.

## Roadmap

- Add algorithm detail routes with deep-linked content
- Expand visualization coverage (radix/counting specific animations)
- Add benchmark mode with Web Worker isolation
- Add downloadable lesson plans for instructors

## License

This project is released under the MIT License. Add a `LICENSE` file if you want explicit legal text in-repo.
