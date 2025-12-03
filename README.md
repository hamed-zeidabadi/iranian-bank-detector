# Iranian Bank Detector

[![npm version](https://img.shields.io/npm/v/iranian-bank-detector.svg)](https://www.npmjs.com/package/iranian-bank-detector)
[![npm downloads](https://img.shields.io/npm/dm/iranian-bank-detector.svg)](https://www.npmjs.com/package/iranian-bank-detector)
[![Build Status](https://github.com/BaseMax/iranian-bank-detector/workflows/CI/badge.svg)](https://github.com/BaseMax/iranian-bank-detector/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)

Detect Iranian banks from card numbers with Luhn validation, formatting, and full TypeScript support.

## Features

- 🏦 Detect Iranian banks from card numbers (31+ banks, 35+ prefixes)
- ✅ Validate card numbers using Luhn algorithm
- 📝 Format card numbers for display
- 🔒 Mask card numbers for security
- 📦 Zero dependencies
- 🎯 Full TypeScript support
- 🌳 Tree-shakeable
- ⚡ Fast and lightweight (< 10KB minified)

## Installation

```bash
# npm
npm install iranian-bank-detector

# yarn
yarn add iranian-bank-detector

# pnpm
pnpm add iranian-bank-detector

# bun
bun add iranian-bank-detector
```

## Quick Start

```typescript
import detectBank from 'iranian-bank-detector';

const bank = detectBank('6037991234567890');
console.log(bank);
// {
//   cardPrefix: 603799,
//   bankName: 'meli',
//   bankTitle: 'بانک ملی ایران',
//   bankLogo: '/images/BankLogo/meli.svg',
//   color: '#1a00e0'
// }
```

## Usage

### Bank Detection

```typescript
import { detectBank, getBankName, getBankLogo, getBankColor } from 'iranian-bank-detector';

// Detect bank from card number
const bank = detectBank('6037-9912-3456-7890'); // Works with dashes
const bank2 = detectBank('6037 9912 3456 7890'); // Works with spaces
const bank3 = detectBank(6037991234567890); // Works with numbers

// Get specific bank info
const name = getBankName('6037991234567890'); // 'بانک ملی ایران'
const logo = getBankLogo('6037991234567890'); // '/images/BankLogo/meli.svg'
const color = getBankColor('6037991234567890'); // '#1a00e0'
```

### Card Validation

```typescript
import { validateCard, validateLuhn, isValidCard } from 'iranian-bank-detector';

// Full validation
const result = validateCard('6037991234567890');
console.log(result);
// {
//   isValid: true,
//   isLuhnValid: true,
//   isLengthValid: true,
//   bank: { ... }
// }

// Luhn validation only
const isLuhnValid = validateLuhn('6037991234567890'); // true

// Quick validation check
const isValid = isValidCard('6037991234567890'); // true
```

### Card Formatting

```typescript
import { formatWithSpaces, formatWithDashes, formatCard, maskCard } from 'iranian-bank-detector';

// Format with spaces
formatWithSpaces('6037991234567890'); // '6037 9912 3456 7890'

// Format with dashes
formatWithDashes('6037991234567890'); // '6037-9912-3456-7890'

// Custom formatting
formatCard('6037991234567890', { separator: '.', groupSize: 4 }); // '6037.9912.3456.7890'

// Mask for security (shows first 6 and last 4)
maskCard('6037991234567890'); // '6037 99** **** 7890'
```

### Bank Lookup

```typescript
import { getAllBanks, getBankByName, getBankPrefixes } from 'iranian-bank-detector';

// Get all supported banks
const banks = getAllBanks();
console.log(banks.length); // 35+

// Get bank by name
const meli = getBankByName('meli');
console.log(meli?.bankTitle); // 'بانک ملی ایران'

// Get all prefixes for a bank
const sepahPrefixes = getBankPrefixes('sepah');
console.log(sepahPrefixes); // [589210, 627381, 639370, 639599, 636949]
```

## API Reference

### Types

```typescript
interface BankInfo {
  cardPrefix: number;    // 6-digit BIN/IIN
  bankName: string;      // English identifier
  bankTitle: string;     // Persian name
  bankLogo: string;      // Logo path
  color: string;         // Brand color (hex)
}

interface ValidationResult {
  isValid: boolean;      // Overall validity
  isLuhnValid: boolean;  // Luhn checksum valid
  isLengthValid: boolean; // 16 digits
  bank?: BankInfo;       // Detected bank
}

interface FormatOptions {
  separator?: string;    // Default: ' '
  groupSize?: number;    // Default: 4
}

type CardInput = string | number | null | undefined;
```

### Functions

| Function | Description | Returns |
|----------|-------------|---------|
| `detectBank(cardNumber)` | Detect bank from card number | `BankInfo \| undefined` |
| `getBankName(cardNumber)` | Get Persian bank name | `string \| undefined` |
| `getBankLogo(cardNumber)` | Get bank logo path | `string \| undefined` |
| `getBankColor(cardNumber)` | Get bank brand color | `string \| undefined` |
| `getAllBanks()` | Get all supported banks | `BankInfo[]` |
| `getBankByName(name)` | Get bank by English name | `BankInfo \| undefined` |
| `getBankPrefixes(bankName)` | Get all prefixes for a bank | `number[]` |
| `validateLuhn(cardNumber)` | Validate Luhn checksum | `boolean` |
| `validateCard(cardNumber)` | Full card validation | `ValidationResult` |
| `isValidCard(cardNumber)` | Quick validity check | `boolean` |
| `formatWithSpaces(cardNumber)` | Format with spaces | `string` |
| `formatWithDashes(cardNumber)` | Format with dashes | `string` |
| `formatCard(cardNumber, options)` | Custom formatting | `string` |
| `maskCard(cardNumber)` | Mask middle digits | `string` |

## Supported Banks

| Bank | Persian Name | Prefixes |
|------|-------------|----------|
| Meli | بانک ملی ایران | 603799 |
| Mellat | بانک ملت | 610433 |
| Saderat | بانک صادرات | 603769 |
| Tejarat | بانک تجارت | 627353, 585983 |
| Sepah | بانک سپه | 589210, 627381, 639370, 639599, 636949 |
| Parsian | بانک پارسیان | 622106 |
| Pasargad | بانک پاسارگاد | 502229 |
| Saman | بانک سامان | 621986 |
| Keshavarzi | بانک کشاورزی | 603770 |
| Maskan | بانک مسکن | 628023 |
| ... | ... | ... |

See full list in source code.

## CommonJS Usage

```javascript
const { detectBank, validateCard } = require('iranian-bank-detector');

const bank = detectBank('6037991234567890');
console.log(bank.bankTitle); // 'بانک ملی ایران'
```

## License

MIT © [Max Base](https://github.com/BaseMax)

---


# تشخیص بانک ایرانی

پکیج تشخیص بانک‌های ایرانی از روی شماره کارت با اعتبارسنجی Luhn، فرمت‌بندی و پشتیبانی کامل TypeScript.

## ویژگی‌ها

- 🏦 تشخیص بانک‌های ایرانی از شماره کارت (۳۱+ بانک، ۳۵+ پیشوند)
- ✅ اعتبارسنجی شماره کارت با الگوریتم Luhn
- 📝 فرمت‌بندی شماره کارت برای نمایش
- 🔒 مخفی‌سازی شماره کارت برای امنیت
- 📦 بدون وابستگی خارجی
- 🎯 پشتیبانی کامل TypeScript
- 🌳 قابلیت Tree-shaking
- ⚡ سریع و سبک (کمتر از ۱۰ کیلوبایت)

## نصب

```bash
# npm
npm install iranian-bank-detector

# yarn
yarn add iranian-bank-detector

# pnpm
pnpm add iranian-bank-detector

# bun
bun add iranian-bank-detector
```

## استفاده سریع

```typescript
import detectBank from 'iranian-bank-detector';

const bank = detectBank('6037991234567890');
console.log(bank.bankTitle); // 'بانک ملی ایران'
```

## مثال‌ها

### تشخیص بانک

```typescript
import { detectBank, getBankName } from 'iranian-bank-detector';

// تشخیص بانک از شماره کارت
const bank = detectBank('6037-9912-3456-7890');
console.log(bank?.bankTitle); // 'بانک ملی ایران'

// دریافت نام بانک
const name = getBankName('6037991234567890');
console.log(name); // 'بانک ملی ایران'
```

### اعتبارسنجی کارت

```typescript
import { validateCard, isValidCard } from 'iranian-bank-detector';

// اعتبارسنجی کامل
const result = validateCard('6037991234567890');
console.log(result.isValid); // true

// بررسی سریع
const isValid = isValidCard('6037991234567890');
console.log(isValid); // true
```

### فرمت‌بندی کارت

```typescript
import { formatWithSpaces, maskCard } from 'iranian-bank-detector';

// فرمت با فاصله
const formatted = formatWithSpaces('6037991234567890');
console.log(formatted); // '6037 9912 3456 7890'

// مخفی‌سازی
const masked = maskCard('6037991234567890');
console.log(masked); // '6037 99** **** 7890'
```

## بانک‌های پشتیبانی شده

- بانک ملی ایران
- بانک ملت
- بانک صادرات
- بانک تجارت
- بانک سپه
- بانک پارسیان
- بانک پاسارگاد
- بانک سامان
- بانک کشاورزی
- بانک مسکن
- و بسیاری دیگر...

## مجوز

MIT
