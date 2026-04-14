# VipBonusModal Component

Modal დიალოგი VIP ბონუსების დეტალური ინფორმაციის ჩვენებისთვის.

## Props

```typescript
interface Props {
  isOpen: boolean;           // Modal-ის ღია/დახურული state
  onClose: () => void;       // Close handler
  title: string;             // Bonus-ის სათაური
  imageSrc: string;          // Bonus-ის სურათის path
  sections: BonusSection[];  // Bonus დეტალების sections
}

interface BonusSection {
  title: string;             // Section-ის სათაური
  emoji: string;             // Section-ის emoji
  items: BonusDetail[];      // Section-ის items
}

interface BonusDetail {
  emoji: string;             // Item-ის emoji/bullet
  text: string;              // Item-ის ტექსტი
}
```

## Features

### Layout
- **Backdrop:** Dark overlay (`bg-black/60`) with backdrop blur
- **Modal Container:** Max-width 900px, dark background (`#2A2D3A`)
- **Image:** Absolute positioned at top (-86px), 198x183px
- **Close Button:** Top-right corner with X icon
- **Scrollable:** Content scrolls if too tall (max-h-90vh)

### Interactions
- **Close Methods:**
  - Click X button
  - Click backdrop
  - Press Escape key
- **Body Scroll Lock:** Prevents body scroll when modal is open
- **Click Outside:** Closes modal
- **Smooth Animations:** Hover effects on button

### Styling
- **Title:** Gilroy-ExtraBold, 32px, white
- **Section Title:** Gilroy-SemiBold, 18px with emoji
- **Content:** Gilroy-Medium, 16px with emoji bullets
- **Button:** Gradient gold button matching card design

## გამოყენება

```tsx
import VipBonusModal from "@/app/[locale]/(main)/vip/components/VipBonusModal";

const [isOpen, setIsOpen] = useState(false);

<VipBonusModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Deposit Bonus"
  imageSrc="/images/vip/bonuses/deposit.png"
  sections={[
    {
      title: "Welcome Bonus Highlights",
      emoji: "🎉",
      items: [
        { emoji: "💰", text: "1st Deposit: 100% bonus..." },
        { emoji: "💰", text: "2nd Deposit: 50% bonus..." },
      ]
    },
    {
      title: "Wagering Requirements",
      emoji: "📜",
      items: [
        { emoji: "•", text: "Details here..." }
      ]
    }
  ]}
/>
```

## Accessibility

- **Keyboard Support:** Escape key closes modal
- **Focus Management:** Focus trapped within modal when open
- **Click Outside:** Closes modal (standard UX pattern)
- **Scroll Lock:** Body scroll disabled when modal open

## Responsive

- **Mobile:** Full width with padding, scrollable content
- **Desktop:** Max-width 900px, centered
- **Image:** Stays positioned at top on all screens
