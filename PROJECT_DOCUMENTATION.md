# KitAHub — Project Documentation

> Algorithm showcase website with animated visualizations, multi-language code support, and AI-generated algorithm marketplace.

---

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Routes & Pages](#routes--pages)
5. [Components](#components)
6. [Data Layer](#data-layer)
7. [Contexts & Hooks](#contexts--hooks)
8. [Algorithms Catalog](#algorithms-catalog)
9. [Visualization System](#visualization-system)
10. [Theming](#theming)
11. [Language System](#language-system)
12. [Key Conventions](#key-conventions)
13. [Getting Started](#getting-started)

---

## Overview

KitAHub is a Next.js 16 web application that showcases classic computer science algorithms alongside AI-generated algorithms. Each algorithm has:

- A detail page with pseudocode + code in 5 languages
- An interactive "How It Works" visualization (blocks, graph, or tree)
- Think Like an Algorithm puzzles (4 categories, 4 puzzles each)
- Light/dark theme toggle
- Multi-language code support (pseudocode, JavaScript, Python, C++, Java)

The site includes a marketplace flow ("Buy Algorithm") linking to a `/buy` under-construction page.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.3.0 (Turbopack) |
| UI Library | React 19.2.8 |
| Styling | Tailwind CSS v4 (`@import "tailwindcss"`, `@theme {}`) |
| Animations | Framer Motion 13.1.0 |
| State | Zustand 5.0.14 |
| Icons | lucide-react 1.31.0, react-icons 5.7.0 (SiGithub, SiX) |
| Forms | react-hook-form 7.85.0 + @hookform/resolvers + zod |
| UI Primitives | @radix-ui/react-label, @radix-ui/react-slot |
| CSS Utilities | clsx, tailwind-merge, class-variance-authority |
| Compiler | babel-plugin-react-compiler 1.0.0 |

### Important Notes

- **Tailwind v4 syntax**: `@import "tailwindcss"`, `@theme {}` block, `@custom-variant dark (&:is(.dark *))`
- **Dark mode**: Class-based — `.dark` on `<html>` activates all `dark:` utilities
- **Lucide-react** removed brand icons — use `react-icons/si` for `SiGithub`, `SiX`
- **Next.js 16**: Dynamic routes require `await params` (pages must be `async`)
- **Build commands** (`npm run build`, `npm run dev`) may timeout due to system resource constraints

---

## Project Structure

```
shelflab/
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── layout.js               # Root layout (ThemeProvider + LanguageProvider)
│   │   ├── page.js                 # Homepage
│   │   ├── globals.css             # Global styles + Tailwind v4 config
│   │   ├── favicon.ico
│   │   ├── about/page.jsx          # About page
│   │   ├── buy/page.jsx            # Under-construction marketplace page
│   │   └── algorithms/
│   │       ├── page.jsx            # Algorithm hub landing
│   │       ├── [slug]/page.jsx     # Generic algorithm redirect/detail
│   │       ├── known/
│   │       │   ├── page.jsx        # Known algorithms listing
│   │       │   └── [slug]/page.jsx # Individual known algorithm detail
│   │       └── generated/
│   │           ├── page.jsx        # Generated algorithms listing
│   │           └── [slug]/page.jsx # Individual generated algorithm detail
│   │
│   ├── components/
│   │   ├── algorithm/              # Algorithm-specific components
│   │   │   ├── AlgorithmCard.jsx
│   │   │   ├── AlgorithmDetail.jsx
│   │   │   ├── AlgorithmGrid.jsx
│   │   │   ├── AlgorithmVisualizer.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── CodeBlock.jsx
│   │   │   ├── ComplexityBadge.jsx
│   │   │   ├── GraphVisualization.jsx
│   │   │   ├── PseudocodeDisplay.jsx
│   │   │   ├── PuzzleCard.jsx
│   │   │   └── TreeVisualization.jsx
│   │   │
│   │   ├── layout/                 # Layout components
│   │   │   ├── Container.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── sections/               # Homepage sections
│   │   │   ├── CategoryExplorer.jsx
│   │   │   ├── CTA.jsx
│   │   │   ├── FeaturedAlgorithms.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── Stats.jsx
│   │   │
│   │   └── ui/                     # Reusable UI primitives
│   │       ├── Badge.jsx
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── Input.jsx
│   │       ├── LanguageDropper.jsx
│   │       ├── Modal.jsx
│   │       └── ThemeToggle.jsx
│   │
│   ├── data/                       # Static data
│   │   ├── arrayPresets.js          # 6 data type presets for visualizer
│   │   ├── categories.js            # Algorithm category definitions
│   │   └── algorithms/
│   │       ├── known/
│   │       │   ├── index.js         # Exports all known algorithm files
│   │       │   ├── sorting.js
│   │       │   ├── searching.js
│   │       │   ├── graph.js
│   │       │   ├── tree.js
│   │       │   ├── dynamic-programming.js
│   │       │   ├── backtracking.js
│   │       │   └── shuffling.js
│   │       └── generated/
│   │           └── index.js         # 3 generated algorithms
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── useAlgorithms.js
│   │   ├── useSearch.js
│   │   ├── useTheme.js
│   │   └── useVisualizer.js
│   │
│   └── lib/                        # Utilities & contexts
│       ├── constants.js
│       ├── language-context.jsx
│       ├── theme-context.jsx
│       └── utils.js
│
├── AGENTS.md                       # AI agent instructions (auto-generated by Next.js)
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Routes & Pages

| Route | File | Description |
|-------|------|-------------|
| `/` | `app/page.js` | Homepage — Hero, Stats, Features, CategoryExplorer, FeaturedAlgorithms, CTA |
| `/about` | `app/about/page.jsx` | About page |
| `/buy` | `app/buy/page.jsx` | Under-construction marketplace page |
| `/algorithms` | `app/algorithms/page.jsx` | Algorithm hub landing |
| `/algorithms/known` | `app/algorithms/known/page.jsx` | Known algorithms listing with CTA banner |
| `/algorithms/known/[slug]` | `app/algorithms/known/[slug]/page.jsx` | Individual known algorithm detail |
| `/algorithms/generated` | `app/algorithms/generated/page.jsx` | Generated algorithms listing with CTA banner |
| `/algorithms/generated/[slug]` | `app/algorithms/generated/[slug]/page.jsx` | Individual generated algorithm detail |
| `/algorithms/[slug]` | `app/algorithms/[slug]/page.jsx` | Generic slug lookup |

### Dynamic Route Convention

Next.js 16 requires async params:

```jsx
export default async function Page({ params }) {
  const { slug } = await params;
  // ...
}
```

---

## Components

### Algorithm Components

| Component | Path | Purpose |
|-----------|------|---------|
| `AlgorithmCard` | `algorithm/AlgorithmCard.jsx` | Card for algorithm grid — name, description, complexity badges, difficulty |
| `AlgorithmGrid` | `algorithm/AlgorithmGrid.jsx` | Responsive grid of AlgorithmCards |
| `AlgorithmDetail` | `algorithm/AlgorithmDetail.jsx` | Full detail page — 4-section flow: Header → What It Solves → How It Works → Implementation → Puzzles → Buy CTA |
| `AlgorithmVisualizer` | `algorithm/AlgorithmVisualizer.jsx` | Interactive visualization — category-aware (sorting/searching/graph/tree), speed control, data type dropdown, search target picker |
| `CategoryFilter` | `algorithm/CategoryFilter.jsx` | Category pill filter for listing pages |
| `CodeBlock` | `algorithm/CodeBlock.jsx` | Syntax-highlighted code with line numbers, Copy button, typewriter animation |
| `ComplexityBadge` | `algorithm/ComplexityBadge.jsx` | Time/space complexity badge |
| `GraphVisualization` | `algorithm/GraphVisualization.jsx` | SVG graph renderer — nodes as circles, edges as lines, animated colors |
| `PseudocodeDisplay` | `algorithm/PseudocodeDisplay.jsx` | Terminal-style pseudocode with line highlighting synced to visualization steps |
| `PuzzleCard` | `algorithm/PuzzleCard.jsx` | Puzzle Q&A with block visualization, replay/speed controls, 4 categories |
| `TreeVisualization` | `algorithm/TreeVisualization.jsx` | SVG tree renderer — auto-layout BST from array, animated node colors |

### Layout Components

| Component | Purpose |
|-----------|---------|
| `Navbar` | Sticky top nav — logo (KitAHub with gold "A" + gradient "H"), nav links, ThemeToggle, "Buy Algorithm" CTA |
| `Footer` | Site footer with logo, links, social icons |
| `Container` | Max-width wrapper with padding |

### Homepage Sections

| Section | Purpose |
|---------|---------|
| `Hero` | Syntax-highlighted multi-language typing animation, CTA buttons |
| `Stats` | Key statistics (22 algorithms, 5 languages, 88 puzzles, etc.) |
| `Features` | Feature cards (visualizations, multi-language, puzzles, etc.) |
| `CategoryExplorer` | Browse by category (sorting, searching, graph, tree, DP, backtracking, shuffling) |
| `FeaturedAlgorithms` | Featured algorithm cards |
| `CTA` | Call-to-action banner |

### UI Primitives

| Component | Purpose |
|-----------|---------|
| `Button` | Reusable button with variants |
| `Badge` | Status/tag badge |
| `Card` | Card container |
| `Input` | Form input |
| `Modal` | Dialog modal |
| `ThemeToggle` | Light/dark theme switch |
| `LanguageDropper` | Language selector dropdown with FREE/PAID tags for generated algorithms |

---

## Data Layer

### Algorithm Data Structure

Each algorithm object contains:

```js
{
  slug: "bubble-sort",           // URL-safe ID
  name: "Bubble Sort",          // Display name
  category: "sorting",          // Category key
  source: "known" | "generated",
  description: "...",           // Short description
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  difficulty: "easy" | "medium" | "hard",
  tags: ["comparison", "in-place"],
  featured: true,
  code: {
    pseudocode: "...",
    javascript: "...",
    python: "...",
    cpp: "...",
    java: "...",
  },
  // Content (added to all algorithms)
  content: {
    whatItSolves: { description, inputOutput },
    howItWorks: "...",
    puzzles: {
      reality: [ { question, options, answer, explanation, vizData, vizSteps } ],
      math: [...],
      science: [...],
      logic: [...],
    },
  },
}
```

### Category Map

| Key | Algorithms |
|-----|-----------|
| `sorting` | bubble-sort, quick-sort, merge-sort, insertion-sort, counting-sort, radix-sort, quantum-sort |
| `searching` | binary-search, linear-search, neural-clusterer |
| `graph` | bfs, dfs, dijkstras-algorithm, kruskals-algorithm, topological-sort, adaptive-pathfinder |
| `tree` | binary-search-tree |
| `dynamic-programming` | fibonacci, knapsack, longest-common-subsequence |
| `backtracking` | n-queens |
| `shuffling` | fisher-yates-shuffle |

### Array Presets (`data/arrayPresets.js`)

6 data types, each with 3 example arrays:

| Key | Icon | Label | Example |
|-----|------|-------|---------|
| `fruits` | 🍎 | Fruits | apple, banana, cherry, date, fig, grape |
| `pets` | 🐶 | Pets | dog, cat, parrot, fish, hamster, rabbit |
| `colors` | 🎨 | Colors | red, blue, green, yellow, purple, orange |
| `countries` | 🌍 | Countries | brazil, canada, japan, egypt, france, india |
| `alphabet` | 🔤 | Letters | D, M, A, Z, B, C |
| `numbers` | 🔢 | Numbers | 7, 2, 9, 1, 5, 3 |

---

## Contexts & Hooks

### Contexts

| Context | File | Purpose |
|---------|------|---------|
| `ThemeContext` | `lib/theme-context.jsx` | Light/dark theme state, persists to `localStorage` |
| `LanguageContext` | `lib/language-context.jsx` | Code language selection (pseudocode, JS, Python, C++, Java), persists to `localStorage` |

Both providers wrap the app in `layout.js`.

### Hooks

| Hook | File | Purpose |
|------|------|---------|
| `useAlgorithms` | `hooks/useAlgorithms.js` | Fetch/filter algorithms |
| `useSearch` | `hooks/useSearch.js` | Search functionality |
| `useTheme` | `hooks/useTheme.js` | Theme access |
| `useVisualizer` | `hooks/useVisualizer.js` | Visualization state |

### Language Constants

5 supported languages with FREE/PAID distinction:

| ID | Label | Generated |
|----|-------|-----------|
| `pseudocode` | Pseudocode | FREE |
| `javascript` | JavaScript | PAID |
| `python` | Python | PAID |
| `cpp` | C++ | PAID |
| `java` | Java | PAID |

---

## Algorithms Catalog

### Known Algorithms (19)

| Category | Algorithm | Slug | Difficulty |
|----------|-----------|------|-----------|
| Sorting | Bubble Sort | bubble-sort | easy |
| Sorting | Quick Sort | quick-sort | medium |
| Sorting | Merge Sort | merge-sort | medium |
| Sorting | Insertion Sort | insertion-sort | easy |
| Sorting | Counting Sort | counting-sort | easy |
| Sorting | Radix Sort | radix-sort | medium |
| Searching | Binary Search | binary-search | easy |
| Searching | Linear Search | linear-search | easy |
| Graph | BFS | bfs | medium |
| Graph | DFS | dfs | medium |
| Graph | Dijkstra's | dijkstras-algorithm | hard |
| Graph | Kruskal's | kruskals-algorithm | hard |
| Graph | Topological Sort | topological-sort | medium |
| Tree | Binary Search Tree | binary-search-tree | medium |
| Dynamic Programming | Fibonacci | fibonacci | easy |
| Dynamic Programming | Knapsack | knapsack | hard |
| Dynamic Programming | Longest Common Subsequence | longest-common-subsequence | hard |
| Backtracking | N-Queens | n-queens | hard |
| Shuffling | Fisher-Yates Shuffle | fisher-yates-shuffle | easy |

### Generated Algorithms (3)

| Algorithm | Slug | Category |
|-----------|------|----------|
| Adaptive Pathfinder | adaptive-pathfinder | graph |
| Neural Clusterer | neural-clusterer | searching |
| Quantum Sort | quantum-sort | sorting |

---

## Visualization System

The `AlgorithmVisualizer` is category-aware and renders different visualizations per algorithm type.

### Category → Visualization Mapping

| Category | Visualization | Data |
|----------|--------------|------|
| **Sorting** | Box-style blocks with spring animations | Array blocks, index labels (i, j), gold highlight for comparing, green for sorted |
| **Searching** | Block array + search target badge | Target dropdown (pick from array or random), purple highlight for current check, green=found, gray=not found |
| **Graph** | SVG graph with animated nodes/edges | Fixed graph per algorithm (5-6 nodes), gold=current, green=visited/path, purple=frontier |
| **Tree** | SVG tree with auto-layout | BST built from array, parent-child lines, same color scheme |

### Sorting Steps

Generated by `generateBubbleSortSteps()`:
- Each step includes: `data`, `sorted`, `highlighted`, `i`, `j`, `description`, `codeLine`
- Spring-animated blocks, gold for comparing, green for sorted

### Searching Steps

- **Linear Search**: Scans left to right, highlights current index
- **Binary Search**: Sorts array first, shows L/R pointers, mid highlighted purple
- Step includes: `searchTarget`, `searchIndex`, `left`, `right`, `found`

### Graph Steps

Per-algorithm graph data (adjacency):
- **BFS**: Queue-based level traversal, shows frontier
- **DFS**: Recursive depth traversal
- **Dijkstra's**: Shortest path with distance labels
- **Kruskal's**: MST edge selection, sorted by weight
- **Topological Sort**: In-degree based ordering

### Tree Steps

- BST insertion from array, shows each insert

### Controls

| Control | Description |
|---------|-------------|
| **View Mode Toggle** | Pseudocode (side-by-side) vs Blocks only (hidden for graph/tree) |
| **Speed** | 0.5x, 1x, 2x, 4x |
| **Data Type** | Dropdown with 6 presets (fruits, pets, colors, countries, letters, numbers) |
| **Search Target** | Dropdown with unique array values + "Random" (searching only) |
| **Suggest** | Auto-fill random data from selected type |
| **Custom Input** | Comma-separated values |
| **Run** | Execute with current input |
| **Play/Pause/Reset/Step** | Playback controls |

---

## Pseudocode Display

`PseudocodeDisplay` renders pseudocode in a terminal-style panel:

- Dark background with line numbers
- Current line highlighted with gold ring + pulse dot
- Keywords colored: `PROCEDURE/FUNCTION/IF/ELSE/WHILE/RETURN` (red), numbers (blue)
- Smooth scale animation on active line
- Line mapping via `codeLine` property on each visualization step

---

## Think Like an Algorithm (Puzzles)

Each algorithm has 4 puzzle categories, 4 puzzles each (where available):

| Category | Description |
|----------|-------------|
| **Reality** | Real-world analogies |
| **Math** | Mathematical applications |
| **Science** | Scientific use cases |
| **Logic** | Logic puzzles |

Each puzzle includes:
- Question with 4 multiple-choice options
- Explanation on reveal
- Block visualization with replay button and speed controls
- Bounce/typewriter animations

---

## Theming

### Light/Dark Mode

- Class-based: `.dark` on `<html>` activates dark utilities
- Persisted to `localStorage`
- Toggle in Navbar

### Tailwind v4 Theme

Custom colors defined in `globals.css`:

```css
@theme {
  --color-kitahub-navy: #1E3A5F;
  --color-kitahub-blue: #3B82F6;
  --color-kitahub-gold: #EAB308;
  --color-kitahub-purple: #8B5CF6;
  --color-kitahub-pink: #EC4899;
}
```

### Dark Variant

```css
@custom-variant dark (&:is(.dark *));
```

---

## Language System

- 5 languages: pseudocode (default), JavaScript, Python, C++, Java
- Selection persists to `localStorage`
- LanguageDropper component shows FREE (green) for pseudocode on generated pages, PAID (amber) for other languages
- CodeBlock auto-plays typewriter animation when language changes (via `key` prop)
- `autoPlay` prop triggers typewriter on mount

---

## Key Conventions

### Code Style

- No comments unless explicitly asked
- Tailwind utility classes for styling
- Framer Motion for animations
- `use client` directive for client components

### File Naming

- Components: PascalCase `.jsx`
- Pages: `page.jsx` (Next.js convention)
- Data files: kebab-case `.js`
- Hooks: camelCase `.js`

### Data Flow

1. Algorithm data defined in `src/data/algorithms/` files
2. Exported via `index.js` barrel files
3. Pages import and pass to components
4. `AlgorithmDetail` orchestrates the full page
5. `AlgorithmVisualizer` generates steps based on category

### State Management

- React `useState` for local component state
- `ThemeContext` + `LanguageContext` for global state
- Zustand available but not actively used (hooks exist)

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## Known Issues

- `npm run build` and `npm run dev` may timeout on this system due to resource constraints
- ESLint may also timeout on large file sets (runs clean when files are checked individually)
- The `/buy` page is under construction (placeholder)

---

*Last updated: August 2026*
