# Plan: Ethereum Crypto Video

Create a visually engaging, information-rich video about Ethereum using Remotion.

## 1. Data Model & Content
The video will consist of several "scenes":
- **Introduction:** Ethereum logo and title.
- **What is Ethereum?** Brief explanation (Smart Contracts, DApps).
- **Proof of Stake:** Transition from PoW to PoS (The Merge).
- **Ecosystem:** DeFi, NFTs, L2s.
- **Market Data:** Current price/market cap (using a placeholder or mock data).
- **Conclusion:** Call to action.

## 2. Technical Stack
- **Framework:** Remotion (TypeScript).
- **Styling:** Vanilla CSS (per mandates, avoiding Tailwind unless necessary, but keeping it simple).
- **Animations:** `spring` and `interpolate` for smooth motion.
- **Assets:** SVG icons for Ethereum, smart contracts, etc.

## 3. Project Structure
```text
/
├── src/
│   ├── Root.tsx                # Composition definitions
│   ├── index.ts               # Entry point
│   ├── Main.tsx               # Main sequencing component
│   ├── scenes/                # Individual scene components
│   │   ├── Intro.tsx
│   │   ├── WhatIsEth.tsx
│   │   ├── ProofOfStake.tsx
│   │   ├── Ecosystem.tsx
│   │   └── Conclusion.tsx
│   ├── components/            # Reusable components (Logo, Card, etc.)
│   │   ├── EthLogo.tsx
│   │   └── HighlightText.tsx
│   ├── constants.ts           # Timing and theme constants
│   └── style.css              # Global styles
├── package.json
├── tsconfig.json
└── remotion.config.ts
```

## 4. Implementation Details

### A. Timing & Sequencing
- Total duration: 30 seconds (900 frames at 30fps).
- Scenes will be managed using `<Series />` for easy sequencing.

### B. Visual Style
- **Background:** Dark gradient (#0a0a0a to #1a1a2e).
- **Primary Color:** Ethereum Blue/Purple (#627EEA).
- **Text:** Inter or Roboto (Google Fonts).

### C. Specific Animations
- **Ethereum Logo:** Rotating and pulsing in the intro.
- **Smart Contracts:** Animated lines connecting nodes.
- **Charts:** A simple line chart showing growth (using `rules/charts.md`).

## 5. Workflow
1. Scaffold basic files (`package.json`, `tsconfig.json`, `Root.tsx`).
2. Install dependencies.
3. Implement `Main.tsx` and scene components.
4. Add animations and transitions.
5. Final review and render check.

## 6. Mermaid Diagram
```mermaid
graph TD
    Root[Root.tsx] --> Main[Main.tsx]
    Main --> Intro[Intro Scene]
    Main --> WhatIs[What is Eth Scene]
    Main --> PoS[Proof of Stake Scene]
    Main --> Eco[Ecosystem Scene]
    Main --> Outro[Conclusion Scene]
    
    subgraph Components
        EthLogo[EthLogo.tsx]
        Highlight[HighlightText.tsx]
    end
    
    Intro --> EthLogo
    WhatIs --> Highlight
```
