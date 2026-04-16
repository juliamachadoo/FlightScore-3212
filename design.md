# FlightScore Design System

## Identity
Aviation-tech, minimalist, clean, professional. Inspired by flight operations dashboards — data-dense but never cluttered. Feels like a premium fintech product built for serious travelers.

## Colors
- Primary Blue: #1E63F6
- Light Blue: #7AB8FF
- Success Green: #34C759
- Alert Red: #FF3B30
- Warn Yellow: #FF9500
- Gray 50: #F5F7FA
- Gray 200: #E1E6ED
- Gray 500: #8C8C8C
- Gray 900: #1A1A1A
- White: #FFFFFF
- Background light: #F5F7FA
- Background dark: #0D1117

## CSS Variable Mapping
--fs-primary: #1E63F6
--fs-primary-light: #7AB8FF
--fs-success: #34C759
--fs-danger: #FF3B30
--fs-warn: #FF9500
--fs-gray-50: #F5F7FA
--fs-gray-200: #E1E6ED
--fs-gray-500: #8C8C8C
--fs-gray-900: #1A1A1A

## Typography
Font: Plus Jakarta Sans (Google Fonts)
- Display: 700, 48-64px
- Heading: 600, 24-32px
- Subheading: 600, 18-20px
- Body: 400, 14-16px
- Caption: 400, 12px
- Monospace (ETKT/PNR): JetBrains Mono

## Spacing Scale
4, 8, 12, 16, 20, 24, 32, 48, 64

## Components
### Buttons
- Primary: bg #1E63F6, text white, radius 12px, px-20 py-12, font-semibold
- Secondary: border #1E63F6, text #1E63F6, bg transparent
- Danger: bg #FF3B30, text white

### Cards
- bg white (light) / #161B24 (dark)
- box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)
- border-radius: 16px
- padding: 20px

### Inputs
- border-radius: 12px
- border: 1.5px solid #E1E6ED
- focus: border #1E63F6, ring rgba(30,99,246,0.15)

### Badges
- Green: bg #34C759/12, text #1B8C3D
- Blue: bg #1E63F6/12, text #1E63F6
- Red: bg #FF3B30/12, text #CC2A20
- Yellow: bg #FF9500/12, text #CC7000

### Icons
Lucide React — outline, 2px stroke, 20x20

## Layout
- Max content width: 1200px
- Sidebar width: 240px
- Mobile breakpoint: 768px
- Grid: 12-column, gap 24px

## Motion
- Page transitions: fade + slight translateY (0→0) 200ms ease-out
- Staggered list reveals: 50ms delay between items
- Hover states: 150ms ease

## Dark Mode
Supported. Dark bg #0D1117, cards #161B24, borders rgba(255,255,255,0.06)
