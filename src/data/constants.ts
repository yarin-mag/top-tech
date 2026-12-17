export interface ServiceItem {
  step: number;
  badge: string;
  title: string;
  description: string;
}

export interface WhyUsItem {
  icon: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  name: string;
  initial: string;
  text: string;
  rating: number;
}

export interface StatItem {
  number: string;
  label: string;
}

export interface WhatsAppTopic {
  label: string;
  message: string;
}

export const services: ServiceItem[] = [
  {
    step: 1,
    badge: 'באותו היום',
    title: 'תותבות שיניים חדשות',
    description:
      'תותבות שיניים חדשות בהתאמה אישית ומדויקת, מחומרים איכותיים ובמראה טבעי — באספקה באותו היום.',
  },
  {
    step: 2,
    badge: 'תוך חצי שעה',
    title: 'תיקון תותבות',
    description:
      'תיקון שברים, סדקים והשלמת שיניים בתותבת תוך חצי שעה בלבד, כדי שתוכלו לחזור לשגרה מיד.',
  },
  {
    step: 3,
    badge: 'במקום',
    title: 'ריפודי תותבות',
    description:
      'ריפוד תותבות במקום להתאמה מחודשת למבנה החניכיים, למניעת תזוזה ולנוחות מרבית בדיבור ובאכילה.',
  },
];

export const whyUsItems: WhyUsItem[] = [
  {
    icon: 'workspace_premium',
    title: 'ניסיון של 40+ שנים',
    description: 'מעבדת שיניים מובילה עם ניסיון עשיר ומקצועיות מוכחת מול אלפי מטופלים ומרפאות.',
  },
  {
    icon: 'bolt',
    title: 'שירות אמין ומהיר',
    description: 'זמני אספקה קצרים, תיקונים תוך חצי שעה ויחס סבלני לכל פנייה.',
  },
  {
    icon: 'precision_manufacturing',
    title: 'טכנולוגיה מתקדמת',
    description: 'ציוד חדיש ושיטות עבודה מתקדמות להתאמה מדויקת ועמידות לאורך זמן.',
  },
  {
    icon: 'location_on',
    title: 'מיקום נוח ברחובות',
    description: 'ממוקמים בבית הפועלים 6, רחובות — גישה נוחה לכל אזור המרכז והשפלה.',
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: 'פסיה שמעוני',
    initial: 'פ',
    text: 'היום אני מחייכת בגאווה!',
    rating: 5,
  },
  {
    name: 'עמי טל',
    initial: 'ע',
    text: 'שירות ומקצוענות מעולים!',
    rating: 5,
  },
  {
    name: 'אילה בר',
    initial: 'א',
    text: 'תודה שעזרת לי לחייך!',
    rating: 5,
  },
];

export const stats: StatItem[] = [
  { number: '40+', label: 'שנות ניסיון' },
  { number: '10,000+', label: 'מטופלים מרוצים' },
];

export const whatsappTopics: WhatsAppTopic[] = [
  {
    label: 'תיקון תותבת',
    message: 'שלום, אשמח לברר לגבי תיקון תותבת תוך חצי שעה',
  },
  {
    label: 'תותבת חדשה',
    message: 'שלום, אשמח לפרטים על תותבות שיניים חדשות',
  },
  {
    label: 'ריפוד תותבת',
    message: 'שלום, אשמח לתאם ריפוד והתאמת תותבת',
  },
];

export const DEFAULT_WHATSAPP_GREETING = 'שלום, אשמח לייעוץ לגבי תותבות שיניים';

export const contactInfo = {
  phone: '+972544933286',
  phoneDisplay: '054-493-3286',
  whatsapp: 'https://wa.me/972544933286',
  facebook: 'https://m.me/elimagdaci',
  location: 'geo:31.89738,34.81021?q=בית הפועלים 6, רחובות',
  locationFallback: 'https://www.google.com/maps/dir/?api=1&destination=בית%20הפועלים%206,%20רחובות',
  waze: 'https://waze.com/ul/hsv8v2neyu',
  address: 'בית הפועלים 6, רחובות',
  hours: '08:00-18:00',
  hoursLabel: "א'-ה' 8:00-18:00",
  coordinates: {
    lat: 31.89738,
    lng: 34.81021,
  },
};

export const companyInfo = {
  name: 'מעבדת שיניים טופ-טק',
  mobileTitle: 'טופ-טק מעבדת שיניים',
  englishName: 'Top-Tech Dental Lab',
  city: 'רחובות',
  fullAddress: 'בית הפועלים 6, רחובות',
  tagline: 'רחובות • מובילים באיכות ובמקצועיות',
  description:
    'מעבדת שיניים מובילה ברחובות המתמחה בתיקון תותבות, ריפוד תותבות ותותבות שיניים חדשות. שירות מקצועי ואיכותי למטופלים ולמרפאות שיניים.',
  keywords: [
    'טופ-טק',
    'טופ טק',
    'מעבדת שיניים רחובות',
    'מעבדת שיניים',
    'תותבות שיניים רחובות',
    'תותבות רחובות',
    'שיניים רחובות',
    'בית הפועלים 6',
    'מעבדת שיניים טופ טק רחובות',
    'תיקון תותבות רחובות',
    'תיקון תותבת רחובות',
    'מעבדת שיניים טופ-טק',
    'ריפוד תותבת רחובות',
    'שיניים טופ טק',
    'תותבות',
    'תותבות שיניים ברחובות',
  ],
};

export const seoContent = {
  title: 'מעבדת שיניים טופ-טק רחובות | תיקון תותבות שיניים, תותבות שיניים חדשות',
  description:
    'מעבדת שיניים טופ-טק ברחובות - מובילים בתחום תותבות שיניים חדשות , תיקון תותבות. בית הפועלים 6, רחובות. שירות מקצועי ואמין למרפאות שיניים.',
  keywords:
    'מעבדת שיניים רחובות, טופ-טק, תותבות שיניים רחובות, תותבות חדשות רחובות, תיקון תותבות רחובות, בית הפועלים 6',
  author: 'מעבדת שיניים טופ-טק',
  robots: 'index, follow',
  canonical: 'https://www.top-tech-lab.net',
};
