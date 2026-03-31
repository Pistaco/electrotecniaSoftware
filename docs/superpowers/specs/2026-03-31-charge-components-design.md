# Design Specification: Charge Components (Positive & Negative)

## 1. Overview
The goal is to implement two fundamental UI components: `PositiveCharge` and `NegativeCharge`. These components are the building blocks for an interactive physics simulation canvas (electromagnetism). They must strictly adhere to the provided Figma design while exposing a flexible API to support future features like drag-and-drop, relative positioning, and interactive force vectors.

## 2. Architecture & Responsibilities
Both components will be implemented as purely presentational "dumb components". State management (positioning, drag logic, selection) will be handled by parent components (e.g., the Canvas).

### 2.1. Component Interface
To ensure compatibility with upcoming features, both components will implement a shared prop interface:

```typescript
export interface ChargeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Unique identifier for the charge, crucial for relative positioning commands and state tracking */
  id: string;
  /** Enables future native drag-and-drop integration */
  draggable?: boolean;
}
```
*Note: By extending `React.HTMLAttributes<HTMLDivElement>`, the components naturally accept standard event handlers (`onMouseEnter`, `onClick`, `onDragStart`) and styling (`className`, `style`) which are required for the "force arrow on hover" and "grid positioning" features.*

### 2.2. Visual Implementation
The components will be styled using Tailwind CSS v4 to match the Figma specifications pixel-perfectly.

**Shared Styles:**
- Dimensions: Exactly `48px` x `48px` (`w-12 h-12` or explicit `size-[48px]`).
- Border Radius: `12px` (`rounded-xl`).
- Border: `4px solid #f3f3f3`.
- Base Shadow: `shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]`
- Hover State: A distinct, colored glow effect using `shadow-[0px_0px_20px_0px_rgba(...)]` and `transition-shadow duration-200`.

**NegativeCharge (`NegativeCharge.tsx`):**
- Background Color: Dark Blue (`#003852`).
- Icon: Embedded SVG of a minus sign (`-`) in white.
- Hover Glow: `rgba(0,56,82,0.4)`

**PositiveCharge (`PositiveCharge.tsx`):**
- Background Color: Brownish-Orange (`#944a00`).
- Icon: Embedded SVG of a plus sign (`+`) in white.
- Hover Glow: `rgba(148,74,0,0.4)`

## 3. Data Flow
1. The Parent (Canvas) mounts `<PositiveCharge id="q1" style={{ top: 100, left: 100 }} onMouseEnter={handleHover} />`.
2. The component renders visually but delegates all interaction logic back to the parent via the standard HTML attributes it inherits.

## 4. Integration with Existing Constraints
- The project uses Next.js 15 (App Router) and Tailwind CSS v4.
- The components will be placed in a standard `components/` directory (e.g., `components/physics/Charge.tsx` or separated).

## 5. Future Proofing
- **Grid Layout:** Accepting `style` allows the parent to inject `gridColumn` and `gridRow`.
- **Drag & Drop:** The `draggable` prop readies the component for standard HTML5 DnD APIs.
- **Command System:** The `id` prop ensures every charge can be uniquely queried and referenced in spatial calculations.
