// The phone number, WhatsApp number and address are in content/settings.json (change them on the editing screen)
import S from '../content/settings.json';
export const WHATSAPP=S.whatsapp;export const PHONE=S.phone;export const TEL='+94'+S.phone.replace(/\D/g,'').replace(/^0/,'');export const ADDRESS=S.address;export const EMAIL=S.email;export const MAP=S.map;export const SOCIAL=[["Facebook",S.facebook],["Instagram",S.instagram],["LinkedIn",S.linkedin],["TikTok",S.tiktok]].filter(x=>x[1]);
export const wa=(t='Hello Sales Capital, I’d like to talk about working together.')=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
// Each service links to its own page at /services/<slug>/. Pages that are not built yet show a short note instead.
// The same goes for the menu: 'social-media-page', 'content-page', 'web-development-page', 'call-centre-crm-page', 'activations-page', 'paid-media-page', 'work-social-media', 'work-video', 'work-animation', 'work-case-studies', 'blog'.
// Add a name here once its page exists and the link starts working, e.g. ['blog'].
export const PAGES_READY=['social-media-page','social-media','social-media#influencers','content-page','content','web-development-page','web-development','web-development#seo','call-centre-crm-page','call-centre-crm','call-centre-crm#crm','activations-page','activations#activations','activations#promotions','paid-media-page','paid-media#meta','paid-media#google','paid-media#tiktok','work-social-media','work-video','work-animation','work-case-studies','team','talk'];
