# KYC Verification Feature - Implementation Plan

## Overview
Implement a multi-step KYC verification flow that allows users to submit identity documents for verification.

---

## User Flow Summary

```
Step 1: Info Screen → Step 2: Document Type Selection → Step 3: Document Form → Step 4: Image Upload → Step 5: Success/Pending
```

---

## Files to Create

### 1. Dialog Components
```
src/shared/components/Dialogs/KycVerificationDialog/
├── KycVerificationDialog.tsx          # Main dialog with step management
├── components/
│   ├── KycInfoStep.tsx                # Step 1: Why KYC is needed
│   ├── KycDocumentTypeStep.tsx        # Step 2: Passport/ID Card selection
│   ├── KycIdCardForm.tsx              # Step 3a: ID Card form
│   ├── KycPassportForm.tsx            # Step 3b: Passport form
│   ├── KycImageUpload.tsx             # Step 4: Image capture/upload component
│   └── KycPendingStep.tsx             # Step 5: Success/Pending state
├── hooks/
│   └── use-kyc-dialog.hook.ts         # Dialog state & submission logic
├── validations/
│   ├── kyc-id-card.validation.ts      # ID Card form validation
│   └── kyc-passport.validation.ts     # Passport form validation
└── types/
    └── kyc.types.ts                   # TypeScript interfaces
```

### 2. Service Updates
```
src/shared/services/user.service.ts    # Add KYC API methods
```

### 3. Security Page Component
```
src/shared/components/KycVerificationCard/
├── KycVerificationCard.tsx            # Card for profile/security page
└── hooks/
    └── use-kyc-status.hook.ts         # Fetch & manage KYC status
```

---

## Implementation Details

### Step 1: Register Dialog in System

**File: `src/shared/utils/dialog-manager/types/enums/dialogs-enum.ts`**
- Add `KycVerificationDialog` to enum

**File: `src/shared/utils/dialog-manager/dialog-manager.ts`**
- Add dynamic import for KycVerificationDialog

---

### Step 2: Create Type Definitions

**File: `src/shared/components/Dialogs/KycVerificationDialog/types/kyc.types.ts`**

```typescript
export type KycDocumentType = 'passport' | 'id-card';

export type KycStep = 'info' | 'document-type' | 'form' | 'pending';

export interface IKycStatus {
  verified: boolean;
  canSubmit: boolean;
  status: string;
  rejectionReason: string;
}

export interface IKycIdCardPayload {
  fullName: string;
  idFrontPhotoId: number;
  idBackPhotoId: number;
  selfiePhotoId: number;
}

export interface IKycPassportPayload {
  fullName: string;
  passportPhotoId: number;
  selfiePhotoId: number;
}

export interface IKycDialogState {
  step: KycStep;
  documentType: KycDocumentType | null;
  isLoading: boolean;
}
```

---

### Step 3: Add API Methods to User Service

**File: `src/shared/services/user.service.ts`**

Add methods:
```typescript
// Get KYC status
public async getKycStatus(): Promise<FetchResult<IKycStatus>>

// Submit ID Card KYC
public async submitIdCardKyc(data: IKycIdCardPayload): Promise<FetchResult<void>>

// Submit Passport KYC
public async submitPassportKyc(data: IKycPassportPayload): Promise<FetchResult<void>>
```

---

### Step 4: Create Validation Schemas

**File: `src/shared/components/Dialogs/KycVerificationDialog/validations/kyc-id-card.validation.ts`**

```typescript
// Validate:
// - fullName: required, min 2 chars
// - idFrontPhotoId: required, must be > 0
// - idBackPhotoId: required, must be > 0
// - selfiePhotoId: required, must be > 0
```

**File: `src/shared/components/Dialogs/KycVerificationDialog/validations/kyc-passport.validation.ts`**

```typescript
// Validate:
// - fullName: required, min 2 chars
// - passportPhotoId: required, must be > 0
// - selfiePhotoId: required, must be > 0
```

---

### Step 5: Create Dialog Components

#### 5.1 Main Dialog Container

**File: `KycVerificationDialog.tsx`**
- Manages current step state
- Renders appropriate step component
- Handles step transitions
- Uses Dialog component wrapper

#### 5.2 Info Step (Step 1)

**File: `KycInfoStep.tsx`**
- Display explanation of why KYC is required
- Benefits: faster withdrawals, higher limits, account security
- "Continue" button to proceed

#### 5.3 Document Type Selection (Step 2)

**File: `KycDocumentTypeStep.tsx`**
- Two selectable cards: Passport / ID Card
- Visual icons for each option
- Selection triggers next step

#### 5.4 ID Card Form (Step 3a)

