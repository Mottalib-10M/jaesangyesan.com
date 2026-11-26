import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  ko: { home: '세금·기한 찾기', method: '계산 방식과 출처', about: '사이트 소개', widget: '계산기 퍼가기', contact: '문의', editorial: '편집 원칙', privacy: '개인정보 처리방침', terms: '법적 고지', cookies: '쿠키' },
  en: { home: 'Find your tax', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
const GROUP_LABEL: Record<Locale, Record<Group, string>> = {
  ko: { se: '상속·증여세', jip: '집·주식 세금', sangsok: '상속 절차', ihon: '이혼' },
  en: { se: 'Inheritance, gifts', jip: 'Home and shares', sangsok: 'After a death', ihon: 'Divorce' },
};
// Menu par situation : une ligne sous chaque rubrique dit ce qu'on y trouve.
const GROUP_SUB: Record<Locale, Record<Group, string>> = {
  ko: { se: '물려받거나 미리 줄 때 내는 세금', jip: '살 때, 가지고 있을 때, 팔 때', sangsok: '빚이 많을 때, 내 몫이 없을 때', ihon: '절차, 재산, 양육비, 위자료' },
  en: { se: 'Tax when assets pass on, at death or before', jip: 'Buying, owning and selling', sangsok: 'Debts in the estate, cut out of a will', ihon: 'Steps, property, child support, damages' },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale): NavCategory[] => GROUPS.map((g) => ({ label: GROUP_LABEL[lang][g], sub: GROUP_SUB[lang][g], links: inGroup(g, lang) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'ko' ? '사이트' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
export const groupLabel = (g: Group, lang: Locale) => GROUP_LABEL[lang][g];
