// The school's contact details. Every page, link and search-engine tag reads them from here.
const phone = '+995557788881';
const email = 'gladiusjiujitsu@gmail.com';

// Full links, e.g. 'https://wa.me/<number>' and 'https://t.me/<username>'.
// While a link is null, its button is not shown.
const whatsappUrl: string | null = null;
const telegramUrl: string | null = null;

export const contacts = {
  phone,
  phoneDisplay: '+(995) 557-78-88-81',
  phoneHref: `tel:${phone}`,
  email,
  emailHref: `mailto:${email}`,
  whatsappUrl,
  telegramUrl,
  facebookUrl: 'https://www.facebook.com/GladiusBrazilianJiuJitsu',
  instagramUrl: 'https://www.instagram.com/gladius_bjj_tbilisi/',
};