**File: `KycIdCardForm.tsx`**
- Full Name input field
- ID Front Photo upload area (clickable)
- ID Back Photo upload area (clickable)
- Selfie Photo upload area (clickable)
- Submit button

#### 5.5 Passport Form (Step 3b)

**File: `KycPassportForm.tsx`**
- Full Name input field
- Passport Photo upload area (clickable)
- Selfie Photo upload area (clickable)
- Submit button

#### 5.6 Image Upload Component (Step 4)

**File: `KycImageUpload.tsx`**
- Reusable component for photo upload areas
- On click: Show action sheet with options:
  - "Take Photo" (opens camera via input capture)
  - "Upload Image" (opens file picker)
- Preview uploaded image
- Uses `fileService.uploadFile()` to upload
- Returns photoId to parent form
- Loading state while uploading

#### 5.7 Pending/Success Step (Step 5)

**File: `KycPendingStep.tsx`**
- Success animation/icon
- Message: "Your documents have been submitted"
- Status: "Pending Review"
- Close button

---

### Step 6: Create Dialog Hook

**File: `use-kyc-dialog.hook.ts`**

Responsibilities:
- Manage step state
- Handle document type selection
- Handle form submission
- Call appropriate API endpoint based on document type
- Handle loading/error states
- Transition to pending step on success

---

### Step 7: Create KYC Status Card for Security Page

**File: `KycVerificationCard.tsx`**
- Displays current KYC status
- States:
  - **Not Submitted**: "Verify your identity" + button to open dialog
  - **Pending**: "Verification in progress" (yellow badge)
  - **Verified**: "Identity verified" (green checkmark)
  - **Rejected**: Show rejection reason + "Try Again" button
- Uses `useKycStatus` hook to fetch status

**File: `use-kyc-status.hook.ts`**
- SWR hook to fetch `GET /user/kyc`
- Returns: status, isLoading, refetch

---

### Step 8: Integrate into Security Page

**File: `src/app/[locale]/(main)/profile/security/page.tsx`**
- Import and add `KycVerificationCard` component
- Position alongside existing security options

---

### Step 9: Integrate KYC Check into Withdraw Flow

**File: `src/shared/components/Wallet/hooks/use-wallet-hook/use-withdraw-hook.ts`**

Modify `onSubmit`:
1. Before withdrawal request, check KYC status
2. If user is not verified:
   - Open `KycVerificationDialog`
   - Stop withdrawal flow (do NOT retry after KYC completion)
3. User must manually re-initiate withdrawal after completing KYC

```typescript
// Pseudocode
const onSubmit = async (values) => {
  // Check KYC first
  const kycStatus = await userService.getKycStatus();

  if (!kycStatus.data?.verified) {
    open(DialogsEnum.KycVerificationDialog);
    return; // Stop here - user will re-submit withdrawal manually after KYC
  }

  // Proceed with withdrawal...
}
```

---

## Component Hierarchy

```
KycVerificationDialog (manages steps)
├── KycInfoStep
├── KycDocumentTypeStep
├── KycIdCardForm
│   └── KycImageUpload (x3: front, back, selfie)
├── KycPassportForm
│   └── KycImageUpload (x2: passport, selfie)
└── KycPendingStep
```

---

## UI/UX Considerations

1. **Image Upload UX**:
   - Show placeholder with upload icon
   - On click, show bottom sheet: "Take Photo" / "Upload from Gallery"
   - Show preview thumbnail after upload
   - Show loading spinner during upload
   - Allow removal/replacement of uploaded image

2. **Form Validation**:
   - Disable submit until all fields are valid
   - Show inline error messages
   - Highlight incomplete upload areas

3. **Step Navigation**:
   - Show step indicator (1/5, 2/5, etc.)
   - Allow back navigation
   - Prevent closing during submission

4. **Responsive Design**:
   - Dialog on desktop
   - Full-screen drawer on mobile (follow existing pattern)

---

## API Integration Summary

| Endpoint | Method | When Used |
|----------|--------|-----------|
| `/user/kyc` | GET | Check status on security page, before withdraw |
| `/user/kyc/id-card` | POST | Submit ID card verification |
| `/user/kyc/passport` | POST | Submit passport verification |
| `/files` | POST | Upload each photo (existing endpoint) |

---

## Implementation Order

1. Type definitions & API service methods
2. Register dialog in enum & manager
3. Create validation schemas
4. Create KycImageUpload component (reusable)
5. Create step components (Info → DocumentType → Forms → Pending)
6. Create main KycVerificationDialog with step management
7. Create KycVerificationCard for security page
8. Integrate into security page
9. Integrate KYC check into withdraw flow
10. Testing & refinements
