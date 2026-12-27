import type { Localized } from '../i18n/translations'

export type BrewMethod = {
  id: string
  method: Localized<string>
  time: Localized<string>
  ratio: string
  text: Localized<string>
  imageId: string
  alt: Localized<string>
}

export const brewMethods: BrewMethod[] = [
  {
    id: 'pour-over',
    method: { en: 'Pour over', fa: 'دم‌آوری فیلتری' },
    time: { en: '3–4 min', fa: '۳ تا ۴ دقیقه' },
    ratio: '1 : 15',
    text: {
      en: 'Slow spirals of water, a blooming bed of grounds, and the clearest cup we know. Our favourite way to taste a single origin.',
      fa: 'آب را آرام و مارپیچی بریز، بگذار قهوه نفس بکشد و شکوفا شود؛ شفاف‌ترین فنجانی که می‌شناسیم. روش محبوب ما برای چشیدن تک‌خاستگاه‌ها.',
    },
    imageId: '1442512595331-e89e73853f31',
    alt: {
      en: 'A gooseneck kettle pouring hot water over coffee grounds in a dripper',
      fa: 'کتری گردن‌قویی آب داغ را روی قهوه‌ی آسیاب‌شده در دریپر می‌ریزد',
    },
  },
  {
    id: 'espresso',
    method: { en: 'Espresso', fa: 'اسپرسو' },
    time: { en: '25–30 sec', fa: '۲۵ تا ۳۰ ثانیه' },
    ratio: '1 : 2',
    text: {
      en: 'A short, syrupy shot with a hazelnut crema. The House Blend was built for this — sweet first, never bitter.',
      fa: 'شاتی کوتاه و غلیظ با کرمای فندقی. «ترکیب خانه» دقیقاً برای همین ساخته شده است؛ اول شیرینی، هرگز تلخی.',
    },
    imageId: '1511920170033-f8396924c348',
    alt: {
      en: 'A portafilter filled with freshly ground espresso beside roasted beans',
      fa: 'پورتافیلتر پر از اسپرسوی تازه‌آسیاب‌شده کنار دانه‌های رُست‌شده',
    },
  },
  {
    id: 'french-press',
    method: { en: 'French press', fa: 'فرنچ‌پرس' },
    time: { en: '4 min', fa: '۴ دقیقه' },
    ratio: '1 : 12',
    text: {
      en: 'Full immersion, full body. Coarse grounds, patience, and a round, chocolatey cup for slow weekend mornings.',
      fa: 'غوطه‌وری کامل، بدنه‌ی کامل. آسیاب درشت، کمی صبر و فنجانی گرد و شکلاتی برای صبح‌های آرام آخر هفته.',
    },
    imageId: '1522992319-0365e5f11656',
    alt: {
      en: 'Freshly brewed coffee being poured into a white ceramic cup',
      fa: 'قهوه‌ی تازه‌دم در فنجان سرامیکی سفید ریخته می‌شود',
    },
  },
]

export type NavKey = 'collection' | 'finder' | 'story' | 'ritual' | 'newsletter' | 'contact'

export const navLinks: { key: NavKey; href: string }[] = [
  { key: 'collection', href: '#collection' },
  { key: 'finder', href: '#finder' },
  { key: 'story', href: '#story' },
  { key: 'ritual', href: '#ritual' },
  { key: 'contact', href: '#contact' },
]

export const footerLinks: { key: NavKey; href: string }[] = [
  ...navLinks,
  { key: 'newsletter', href: '#newsletter' },
]
