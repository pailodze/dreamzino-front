# BonusTable Component

VIP Bonus-ების ხელმისაწვდომობის ცხრილი რომელიც აჩვენებს რომელი bonus რომელ rank-ზეა ხელმისაწვდომი.

## Props

```typescript
interface Props {
  userLevel?: IVipLevel; // User's current VIP level
}
```

## სტრუქტურა

### Bonus Types (მარცხენა სვეტი)
- 🎁 Birthday Bonus
- 🎰 Crypto Wheel
- 💝 Increased Rakeback
- 💰 Monthly Cashback
- 💝 Reload Bonus
- 🏆 Dedicated Vip Manager
- 👔 Random Bonuses
- 🚀 Exclusive Promotion

### Ranks (Header)
1. **Bronze** - ნარინჯი/ყავისფერი (#CD7F32)
2. **Silver** - რუხი (#C0C0C0)
3. **Gold** - ყვითელი (#FFD700)
4. **Platinum** - ვარდისფერი (#E91E63)
5. **Diamond** - ლურჯი (#2196F3)

## სურათების დამატება

### Rank Badge Icons
Header-ში rank badge-ების placeholder-ების შესაცვლელად:
1. დაამატე სურათები `/public/images/vip/ranks/` ფოლდერში:
   - `bronze-badge.png`
   - `silver-badge.png`
   - `gold-badge.png`
   - `platinum-badge.png`
   - `diamond-badge.png`

2. BonusTable.tsx-ში შეცვალე placeholder (⬡) `Image` კომპონენტით

### Bonus Icon Images (Optional)
თუ გსურს emoji-ების შეცვლა იმიჯებით:
1. დაამატე იმიჯები `/public/images/vip/bonuses/` ფოლდერში
2. შეცვალე emoji-ები `Image` კომპონენტებით

## გამოყენება

```tsx
import BonusTable from "@/app/[locale]/(main)/vip/components/BonusTable";

// VIP page-ში user level-ის გადაცემით
<BonusTable userLevel={level.data} />
```

## აქტიური Column Highlighting

კომპონენტი ავტომატურად განსაზღვრავს აქტიურ rank column-ს `userLevel.level.number`-ის მიხედვით:
- `level.number = 0` → Bronze column მუქი (#1D1D1D)
- `level.number = 1` → Silver column მუქი
- `level.number = 2` → Gold column მუქი
- და ა.შ.

დანარჩენი column-ები რჩება გამჭვირვალე (transparent), რათა ComponentContainer-ის background გამოჩნდეს.

## Styling

- **Container:** `ComponentContainer` wrapper-ით (`bg-white/[0.08]` + backdrop-blur)
- **Border Radius:** `12px` ყველა კუთხეზე
- **Typography:** Gilroy fonts (SemiBold 18px headers, Medium 16-18px content)
- **Padding:** `px-6 py-8` (24px horizontal, 32px vertical)
- **Active Column:** `bg-[#1D1D1D]` მუქი ყავისფერი
- **Inactive Columns:** transparent (ComponentContainer background ჩანს)
- **Sticky Column:** "Bonus type" სვეტი frozen არის (`position: sticky; left: 0`) horizontal scroll-ის დროს

## Availability Matrix

ცხრილში ვარსკვლავები (★) აჩვენებს ხელმისაწვდომობას:
- ★ (rank color) = ხელმისაწვდომია
- --- = არ არის ხელმისაწვდომი

ამჟამად კონფიგურაცია:
- Birthday, Wheel, Rakeback, Cashback: ყველა rank-ზე ხელმისაწვდომი
- Reload: მხოლოდ Platinum-ზე
- Level Up, VIP Host, Free Withdrawal: ჯერ არცერთ rank-ზე (მოგვიანებით დაემატება)
