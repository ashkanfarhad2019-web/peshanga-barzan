import {
  buildTelUrl,
  buildWhatsAppChatUrl,
  formatLocalIraqPhone,
  sanitizeLinkHref,
} from '../utils/links';

export type ActionLinkId = 'website' | 'whatsapp' | 'whatsapp-group';

export interface StoreActionLink {
  id: ActionLinkId;
  title: string;
  subtitle: string;
  href: string;
  ltrSubtitle?: boolean;
  tone: 'brand' | 'whatsapp' | 'group';
}

export const STORE_PROFILE = {
  name: 'پێشانگای ئاشتی',
  tagline: 'بۆ فرۆشتنی ئەشیای ئاو و ئاوەڕۆ و پیشەسازی و کشتوکاڵ',
  address: 'ڕێگای هەنارۆک، بەرامبەر مارکێتی ئاشتی',
  owner: 'خاوەنی وەستا بارزان',
  primaryPhoneRaw: '07505634303',
  primaryPhoneDisplay: formatLocalIraqPhone('07505634303'),
  telHref: buildTelUrl('07505634303'),
  imageAlt: 'وێنە و لۆگۆی پێشانگای ئاشتی بۆ فرۆشتنی ئەشیای ئاو و ئاوەڕۆ و پیشەسازی و کشتوکاڵ',
  websiteUrl: sanitizeLinkHref('https://froshga-barzan.vercel.app/'),
  whatsappUrl: buildWhatsAppChatUrl('07505634303'),
  whatsappGroupUrl: sanitizeLinkHref(
    'https://chat.whatsapp.com/Cu2E7eNErn146XeV5YYmyr?s=sw&p=i&mlu=4&ilr=4&iam=2'
  ),
} as const;

export const STORE_ACTION_LINKS: readonly StoreActionLink[] = [
  {
    id: 'website',
    title: 'وێبسایتی پێشانگا',
    subtitle: 'بینینی کاڵا و کەتەلۆگی ئۆنلاین',
    href: STORE_PROFILE.websiteUrl,
    tone: 'brand',
  },
  {
    id: 'whatsapp',
    title: 'واتسئەپ',
    subtitle: STORE_PROFILE.primaryPhoneDisplay,
    href: STORE_PROFILE.whatsappUrl,
    ltrSubtitle: true,
    tone: 'whatsapp',
  },
  {
    id: 'whatsapp-group',
    title: 'گروپی واتسئەپ',
    subtitle: 'بەشداربە بۆ کاڵا و نرخە نوێیەکان',
    href: STORE_PROFILE.whatsappGroupUrl,
    tone: 'group',
  },
];
