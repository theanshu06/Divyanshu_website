# Design System Reference

## Color Palette

### Primary Colors
```
Barn Deep    #1E120A  - Main dark background
Barn         #3A2618  - Secondary dark
Rust         #B44D1F  - Warm accent
Rust Deep    #86360F  - Dark rust accent
Wheat        #D19A3A  - Golden highlight
Wheat Deep   #A87621  - Dark wheat
Moss         #5C6B3F  - Green accent
Moss Deep    #3F4A2A  - Dark moss
```

### Neutral Colors
```
Ink          #241A11  - Main text
Ink Soft     #62553F  - Secondary text
Paper        #F8F2E3  - Light background
Parchment    #EFE5CE  - Medium background
Parchment D  #E3D4B0  - Medium-dark background
```

## Typography

### Font Stack
```css
Display: "Newsreader", "Georgia", serif
Body:    "Outfit", "Segoe UI", Arial, sans-serif
```

### Font Sizes (Responsive)
```
--text-xs:  0.8125rem
--text-sm:  0.9375rem
--text-base: 1.0625rem
--text-lg:  1.25rem
--text-xl:  1.55rem
--text-2xl: 2.1rem
--text-3xl: clamp(2.1rem, 4.2vw, 3.5rem)
--text-4xl: clamp(2.6rem, 6vw, 5.2rem)
```

## Spacing System

```
--sp-1: 0.25rem   (4px)
--sp-2: 0.5rem    (8px)
--sp-3: 0.75rem   (12px)
--sp-4: 1rem      (16px)
--sp-5: 1.5rem    (24px)
--sp-6: 2rem      (32px)
--sp-7: 3rem      (48px)
--sp-8: 4.5rem    (72px)
--sp-9: 7rem      (112px)
--sp-10: 9rem     (144px)
```

## Components

### Buttons
#### Primary Button
- Background: Wheat (#D19A3A)
- Text: Barn Deep (#1E120A)
- Hover: #E2AE55
- Shadow: 0 14px 26px -12px rgba(209, 154, 58, 0.85)
- Rounded: 999px
- Padding: 1rem 1.9rem

#### Outline Button
- Border: Current text color
- Background: Transparent
- Hover: Semi-transparent white bg
- Rounded: 999px

### Eyebrow Labels
- Font: Outfit, 0.78rem
- Color: Rust Deep (#86360F)
- Transform: uppercase
- Letter-spacing: 0.18em
- With decorative line before text

### Cards
- Border: 1px solid Line (#3A2618 at 18% opacity)
- Radius: 12-20px
- Shadow: 0 22px 44px -22px rgba(30, 18, 10, 0.55)
- Hover: Smooth lift and shadow increase

### Forms
- Input: Outfit, 1.0625rem
- Padding: 0.75rem 1rem
- Border: 1.5px solid Line
- Border-radius: 8px
- Focus: Border in Wheat, shadow with Wheat
- Placeholder: Ink at 40% opacity

## Animations

### Timing Functions
- Ease: cubic-bezier(0.22, 0.61, 0.36, 1)
- Duration: 0.25s to 0.8s typical

### Keyframes
1. **kenburns**: Scale 1 → 1.09 → 1 over 18-24s
2. **marquee**: Infinite horizontal scroll
3. **cue-drop**: Dot drops with fade in/out
4. **reveal-up**: Fade + Y offset
5. **reveal-left/right**: Fade + X offset
6. **reveal-scale**: Fade + scale 0.95 → 1

## Layout Patterns

### Container
- Max-width: 1220px
- Padding: 0 var(--sp-5)
- Centered with auto margins

### Section
- Padding: var(--sp-9) 0
- Background options: 
  - On paper: var(--paper)
  - On cream: var(--parchment-deep)
  - On barn: var(--barn-deep)
  - On forest: var(--barn-deep)

### Grid-2
- 2 columns on desktop
- Stacks on mobile
- Gap: var(--sp-8)
- Items centered vertically
- Reverse option available

### Hero Section
- Full viewport height
- Overlay gradient
- Kenburns background animation
- Scroll cue at bottom

## Shadows

- Shadow Soft: 0 22px 44px -22px rgba(30, 18, 10, 0.55)
- Shadow Panel: 0 18px 40px -14px rgba(30, 18, 10, 0.45)
- Wheat Shadow: 16px 16px 0 rgba(209, 154, 58, 0.42)

## Border/Line
- Line: rgba(36, 26, 17, 0.18)
- Line Soft: rgba(36, 26, 17, 0.1)
- Thickness: 1-1.5px
- Radius: 8-20px typical

## Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 900px
- Desktop: > 900px
