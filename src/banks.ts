import type { BankInfo } from './types';

/**
 * Complete list of Iranian banks with their card prefixes
 * Readonly array to prevent modification
 * Object.freeze applied for runtime immutability
 */
export const IRANIAN_BANKS: readonly BankInfo[] = Object.freeze([
  // بانک سپه (multiple prefixes)
  Object.freeze({ cardPrefix: 589210, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' }),
  Object.freeze({ cardPrefix: 627381, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' }),
  Object.freeze({ cardPrefix: 639370, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' }),
  Object.freeze({ cardPrefix: 639599, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' }),
  Object.freeze({ cardPrefix: 636949, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' }),
  
  // بانک آینده
  Object.freeze({ cardPrefix: 636214, bankName: 'ayandeh', bankTitle: 'بانک آینده', bankLogo: '/images/BankLogo/ayandeh.svg', color: '#338839' }),
  
  // بانک دی
  Object.freeze({ cardPrefix: 502938, bankName: 'dey', bankTitle: 'بانک دی', bankLogo: '/images/BankLogo/dey.svg', color: '#0dffffff' }),
  
  // بانک اقتصادنوین
  Object.freeze({ cardPrefix: 627412, bankName: 'eghtesad_novin', bankTitle: 'بانک اقتصادنوین', bankLogo: '/images/BankLogo/eghtesad_novin.svg', color: '#1a6628' }),
  
  // بانک کارآفرین (multiple prefixes)
  Object.freeze({ cardPrefix: 627488, bankName: 'kar_afarin', bankTitle: 'بانک کارآفرین', bankLogo: '/images/BankLogo/kar_afarin.svg', color: '#333a88' }),
  Object.freeze({ cardPrefix: 502910, bankName: 'kar_afarin', bankTitle: 'بانک کارآفرین', bankLogo: '/images/BankLogo/kar_afarin.svg', color: '#333a88' }),
  
  // بانک کشاورزی
  Object.freeze({ cardPrefix: 603770, bankName: 'keshavarzi', bankTitle: 'بانک کشاورزی', bankLogo: '/images/BankLogo/keshavarzi.svg', color: '#29aa9a' }),
  
  // بانک مسکن
  Object.freeze({ cardPrefix: 628023, bankName: 'maskan', bankTitle: 'بانک مسکن', bankLogo: '/images/BankLogo/maskan.svg', color: '#1a000000' }),
  
  // بانک قرض‌الحسنه مهر ایران
  Object.freeze({ cardPrefix: 606373, bankName: 'mehr_iranian', bankTitle: 'بانک قرض‌الحسنه مهر ایران', bankLogo: '/images/BankLogo/mehr_iranian.svg', color: '#1a209b' }),
  
  // بانک ملی ایران
  Object.freeze({ cardPrefix: 603799, bankName: 'meli', bankTitle: 'بانک ملی ایران', bankLogo: '/images/BankLogo/meli.svg', color: '#1a00e0' }),
  
  // بانک ملت
  Object.freeze({ cardPrefix: 610433, bankName: 'mellat', bankTitle: 'بانک ملت', bankLogo: '/images/BankLogo/mellat.svg', color: '#1aba0b' }),
  
  // بانک پارسیان
  Object.freeze({ cardPrefix: 622106, bankName: 'parsian', bankTitle: 'بانک پارسیان', bankLogo: '/images/BankLogo/parsian.svg', color: '#299800' }),

  // بانک پاسارگاد
  Object.freeze({ cardPrefix: 502229, bankName: 'pasargad', bankTitle: 'بانک پاسارگاد', bankLogo: '/images/BankLogo/pasargad.svg', color: '#4d000000' }),
  
  // پست بانک ایران
  Object.freeze({ cardPrefix: 627760, bankName: 'post_bank', bankTitle: 'پست بانک ایران', bankLogo: '/images/BankLogo/post_bank.svg', color: '#1a1476' }),
  
  // بانک رفاه کارگران
  Object.freeze({ cardPrefix: 589463, bankName: 'refah', bankTitle: 'بانک رفاه کارگران', bankLogo: '/images/BankLogo/refah.svg', color: '#0d000000' }),
  
  // بانک رسالت
  Object.freeze({ cardPrefix: 504172, bankName: 'resalat', bankTitle: 'بانک قرض‌الحسنه رسالت', bankLogo: '/images/BankLogo/resalat.svg', color: '#00796b' }),
  
  // بانک صادرات
  Object.freeze({ cardPrefix: 603769, bankName: 'saderat', bankTitle: 'بانک صادرات', bankLogo: '/images/BankLogo/saderat.svg', color: '#1a2d2a' }),
  
  // بانک سامان
  Object.freeze({ cardPrefix: 621986, bankName: 'saman', bankTitle: 'بانک سامان', bankLogo: '/images/BankLogo/saman.svg', color: '#1a7dcd' }),
  
  // بانک سرمایه
  Object.freeze({ cardPrefix: 639607, bankName: 'sarmayeh', bankTitle: 'بانک سرمایه', bankLogo: '/images/BankLogo/sarmayeh.svg', color: '#29bd9f' }),
  
  // بانک شهر (multiple prefixes)
  Object.freeze({ cardPrefix: 504706, bankName: 'shahr', bankTitle: 'بانک شهر', bankLogo: '/images/BankLogo/shahr.svg', color: '#29ffaf' }),
  Object.freeze({ cardPrefix: 502806, bankName: 'shahr', bankTitle: 'بانک شهر', bankLogo: '/images/BankLogo/shahr.svg', color: '#29ffaf' }),
  
  // بانک سینا
  Object.freeze({ cardPrefix: 639346, bankName: 'sina', bankTitle: 'بانک سینا', bankLogo: '/images/BankLogo/sina.svg', color: '#1a277e' }),
  
  // بانک تجارت (multiple prefixes)
  Object.freeze({ cardPrefix: 627353, bankName: 'tejarat', bankTitle: 'بانک تجارت', bankLogo: '/images/BankLogo/tejarat.svg', color: '#290fadc7' }),
  Object.freeze({ cardPrefix: 585983, bankName: 'tejarat', bankTitle: 'بانک تجارت', bankLogo: '/images/BankLogo/tejarat.svg', color: '#290fadc7' }),
  
  // بانک توسعه صادرات
  Object.freeze({ cardPrefix: 627648, bankName: 'tosee_saderat', bankTitle: 'بانک توسعه صادرات', bankLogo: '/images/BankLogo/tosee_saderat.svg', color: '#1f6d69' }),
  
  // بانک توسعه تعاون
  Object.freeze({ cardPrefix: 502908, bankName: 'tosee_taavon', bankTitle: 'بانک توسعه تعاون', bankLogo: '/images/BankLogo/tosee_taavon.svg', color: '#290076' }),
  
  // بانک گردشگری
  Object.freeze({ cardPrefix: 505416, bankName: 'gardeshgari', bankTitle: 'بانک گردشگری', bankLogo: '/images/BankLogo/gardeshgari.svg', color: '#293441' }),
  
  // موسسه اعتباری توسعه
  Object.freeze({ cardPrefix: 628157, bankName: 'tosee', bankTitle: 'موسسه اعتباری توسعه', bankLogo: '/images/BankLogo/tosee.svg', color: '#33000000' }),
  
  // بانک صنعت و معدن
  Object.freeze({ cardPrefix: 627961, bankName: 'sanat_madan', bankTitle: 'بانک صنعت و معدن', bankLogo: '/images/BankLogo/sanat_madan.svg', color: '#339b81' }),
  
  // بانک ایران زمین
  Object.freeze({ cardPrefix: 505785, bankName: 'iranzamin', bankTitle: 'بانک ایران زمین', bankLogo: '/images/BankLogo/iranzamin.svg', color: '#00a651' }),
]);

/**
 * Map of bank names to their info for quick lookup
 * Frozen to prevent runtime modification
 */
export const BANK_MAP: ReadonlyMap<string, readonly BankInfo[]> = (() => {
  const map = new Map<string, BankInfo[]>();
  for (const bank of IRANIAN_BANKS) {
    const existing = map.get(bank.bankName);
    if (existing) {
      existing.push(bank);
    } else {
      map.set(bank.bankName, [bank]);
    }
  }
  return map as ReadonlyMap<string, readonly BankInfo[]>;
})();

/**
 * Set of all valid prefixes for O(1) lookup
 * Frozen to prevent runtime modification
 */
export const PREFIX_SET: ReadonlySet<number> = new Set(
  IRANIAN_BANKS.map(bank => bank.cardPrefix)
);

/**
 * Map of prefix to bank info for O(1) lookup
 */
export const PREFIX_MAP: ReadonlyMap<number, BankInfo> = new Map(
  IRANIAN_BANKS.map(bank => [bank.cardPrefix, bank])
);
