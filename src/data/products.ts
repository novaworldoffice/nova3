import type { Localized } from '../i18n/translations'

export type Category = 'blends' | 'single' | 'filter' | 'decaf'

export type Product = {
  id: string
  name: Localized<string>
  category: Category
  promise: Localized<string>
  description: Localized<string>
  notes: Localized<string[]>
  origin: Localized<string>
  /** Roast darkness, 1 (light) – 5 (dark). */
  roast: 1 | 2 | 3 | 4 | 5
  /** Perceived bitterness in the cup, 1 (very mild) – 5 (very bold). Measured separately from roast. */
  bitterness: 1 | 2 | 3 | 4 | 5
  /** Body / weight in the mouth, 1 (delicate) – 5 (heavy). */
  body: 1 | 2 | 3 | 4 | 5
  price: number
  tag?: Localized<string>
  /** Extra search terms in both languages (methods, moods, synonyms). */
  keywords: string
  imageId: string
  alt: Localized<string>
}

export const products: Product[] = [
  {
    id: 'ethiopia-guji',
    name: { en: 'Ethiopia Guji', fa: 'اتیوپی گوجی' },
    category: 'single',
    promise: { en: 'Floral & bright', fa: 'گلی و شفاف' },
    description: { en: 'A luminous highland coffee that tastes like morning light — delicate, sweet, and quietly floral.', fa: 'قهوه‌ای از ارتفاعات که طعم نور صبح را می‌دهد؛ لطیف، شیرین و با عطر ملایم گل‌ها.' },
    notes: { en: ['Jasmine', 'Peach', 'Honey'], fa: ['یاس', 'هلو', 'عسل'] },
    origin: { en: 'Guji, Ethiopia · 2,100 m', fa: 'گوجی، اتیوپی · ۲٬۱۰۰ متر' },
    roast: 2,
    bitterness: 1,
    body: 2,
    price: 900000,
    tag: { en: 'New harvest', fa: 'برداشت تازه' },
    keywords: 'floral bright light filter pour over africa گلی شفاف روشن فیلتری آفریقا',
    imageId: '1495474472287-4d71bcdd2085',
    alt: { en: 'A cup of filter coffee beside scattered roasted beans on a warm wooden table', fa: 'فنجان قهوه‌ی فیلتری کنار دانه‌های رُست‌شده روی میز چوبی گرم' },
  },
  {
    id: 'house-blend',
    name: { en: 'The House Blend', fa: 'ترکیب خانه' },
    category: 'blends',
    promise: { en: 'Warm & round', fa: 'گرم و گرد' },
    description: { en: 'Our signature everyday coffee — chocolatey, comforting, and forgiving in any brewer.', fa: 'قهوه‌ی امضادار هر روز ما؛ شکلاتی، دلنشین و با هر روش دم‌آوری مهربان.' },
    notes: { en: ['Chocolate', 'Caramel', 'Hazelnut'], fa: ['شکلات', 'کارامل', 'فندق'] },
    origin: { en: 'Brazil · Colombia · Ethiopia', fa: 'برزیل · کلمبیا · اتیوپی' },
    roast: 3,
    bitterness: 3,
    body: 4,
    price: 800000,
    tag: { en: 'Our signature', fa: 'امضای ما' },
    keywords: 'espresso classic chocolate signature everyday اسپرسو کلاسیک شکلات امضا هرروزه',
    imageId: '1447933601403-0c6688de566e',
    alt: { en: 'Freshly roasted coffee beans spilling around a ceramic cup', fa: 'دانه‌های تازه‌رُست‌شده دور فنجان سرامیکی پخش شده‌اند' },
  },
  {
    id: 'colombia-huila',
    name: { en: 'Colombia Huila', fa: 'کلمبیا اویلا' },
    category: 'single',
    promise: { en: 'Sweet & balanced', fa: 'شیرین و متعادل' },
    description: { en: 'An easy-drinking classic with panela sweetness and a soft cocoa finish.', fa: 'کلاسیکی خوش‌نوش با شیرینی پانلا و پایانی نرم از کاکائو.' },
    notes: { en: ['Panela', 'Red apple', 'Cocoa'], fa: ['پانلا', 'سیب سرخ', 'کاکائو'] },
    origin: { en: 'Huila, Colombia · 1,700 m', fa: 'اویلا، کلمبیا · ۱٬۷۰۰ متر' },
    roast: 3,
    bitterness: 2,
    body: 3,
    price: 850000,
    keywords: 'sweet balanced apple cocoa classic شیرین متعادل سیب کاکائو کلاسیک',
    imageId: '1509042239860-f550ce710b93',
    alt: { en: 'A latte with delicate foam art in a handmade ceramic cup', fa: 'لاته با نقش ظریف فوم در فنجان سرامیکی دست‌ساز' },
  },
  {
    id: 'golden-hour',
    name: { en: 'Golden Hour', fa: 'ساعت طلایی' },
    category: 'filter',
    promise: { en: 'Soft & golden', fa: 'نرم و طلایی' },
    description: { en: 'A gentle filter coffee for slow afternoons — stone fruit, vanilla, and a silky finish.', fa: 'قهوه‌ی فیلتری ملایمی برای عصرهای آرام؛ میوه‌های هسته‌دار، وانیل و پایانی ابریشمی.' },
    notes: { en: ['Apricot', 'Vanilla', 'Toasted almond'], fa: ['زردآلو', 'وانیل', 'بادام برشته'] },
    origin: { en: 'Ethiopia · Guatemala', fa: 'اتیوپی · گواتمالا' },
    roast: 2,
    bitterness: 1,
    body: 2,
    price: 850000,
    tag: { en: 'Limited', fa: 'محدود' },
    keywords: 'filter light soft vanilla apricot pour over فیلتری روشن نرم وانیل زردآلو',
    imageId: '1541167760496-1628856ab772',
    alt: { en: 'Golden latte art swirling in a cup held in warm afternoon light', fa: 'نقش طلایی لاته در فنجانی زیر نور گرم عصر' },
  },
  {
    id: 'sumatra-mandheling',
    name: { en: 'Sumatra Mandheling', fa: 'سوماترا ماندلینگ' },
    category: 'single',
    promise: { en: 'Deep & earthy', fa: 'عمیق و خاکی' },
    description: { en: 'Our darkest, boldest cup — heavy-bodied, low in acidity, and unapologetically intense.', fa: 'تیره‌ترین و پررنگ‌ترین فنجان ما؛ بدنه‌ای سنگین، اسیدیته‌ای کم و شدتی بی‌پرده.' },
    notes: { en: ['Dark cocoa', 'Cedar', 'Molasses'], fa: ['کاکائوی تیره', 'چوب سدر', 'ملاس'] },
    origin: { en: 'Aceh, Sumatra · 1,400 m', fa: 'آچه، سوماترا · ۱٬۴۰۰ متر' },
    roast: 5,
    bitterness: 5,
    body: 5,
    price: 900000,
    keywords: 'dark bold strong earthy heavy intense تیره پررنگ قوی خاکی سنگین',
    imageId: '1514432324607-a09d9b4aefdd',
    alt: { en: 'Dark roasted coffee beans filling the frame in low warm light', fa: 'دانه‌های رُست تیره در نور کم و گرم، تمام قاب را پر کرده‌اند' },
  },
  {
    id: 'sunday-morning',
    name: { en: 'Sunday Morning', fa: 'صبح یکشنبه' },
    category: 'blends',
    promise: { en: 'Gentle & cosy', fa: 'لطیف و دنج' },
    description: { en: 'Made for unhurried weekends — milk chocolate sweetness with a soft plum glow.', fa: 'ساخته‌شده برای آخر هفته‌های بی‌عجله؛ شیرینی شکلات شیری با درخشش ملایم آلو.' },
    notes: { en: ['Milk chocolate', 'Plum', 'Brown sugar'], fa: ['شکلات شیری', 'آلو', 'شکر قهوه‌ای'] },
    origin: { en: 'Brazil · Peru', fa: 'برزیل · پرو' },
    roast: 3,
    bitterness: 2,
    body: 3,
    price: 750000,
    keywords: 'gentle cosy weekend milk chocolate mild لطیف دنج آخر هفته شکلات شیری ملایم',
    imageId: '1498804103079-a6351b050096',
    alt: { en: 'A quiet cup of coffee on a saucer beside roasted beans', fa: 'فنجان آرام قهوه روی نعلبکی، کنار دانه‌های رُست‌شده' },
  },
  {
    id: 'midnight-decaf',
    name: { en: 'Midnight Decaf', fa: 'نیمه‌شب بدون کافئین' },
    category: 'decaf',
    promise: { en: 'Rich & calm', fa: 'غنی و آرام' },
    description: { en: 'All the depth of a dark roast, none of the buzz — for evenings that end slowly.', fa: 'تمام عمق یک رُست تیره، بدون هیچ بیدارباشی؛ برای شب‌هایی که آرام تمام می‌شوند.' },
    notes: { en: ['Cocoa', 'Almond', 'Brown sugar'], fa: ['کاکائو', 'بادام', 'شکر قهوه‌ای'] },
    origin: { en: 'Huila, Colombia · Swiss Water®', fa: 'اویلا، کلمبیا · روش سوئیس واتر' },
    roast: 4,
    bitterness: 3,
    body: 4,
    price: 950000,
    tag: { en: 'Anytime coffee', fa: 'برای هر ساعت' },
    keywords: 'decaf evening night calm dark بدون کافئین شب آرام تیره',
    imageId: '1559496417-e7f25cb247f3',
    alt: { en: 'A dark cup of decaf coffee photographed against deep brown tones', fa: 'فنجان تیره‌ی قهوه‌ی بدون کافئین در برابر رنگ‌های قهوه‌ای عمیق' },
  },
  {
    id: 'evening-root',
    name: { en: 'Evening Root', fa: 'ریشه‌ی عصرگاهی' },
    category: 'decaf',
    promise: { en: 'Mellow & sweet', fa: 'ملایم و شیرین' },
    description: { en: 'A softer decaf with toffee sweetness and a whisper of warm spice.', fa: 'بدون‌کافئینی نرم‌تر با شیرینی تافی و زمزمه‌ای از ادویه‌ی گرم.' },
    notes: { en: ['Toffee', 'Fig', 'Warm spice'], fa: ['تافی', 'انجیر', 'ادویه‌ی گرم'] },
    origin: { en: 'Cerrado, Brazil · Swiss Water®', fa: 'سرادو، برزیل · روش سوئیس واتر' },
    roast: 3,
    bitterness: 2,
    body: 3,
    price: 900000,
    keywords: 'decaf sweet toffee fig evening mellow بدون کافئین شیرین تافی انجیر عصر',
    imageId: '1459755486867-b55449bb39ff',
    alt: { en: 'Coffee beans and a filled cup arranged on a rustic surface', fa: 'دانه‌های قهوه و فنجانی پر روی سطحی روستایی چیده شده‌اند' },
  },
  {
    id: 'kenya-nyeri',
    name: { en: 'Kenya Nyeri', fa: 'کنیا نیری' },
    category: 'single',
    promise: { en: 'Vivid & juicy', fa: 'زنده و آبدار' },
    description: { en: 'A bright, wine-like coffee with blackcurrant sparkle — for palates that love acidity.', fa: 'قهوه‌ای شفاف و شراب‌گونه با درخشش انگور فرنگی سیاه؛ برای ذائقه‌هایی که اسیدیته را دوست دارند.' },
    notes: { en: ['Blackcurrant', 'Grapefruit', 'Cane sugar'], fa: ['انگور فرنگی سیاه', 'گریپ‌فروت', 'شکر نیشکر'] },
    origin: { en: 'Nyeri, Kenya · 1,900 m', fa: 'نیری، کنیا · ۱٬۹۰۰ متر' },
    roast: 2,
    bitterness: 2,
    body: 3,
    price: 950000,
    tag: { en: 'Bright & lively', fa: 'شفاف و پرانرژی' },
    keywords: 'bright juicy acidic berries citrus africa شفاف آبدار اسیدیته توت مرکبات آفریقا',
    imageId: '1497636577773-f1231844b336',
    alt: { en: 'A latte with leaf foam art on a weathered wooden table, seen from above', fa: 'لاته با نقش برگ روی میز چوبی کهنه، از بالا دیده می‌شود' },
  },
  {
    id: 'ember-espresso',
    name: { en: 'Ember Espresso', fa: 'اسپرسوی اخگر' },
    category: 'blends',
    promise: { en: 'Bold & syrupy', fa: 'پررنگ و غلیظ' },
    description: { en: 'Built for espresso: dark chocolate depth, toasted nuts, and a long, warm finish.', fa: 'ساخته‌شده برای اسپرسو؛ عمق شکلات تلخ، آجیل برشته و پایانی طولانی و گرم.' },
    notes: { en: ['Dark chocolate', 'Toasted hazelnut', 'Molasses'], fa: ['شکلات تلخ', 'فندق برشته', 'ملاس'] },
    origin: { en: 'Brazil · India · Sumatra', fa: 'برزیل · هند · سوماترا' },
    roast: 4,
    bitterness: 4,
    body: 5,
    price: 800000,
    keywords: 'espresso bold dark chocolate strong crema اسپرسو پررنگ شکلات تلخ قوی کرما',
    imageId: '1524350876685-274059332603',
    alt: { en: 'A burlap sack overflowing with dark roasted coffee beans', fa: 'گونی کنفی پر از دانه‌های رُست تیره‌ی قهوه' },
  },
  {
    id: 'rwanda-nyamasheke',
    name: { en: 'Rwanda Nyamasheke', fa: 'رواندا نیاماشکه' },
    category: 'filter',
    promise: { en: 'Delicate & fruity', fa: 'لطیف و میوه‌ای' },
    description: { en: 'A tea-like filter coffee with red berries and hibiscus — the gentlest cup we roast.', fa: 'قهوه‌ی فیلتری چای‌گونه با توت‌های سرخ و چای ترش؛ ملایم‌ترین فنجانی که رُست می‌دهیم.' },
    notes: { en: ['Red berries', 'Hibiscus', 'Cane sugar'], fa: ['توت سرخ', 'چای ترش', 'شکر نیشکر'] },
    origin: { en: 'Nyamasheke, Rwanda · 1,800 m', fa: 'نیاماشکه، رواندا · ۱٬۸۰۰ متر' },
    roast: 2,
    bitterness: 1,
    body: 2,
    price: 900000,
    keywords: 'filter delicate fruity berries tea-like mild فیلتری لطیف میوه‌ای توت ملایم',
    imageId: '1445116572660-236099ec97a0',
    alt: { en: 'A French press and cups on a café table beside a bright window', fa: 'فرنچ‌پرس و فنجان‌ها روی میز کافه کنار پنجره‌ای روشن' },
  },
  {
    id: 'guatemala-antigua',
    name: { en: 'Guatemala Antigua', fa: 'گواتمالا آنتیگوا' },
    category: 'filter',
    promise: { en: 'Cocoa & citrus', fa: 'کاکائو و مرکبات' },
    description: { en: 'Volcanic-soil depth meets a bright orange lift — balanced, structured, quietly complex.', fa: 'عمق خاک آتشفشانی در کنار تازگی پرتقال؛ متعادل، ساختارمند و بی‌سروصدا پیچیده.' },
    notes: { en: ['Cocoa nib', 'Orange zest', 'Toasted almond'], fa: ['خرده‌کاکائو', 'پوست پرتقال', 'بادام برشته'] },
    origin: { en: 'Antigua, Guatemala · 1,600 m', fa: 'آنتیگوا، گواتمالا · ۱٬۶۰۰ متر' },
    roast: 3,
    bitterness: 3,
    body: 4,
    price: 850000,
    keywords: 'filter cocoa citrus orange balanced volcanic فیلتری کاکائو مرکبات پرتقال متعادل',
    imageId: '1495774856032-8b90bbb32b32',
    alt: { en: 'Hands holding a cup of latte art coffee in warm light', fa: 'دست‌هایی فنجان لاته‌آرت را در نور گرم نگه داشته‌اند' },
  },
]

export const imgUrl = (imageId: string, w: number) =>
  `https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=${w}&q=80`

export const imgSrcSet = (imageId: string, widths: number[]) =>
  widths.map((w) => `${imgUrl(imageId, w)} ${w}w`).join(', ')
