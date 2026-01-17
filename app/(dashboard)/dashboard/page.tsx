"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "./page.module.css";

const services = [
    {
        id: 'electricity',
        title: {
            en: 'Electricity', hi: 'विद्युत', mr: 'वीज',
            bn: 'বিদ্যুৎ', te: 'విద్యుత్', ta: 'மின்சாரம்',
            gu: 'વીજળી', kn: 'ವಿದ್ಯುತ್', ml: 'വൈദ്യുതി',
            pa: 'ਬਿਜਲੀ', or: 'ବିଦ୍ୟୁତ୍', as: 'বিদ্যুৎ'
        },
        icon: '⚡',
        color: '#0D67CA', // Adani Blue
        link: '/electricity'
    },
    {
        id: 'gas',
        title: {
            en: 'Gas Distribution', hi: 'गैस वितरण', mr: 'गॅस वितरण',
            bn: 'গ্যাস বিতরণ', te: 'గ్యాస్ పంపిణీ', ta: 'எரிவாயு விநியோகம்',
            gu: 'ગેસ વિતરણ', kn: 'ಅನಿಲ ವಿತರಣೆ', ml: 'ഗ്യാസ് വിതരണം',
            pa: 'ਗੈਸ ਵੰਡ', or: 'ଗ୍ୟାସ ବଣ୍ଟନ', as: 'গেছ বিতৰণ'
        },
        icon: '🔥',
        color: '#F47B20', // Interaction Orange
        link: '/gas'
    },
    {
        id: 'municipal',
        title: {
            en: 'Municipal Corp', hi: 'नगर निगम', mr: 'महानगरपालिका',
            bn: 'পৌর কর্পোরেশন', te: 'మున్సిపల్ కార్ప్', ta: 'மாநகராட்சி',
            gu: 'મ્યુનિసిપલ કોર્પ', kn: 'ಪುರಸಭೆ', ml: 'ಮುನಿസിಪಲ್ ಕೋರ್ಪೊರೇಷನ್',
            pa: 'ਨਗਰ ਨਿਗਮ', or: 'ପୌର ନିଗମ', as: 'পৌৰ নিগম'
        },
        icon: '🏛️',
        color: '#65C466', // Success Green
        link: '/municipal'
    },

    {
        id: 'complaint',
        title: {
            en: 'Track Status', hi: 'स्थिति ट्रैक करें', mr: 'स्थिती ट्रॅक करा',
            bn: 'স্থিতি ট্র্যাক করুন', te: 'స్థితిని ట్రాక్ చేయండి', ta: 'நிலையைத் தொடரவும்',
            gu: 'સ્થિતિ ટ્રેક કરો', kn: 'ಸ್ಥಿತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', ml: 'നില ട്രാക്കുചെയ്യുക',
            pa: 'ਸਥਿਤੀ ਟ੍ਰੈਕ ਕਰੋ', or: 'ସ୍ଥିତି ଟ୍ରାକ୍ କରନ୍ତୁ', as: 'স্থিতি ট্ৰেক কৰক'
        },
        icon: '📋',
        color: '#607D8B',
        link: '/status'
    },
];

const languages = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिंदी' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
    { code: 'bn', label: 'Bengali', native: 'বাংলা' },
    { code: 'te', label: 'Telugu', native: 'తెలుగు' },
    { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
    { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
    { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
    { code: 'as', label: 'Assamese', native: 'অসমীয়া' }
];

export default function Dashboard() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [showLangModal, setShowLangModal] = useState(false);

    const lang = (searchParams.get("lang") || "en") as any;
    const user = searchParams.get("user") || "Citizen";

    const changeLang = (code: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("lang", code);
        router.push(`/dashboard?${params.toString()}`);
        setShowLangModal(false);
    };

    const currentLang = languages.find(l => l.code === lang) || languages[0];

    const t: any = {
        welcome: {
            en: `Welcome, ${user}`, hi: `स्वागत है, ${user}`, mr: `स्वागत आहे, ${user}`,
            bn: `স্বাগতম, ${user}`, te: `స్వాగతం, ${user}`, ta: `வரவேற்கிறோம், ${user}`,
            gu: `સ્વાગત છે, ${user}`, kn: `ಸ್ವಾಗತ, ${user}`, ml: `സ്വാഗതം, ${user}`,
            pa: `ਜੀ ਆਇਆਂ ਨੂੰ, ${user}`, or: `ସ୍ୱାଗତ, ${user}`, as: `স্বাগতম, ${user}`
        },
        select: {
            en: "Select a Service", hi: "एक सेवा चुनें", mr: "एक सेवा निवडा",
            bn: "একটি পরিষেবা নির্বাচন করুন", te: "సేవను ఎంచుకోండి", ta: "ஒரு சேவையைத் தேர்ந்தெடுக்கவும்",
            gu: "સેવા પસંદ કરો", kn: "ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ", ml: "ഒരു സേവനം തിരഞ്ഞെടുക്കുക",
            pa: "ਇੱਕ ਸੇਵਾ ਚੁਣੋ", or: "ଏକ ସେବା ଚୟନ କରନ୍ତୁ", as: "এটা সেৱা বাছনি কৰক"
        },
        logout: {
            en: "Logout", hi: "लॉग आउट", mr: "बाहेर पडा",
            bn: "লগ আউট", te: "లాగ్ అవుట్", ta: "வெளியேறு",
            gu: "લોગ આઉટ", kn: "ಲಾಗ್ ಔಟ್", ml: "ലോഗ് ഔട്ട്",
            pa: "ਲੌਗ ਆਉਟ", or: "ଲଗ୍ ଆଉଟ୍", as: "লগ আউট"
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.userInfo}>
                    <span className={styles.avatar}>👤</span>
                    <span className={styles.userName}>{t.welcome[lang] || t.welcome.en}</span>
                </div>

                <div className={styles.headerActions}>
                    <div className={styles.langSwitcher}>
                        <button className={styles.langBtn} onClick={() => setShowLangModal(!showLangModal)}>
                            🌐 {currentLang.native} <span style={{ fontSize: '0.6rem' }}>▼</span>
                        </button>
                        {showLangModal && (
                            <div className={styles.langModal}>
                                {languages.map((l) => (
                                    <button
                                        key={l.code}
                                        className={`${styles.langOption} ${lang === l.code ? styles.activeLang : ''}`}
                                        onClick={() => changeLang(l.code)}
                                    >
                                        <span className={styles.nativeText}>{l.native}</span>
                                        <span className={styles.engText}>{l.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <Link href={`/login?lang=${lang}`} className={styles.logoutBtn}>{t.logout[lang] || t.logout.en}</Link>
                </div>
            </header>

            <main className={styles.main}>
                <h2 className={styles.pageTitle}>{t.select[lang] || t.select.en}</h2>

                <div className={styles.grid}>
                    {services.map((service) => (
                        <Link
                            key={service.id}
                            href={`${service.link}?lang=${lang}`}
                            className={styles.card}
                            style={{ borderTop: `6px solid ${service.color}` }}
                        >
                            <div className={styles.icon} style={{ background: `${service.color}20`, color: service.color }}>
                                {service.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{service.title[lang] || service.title.en}</h3>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}
