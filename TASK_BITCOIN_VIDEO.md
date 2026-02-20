# Bitcoin Remotion Video Task

## Objective
Create a rich, dynamic video about Bitcoin using Remotion, adhering to modern web design principles (dark mode, smooth gradients, subtle micro-animations) without relying on TailwindCSS, as per guidelines.

## Implementation Details

1. **Initialization:**
   - Scaffolded a blank Remotion project in a temporary workspace to avoid path conflicts.
   - Bootstrapped `package.json`, React configuration, and foundational components.
   - Cleared default placeholder files and updated configurations.

2. **Styling and Theming (`src/index.css`):**
   - Implemented a vanilla CSS stylesheet prioritizing modern aesthetics.
   - Avoided TailwindCSS intentionally.
   - Loaded external high-quality fonts (`Inter`, `Outfit`) from Google Fonts.
   - Created reusable utility classes like `.gradient-text-gold`, `.gradient-text-blue`, and `.glow-box`.

3. **Core Scenery & Components:**
   - **`BitcoinVideo.tsx`**: Defines the overall `<Composition>` wrapping sub-scenes linearly with a duration of 15 seconds (450 frames @ 30fps).
   - **`TitleScene` (Frames 0-120):**
     - A glowing Bitcoin logo with animated scaling.
     - "BITCOIN" wordmark stylized in a glowing gold gradient.
     - Subtitle fades in smoothly.
   - **`DescriptionScene` (Frames 120-240):**
     - Emphasizes the "Decentralized Digital Currency" value proposition.
     - Typography slides up and fades in using `interpolate`.
   - **`NetworkScene` (Frames 240-360):**
     - Illustrates the peer-to-peer nature of the protocol.
     - Uses animated SVG nodes and edges representing the network graph connecting dynamically.
   - **`OutroScene` (Frames 360-450):**
     - Fades out cleanly with a cohesive and powerful message ("The Future of Finance").

4. **Integration (`src/Root.tsx` & `src/index.ts`):**
   - Updated the root registry to mount `BitcoinExplainer`.
   - Injected the CSS styles.
   - Built the video payload using `npx remotion render`.

## Results
The project successfully builds and renders, yielding a crisp `out.mp4` featuring 15 seconds of modern, motion-graphics style video on the subject of Bitcoin.
