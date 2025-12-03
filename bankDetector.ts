/**
 * @module IranianBankDetector
 * @description Detect Iranian Banks by card number
 * @author Max Base (Refactored to TypeScript)
 */

export interface BankInfo {
  cardPrefix: number;
  bankName: string;
  bankTitle: string;
  bankLogo: string;
  color: string;
}

const IRANIAN_BANKS: readonly BankInfo[] = [
  // بانک سپه
  { cardPrefix: 589210, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' },
  { cardPrefix: 627381, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' },
  { cardPrefix: 639370, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' },
  { cardPrefix: 639599, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' },
  { cardPrefix: 636949, bankName: 'sepah', bankTitle: 'بانک سپه', bankLogo: '/images/BankLogo/sepah.svg', color: '#ffc400' },
  
  // بانک‌های فعال
  { cardPrefix: 636214, bankName: 'ayandeh', bankTitle: 'بانک آینده', bankLogo: '/images/BankLogo/ayandeh.svg', color: '#338839' },
  { cardPrefix: 502938, bankName: 'dey', bankTitle: 'بانک دی', bankLogo: '/images/BankLogo/dey.svg', color: '#0dffffff' },
  { cardPrefix: 627412, bankName: 'eghtesad_novin', bankTitle: 'بانک اقتصادنوین', bankLogo: '/images/BankLogo/eghtesad_novin.svg', color: '#1a6628' },
  { cardPrefix: 627488, bankName: 'kar_afarin', bankTitle: 'بانک کارآفرین', bankLogo: '/images/BankLogo/kar_afarin.svg', color: '#333a88' },
  { cardPrefix: 502910, bankName: 'kar_afarin', bankTitle: 'بانک کارآفرین', bankLogo: '/images/BankLogo/kar_afarin.svg', color: '#333a88' },
  { cardPrefix: 603770, bankName: 'keshavarzi', bankTitle: 'بانک کشاورزی', bankLogo: '/images/BankLogo/keshavarzi.svg', color: '#29aa9a' },
  { cardPrefix: 628023, bankName: 'maskan', bankTitle: 'بانک مسکن', bankLogo: '/images/BankLogo/maskan.svg', color: '#1a000000' },
  { cardPrefix: 606373, bankName: 'mehr_iranian', bankTitle: 'بانک قرض‌الحسنه مهر ایران', bankLogo: '/images/BankLogo/mehr_iranian.svg', color: '#1a209b' },
  { cardPrefix: 603799, bankName: 'meli', bankTitle: 'بانک ملی ایران', bankLogo: '/images/BankLogo/meli.svg', color: '#1a00e0' },
  { cardPrefix: 610433, bankName: 'mellat', bankTitle: 'بانک ملت', bankLogo: '/images/BankLogo/mellat.svg', color: '#1aba0b' },
  { cardPrefix: 622106, bankName: 'parsian', bankTitle: 'بانک پارسیان', bankLogo: '/images/BankLogo/parsian.svg', color: '#299800' },
  { cardPrefix: 502229, bankName: 'pasargad', bankTitle: 'بانک پاسارگاد', bankLogo: '/images/BankLogo/pasargad.svg', color: '#4d000000' },
  { cardPrefix: 627760, bankName: 'post_bank', bankTitle: 'پست بانک ایران', bankLogo: '/images/BankLogo/post_bank.svg', color: '#1a1476' },
  { cardPrefix: 589463, bankName: 'refah', bankTitle: 'بانک رفاه کارگران', bankLogo: '/images/BankLogo/refah.svg', color: '#0d000000' },
  { cardPrefix: 603769, bankName: 'saderat', bankTitle: 'بانک صادرات', bankLogo: '/images/BankLogo/saderat.svg', color: '#1a2d2a' },
  { cardPrefix: 621986, bankName: 'saman', bankTitle: 'بانک سامان', bankLogo: '/images/BankLogo/saman.svg', color: '#1a7dcd' },
  { cardPrefix: 639607, bankName: 'sarmayeh', bankTitle: 'بانک سرمایه', bankLogo: '/images/BankLogo/sarmayeh.svg', color: '#29bd9f' },
  { cardPrefix: 504706, bankName: 'shahr', bankTitle: 'بانک شهر', bankLogo: '/images/BankLogo/shahr.svg', color: '#29ffaf' },
  { cardPrefix: 502806, bankName: 'shahr', bankTitle: 'بانک شهر', bankLogo: '/images/BankLogo/shahr.svg', color: '#29ffaf' },
  { cardPrefix: 639346, bankName: 'sina', bankTitle: 'بانک سینا', bankLogo: '/images/BankLogo/sina.svg', color: '#1a277e' },
  { cardPrefix: 627353, bankName: 'tejarat', bankTitle: 'بانک تجارت', bankLogo: '/images/BankLogo/tejarat.svg', color: '#290fadc7' },
  { cardPrefix: 585983, bankName: 'tejarat', bankTitle: 'بانک تجارت', bankLogo: '/images/BankLogo/tejarat.svg', color: '#290fadc7' },
  { cardPrefix: 627648, bankName: 'tosee_saderat', bankTitle: 'بانک توسعه صادرات', bankLogo: '/images/BankLogo/tosee_saderat.svg', color: '#1f6d69' },
  { cardPrefix: 502908, bankName: 'tosee_taavon', bankTitle: 'بانک توسعه تعاون', bankLogo: '/images/BankLogo/tosee_taavon.svg', color: '#290076' },
  { cardPrefix: 505416, bankName: 'gardeshgari', bankTitle: 'بانک گردشگری', bankLogo: '/images/BankLogo/gardeshgari.svg', color: '#293441' },
  { cardPrefix: 628157, bankName: 'tosee', bankTitle: 'موسسه اعتباری توسعه', bankLogo: '/images/BankLogo/tosee.svg', color: '#33000000' },
  { cardPrefix: 627961, bankName: 'sanat_madan', bankTitle: 'بانک صنعت و معدن', bankLogo: '/images/BankLogo/sanat_madan.svg', color: '#339b81' },
] as const;

/**
 * Clean and extract only numeric characters from input
 */
const extractNumericOnly = (input: string | number): string => {
  return String(input).replace(/\D/g, '');
};

/**
 * Detect Iranian bank by card number
 * @param cardNumber - Card number (can include spaces or dashes)
 * @returns Bank information or undefined if not found
 */
export const detectBank = (cardNumber: string | number): BankInfo | undefined => {
  const cleanedCard = extractNumericOnly(cardNumber);
  
  if (cleanedCard.length < 6) {
    return undefined;
  }
  
  const cardPrefix = parseInt(cleanedCard.substring(0, 6), 10);
  
  return IRANIAN_BANKS.find(bank => bank.cardPrefix === cardPrefix);
};

/**
 * Get bank name from card number
 */
export const getBankName = (cardNumber: string | number): string | undefined => {
  return detectBank(cardNumber)?.bankTitle;
};

/**
 * Get bank logo URL from card number
 */
export const getBankLogo = (cardNumber: string | number): string | undefined => {
  return detectBank(cardNumber)?.bankLogo;
};

/**
 * Get bank color from card number
 */
export const getBankColor = (cardNumber: string | number): string | undefined => {
  return detectBank(cardNumber)?.color;
};

export default detectBank;

