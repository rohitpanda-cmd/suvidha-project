export type LanguageCode = 'en' | 'hi' | 'mr' | 'bn' | 'te' | 'ta' | 'gu' | 'kn' | 'ml' | 'pa' | 'or' | 'as';

export interface LoginTranslationStrings {
    back: string;
    user: string;
    admin: string;
    title: string;
    subtitle: string;
    label: string;
    verify: string;
    scan: string;
    alert: string;
    secure: string;
    encryption: string;
    step1: string;
    step2: string;
    step3: string;
    numerals: string[];
    selectRole: string;
    userDesc: string;
    adminDesc: string;
    langName: string;
}

export type LoginTranslations = Record<LanguageCode, Partial<LoginTranslationStrings>>;

export type GenericTranslations = Record<string, Partial<Record<LanguageCode, string>>>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TranslationObject = Record<string, any>;

export interface Service {
    id: string;
    title: Record<LanguageCode, string>;
    icon: string;
    color: string;
    link: string;
}
