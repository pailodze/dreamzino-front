# VipBonuses Component

VIP ბონუსების grid სექცია, რომელიც აჩვენებს ხელმისაწვდომ ბონუსებს ქარდების სახით.

## სტრუქტურა

### Grid Layout
- **Mobile (< 640px):** 1 column
- **Small (640px - 1024px):** 2 columns
- **Large (1024px - 1280px):** 3 columns
- **XL (>= 1280px):** 4 columns

### Bonus Cards
თითოეული ქარდი შეიცავს:
- **Image:** 198x183px (absolute positioned, top: -86px)
- **Title:** Gilroy-ExtraBold, 20px
- **Description:** Gilroy-SemiBold, 14px, opacity 0.8
- **Button:** "View details" gradient button

## Props

არ გადაეცემა props-ები - ბონუსების მონაცემები კომპონენტში არის დეფინებული (დროებით).

## Styling

### Card
```css
width: 343px (max)
height: 241px
background: rgba(255, 255, 255, 0.08)
backdrop-filter: blur(50px)
border-radius: 12px
padding: 16px
```

### Button
```css
background: linear-gradient(0deg, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
            linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(251, 206, 4, 0.25) 100%)
box-shadow: 10px -6px 30px rgba(251, 206, 4, 0.08), 
            -28px 12px 50px rgba(255, 255, 255, 0.08)
border-radius: 10px
```

## სურათების დამატება

დაამატე სურათები `/public/images/vip/bonuses/` ფოლდერში:
- `deposit.png` (198x183px)
- `wheel.png`
- `rakeback.png`
- `cashback.png`
- `increased-rakeback.png`
- `manager.png`
- `random.png`
- `promotions.png`

## გამოყენება

```tsx
import VipBonuses from "@/app/[locale]/(main)/vip/components/VipBonuses";

// VIP page-ში
<VipBonuses />
```

## Modal Functionality

"View details" ღილაკზე დაჭერით იხსნება `VipBonusModal` კომპონენტი:
- **Content:** Bonus დეტალები sections-ებით (title + emoji bullets)
- **Image:** იგივე სურათი რაც card-ზე, absolute positioned
- **Close:** X button ან backdrop click ან Escape key
- **Styling:** Dark modal (`#2A2D3A`), glassmorphism effect

### Bonus Details Data

`bonusDetailsData.ts` ფაილი შეიცავს დეტალურ კონტენტს თითოეული ბონუსისთვის:
```typescript
BONUS_DETAILS[bonusId] = {
  sections: [
    {
      title: "Section Title",
      emoji: "🎉",
      items: [
        { emoji: "💰", text: "Detail text..." }
      ]
    }
  ]
}
```

## TODO
- [ ] სურათების დამატება `/public/images/vip/bonuses/`
- [ ] API-დან real data-ს fetch-ი (bonus cards + details)
- [x] ~~"View details" ღილაკის ფუნქციონალი~~ ✅ Modal implemented
- [ ] Translation keys-ების დამატება
- [ ] ბონუსების ხელმისაწვდომობის ლოგიკა (user rank-ის მიხედვით)
