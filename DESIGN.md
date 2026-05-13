# PhysioFlow Modular Premium Design System

## 1. Creative North Star: "The Clinical Sanctuary"
The design system for PhysioFlow is not just a utility; it is a **Clinical Sanctuary**. We move away from the "flat and simple" aesthetic of version 1 toward a high-fidelity, modular experience that feels like a premium medical assistant.

The "Creative North Star" is **Dynamic Vitality**. The app should feel alive, professional, and trustworthy. We achieve this through:
- **Intentional Asymmetry**: Breaking the standard grid to create a bespoke, editorial feel.
- **Glassmorphism**: Using light and blur to create depth and focus.
- **Modular Blocks**: Every piece of content is a "module"—a self-contained card that suggests a systematic, organized approach to recovery.

## 2. Color Palette: "Vital Sage & Obsidian"
We shift from a single sage green to a layered, sophisticated palette.

- **Primary (Vibrant Sage):** `#6B8E23` (OliveDrab) or `#2E8B57` (SeaGreen) — Used for progress and success.
- **Secondary (Deep Teal):** `#006064` — Used for depth and trust.
- **Surface (Pearl White):** `#FDFCFB` — Main background.
- **Glass Card:** `rgba(255, 255, 255, 0.7)` with `backdrop-filter: blur(20px)`.
- **Text (Slate):** `#1E293B` — High legibility.

## 3. Typography: "The Editorial Voice"
- **Headlines (Outfit):** Geometric, friendly, and authoritative. Use `Outfit` for all H1-H3.
- **Body (Inter):** Clean, systematic, and highly legible. Use `Inter` for all instructions and metadata.
- **Contrast**: Large headlines (40px+) paired with small, tracked-out labels (12px, +0.05em tracking).

## 4. Layout: "Modular Systematic"
- **The "No-Line" Rule**: Avoid 1px solid borders. Define sections through background shifts and soft elevation.
- **Modular Cards**: All exercises, programs, and metrics are housed in cards with a `24px` (1.5rem) border radius.
- **Breathing Room**: Increase vertical spacing to `40px` (2.5rem) between modules to allow the content to breathe.

## 5. Illustration Style: "Source of Truth"
- **Accuracy**: Anatomically correct 2D vectors.
- **Consistency**: All characters must follow the same proportions and clothing (Sage Green top, Charcoal bottoms).
- **Presentation**: Exercises are framed within a "Focus Module"—a soft-shadowed card that isolates the movement from the rest of the UI.

## 6. UI Components
- **Primary Buttons**: Solid Vibrant Sage with a subtle glow. `24px` radius.
- **Status Indicators**: Pill-shaped badges with low-opacity backgrounds (e.g., 10% opacity green for "Completed").
- **Navigation**: A floating, glassmorphic dock at the bottom of the screen.
