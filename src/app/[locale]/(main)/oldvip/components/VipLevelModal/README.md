# VipLevelModal Component

Modal dialog displaying the complete VIP level system with accordion-based rank breakdown showing XP requirements for each level.

## Features

- **Full-screen Modal**: Dark backdrop with glassmorphism container
- **Accordion Interface**: Expandable/collapsible sections for each VIP rank tier
- **Rank Icons**: Visual badges for each rank (Bronze, Silver, Gold, Platinum, Diamond)
- **Level Details**: Each rank shows all VIP levels with required XP
- **XP Calculation Info**: Header section explaining how XP is earned
- **Keyboard Support**: Close with Escape key
- **Body Scroll Lock**: Prevents background scrolling when modal is open
- **Responsive Design**: Mobile-optimized layout with proper spacing

## Structure

### Rank Tiers

1. **Bronze VIP (2-7)**: 6 levels
2. **Silver VIP (8-21)**: 14 levels
3. **Gold VIP (22-37)**: 16 levels
4. **Platinum VIP (38-55)**: 18 levels
5. **Diamond VIP (56-67)**: 12 levels

### Accordion Content

Each accordion section contains:
- **Header**: Rank icon + name + level range + expand/collapse chevron
- **Table**: Two-column layout
  - Left: VIP level number with rank icon
  - Right: Required XP amount

## Props

```typescript
interface Props {
  isOpen: boolean;      // Controls modal visibility
  onClose: () => void;  // Called when modal should close
}
```

## Usage

```tsx
import VipLevelModal from '@/app/[locale]/(main)/vip/components/VipLevelModal';

function MyComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsModalOpen(true)}>
        View VIP Levels
      </button>

      <VipLevelModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
```

## Styling

### Typography
- **Title**: Gilroy-ExtraBold, 32px, white
- **Section Headings**: Gilroy-SemiBold, 18px, white
- **Info Text**: Gilroy-Medium, 14px, white/70%
- **Level Names**: Gilroy-Medium, 16px, white
- **XP Values**: Gilroy-SemiBold, 16px, white

### Layout
- **Max Width**: 850px
- **Max Height**: 90vh with scroll
- **Padding**: 24px (mobile) / 32px (desktop)
- **Gap**: 24px between sections

### Colors
- **Background**: ComponentContainer with glassmorphism
- **Accordion Sections**: rgba(255, 255, 255, 0.05)
- **Borders**: rgba(255, 255, 255, 0.1)
- **Hover**: rgba(255, 255, 255, 0.05)

## Interactions

### Close Modal
- **X Button**: Top-right close button
- **Backdrop Click**: Click outside modal
- **Escape Key**: Press Esc

### Accordion Behavior
- **Default**: Bronze rank open by default
- **Toggle**: Click rank header to expand/collapse
- **Multiple**: Multiple ranks can be open simultaneously
- **Animation**: Smooth expand/collapse with chevron rotation

## Accessibility

- Semantic HTML structure
- Keyboard navigation support (Escape to close)
- Visual feedback on interactive elements
- Screen reader friendly structure
- Focus management

## Data Structure

```typescript
interface VipLevel {
  level: number;        // VIP level number
  requiredXP: number;   // XP needed to reach this level
}

interface RankData {
  id: string;          // Unique identifier
  name: string;        // Display name
  range: string;       // Level range (e.g., "2-7")
  color: string;       // Hex color
  imageSrc: string;    // Path to rank icon
  levels: VipLevel[];  // Array of levels in this rank
}
```

## Images Required

Rank icons should be placed in `/public/images/vip/`:
- `bronze.png`
- `silver.png`
- `gold.png`
- `platinum.png`
- `diamond.png`

## Notes

- Component uses ComponentContainer for consistent styling
- XP values are formatted with locale-aware number formatting
- Level numbers are zero-padded (e.g., "VIP 02")
- Scroll behavior is locked when modal is open
- Modal is client-side rendered ('use client')

## Future Enhancements

- Add real translation support
- Dynamic XP data from API
- User's current level highlighting
- Progress indicators
- Rank benefits comparison
- Filtering/search functionality
