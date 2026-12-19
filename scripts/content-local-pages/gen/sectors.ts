import type { Loc } from '../types'
import type { Theme } from './cities'

/** Nom exact du secteur publié dans Hooked OS : le titre du bloc devient un lien vers la page secteur. */
export const SECTOR_NAME: Record<Theme, Record<Loc, string>> = {
  b2b: { fr: 'Services B2B', en: 'B2B services', ar: 'خدمات الشركات' },
  retail: { fr: 'Retail & E-commerce', en: 'Retail & E-commerce', ar: 'التجزئة والتجارة الإلكترونية' },
  realestate: { fr: 'BTP & Immobilier', en: 'Construction & Real estate', ar: 'البناء والعقار' },
  education: { fr: 'Éducation & Formation', en: 'Education & Training', ar: 'التعليم والتكوين' },
  health: { fr: 'Santé & Beauté', en: 'Health & Beauty', ar: 'الصحة والتجميل' },
  tourism: { fr: 'Hôtellerie & Tourisme', en: 'Hospitality & Tourism', ar: 'الفندقة والسياحة' },
  industry: { fr: 'Industrie', en: 'Manufacturing', ar: 'الصناعة' },
  agrifood: { fr: 'Agroalimentaire', en: 'Food and agribusiness', ar: 'الصناعات الغذائية' },
}
