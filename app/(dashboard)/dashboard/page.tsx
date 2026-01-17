"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode, GenericTranslations } from "@/types";

const services = [
    {
        id: 'electricity',
        title: {
            en: 'Electricity Department', hi: 'बिजली विभाग', mr: 'वीज विभाग',
            bn: 'বিদ্যুৎ বিভাগ', te: 'విద్యుత్ విభాగం', ta: 'மின்சார துறை',
            gu: 'વીજળી વિભાગ', kn: 'ವಿದ್ಯುತ್ ಇಲಾಖೆ', ml: 'വൈദ്യുതി വകുപ്പ്',
            pa: 'ਬਿਜਲੀ ਵਿਭਾਗ', or: 'ବିଦ୍ୟୁତ୍ ବିଭାଗ', as: 'বিদ্যুৎ বিভাগ'
        },
        description: {
            en: 'Bill Payment, New Connection, Complaints', hi: 'बिल भुगतान, नया कनेक्शन, शिकायतें', mr: 'बिल भरणा, नवीन कनेक्शन, तक्रारी',
            bn: 'বিল পরিশোধ, নতুন সংযোগ, অভিযোগ', te: 'బిల్లు చెల్లింపు, కొత్త కనెక్షన్, ఫిర్యాదులు', ta: 'பில் செலுத்துதல், புதிய இணைப்பு, புகார்கள்',
            gu: 'બિલ ચુકવણી, નવું જોડાણ, ફરિયાદો', kn: 'ಬಿಲ್ ಪಾವತಿ, ಹೊಸ ಸಂಪರ್ಕ, ದೂರುಗಳು', ml: 'ബിൽ പേയ്‌മെന്റ്, പുതിയ കണക്ഷൻ, പരാതികൾ',
            pa: 'ਬਿੱਲ ਭੁਗਤਾਨ, ਨਵਾਂ ਕੁਨੈਕਸ਼ਨ, ਸ਼ਿਕਾਇਤਾਂ', or: 'ବିଲ୍ ପେମେଣ୍ଟ, ନୂତନ ସଂଯୋଗ, ଅଭିଯୋଗ', as: 'বিল পেমেণ্ট, নতুন সংযোগ, অভিযোগ'
        },
        icon: '⚡',
        color: '#0D67CA',
        link: '/electricity'
    },
    {
        id: 'gas',
        title: {
            en: 'Gas Department', hi: 'गैस विभाग', mr: 'गॅस विभाग',
            bn: 'গ্যাস বিভাগ', te: 'గ్యాస్ విభాగం', ta: 'எரிவாயு துறை',
            gu: 'ગેસ વિભાગ', kn: 'ಅನಿಲ ಇಲಾಖೆ', ml: 'ഗ്യാസ് വകുപ്പ്',
            pa: 'ਗੈਸ ਵਿਭਾਗ', or: 'ଗ୍ୟାସ୍ ବିଭାଗ', as: 'গেছ বিভাগ'
        },
        description: {
            en: 'LPG Booking, Subsidy, New Connection', hi: 'एलपीजी बुकिंग, सब्सिडी, नया कनेक्शन', mr: 'एलपीजी बुकिंग, सबसिडी, नवीन कनेक्शन',
            bn: 'এলপিজি বুকিং, ভর্তুকি, নতুন সংযোগ', te: 'ఎల్‌పిజి బుకింగ్, సబ్సిడీ, కొత్త కనెక్షన్', ta: 'எல்பிஜி முன்பதிவு, மானியம், புதிய இணைப்பு',
            gu: 'એલપીજી બુકિંગ, સબસિડી, નવું જોડાણ', kn: 'ಎಲ್‌ಪಿಜಿ ಬುಕಿಂಗ್, ಸಬ್ಸಿಡಿ, ಹೊಸ ಸಂಪರ್ಕ', ml: 'എൽപിജി ബുക്കിംഗ്, സബ്‌സിഡി, പുതിയ കണക്ഷൻ',
            pa: 'ਐਲਪੀਜੀ ਬੁਕਿੰਗ, ਸਬਸਿਡੀ, ਨਵਾਂ ਕੁਨੈਕਸ਼ਨ', or: 'ଏଲପିଜି ବୁକିଂ, ସବସିଡି, ନୂତନ ସଂଯୋଗ', as: 'এলপিজি বুকিং, ভৰ্তুকি, নতুন সংযোগ'
        },
        icon: '🔥',
        color: '#E64A19',
        link: '/gas'
    },
    {
        id: 'water',
        title: {
            en: 'Water Department', hi: 'जल विभाग', mr: 'पाणी विभाग',
            bn: 'জল বিভাগ', te: 'నీటి విభాగం', ta: 'நீர் துறை',
            gu: 'પાણી વિભાગ', kn: 'ನೀರಿನ ಇಲಾಖೆ', ml: 'ജല വകുപ്പ്',
            pa: 'ਪਾਣੀ ਵਿਭਾਗ', or: 'ଜଳ ବିଭାଗ', as: 'পানী বিভাগ'
        },
        description: {
            en: 'Bill Payment, New Connection, Quality Check', hi: 'बिल भुगतान, नया कनेक्शन, गुणवत्ता जांच', mr: 'बिल भरणा, नवीन कनेक्शन, गुणवत्ता तपासणी',
            bn: 'বিল পরিশোধ, নতুন সংযোগ, মান পরীক্ষা', te: 'బిల్లు చెల్లింపు, కొత్త కనెక్షన్, నాణ్యత తనిఖీ', ta: 'பில் செலுத்துதல், புதிய இணைப்பு, தர சோதனை',
            gu: 'બિલ ચુકવણી, નવું જોડાણ, ગુણવત્તા તપાસ', kn: 'ಬಿಲ್ ಪಾವತಿ, ಹೊಸ ಸಂಪರ್ಕ, ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ', ml: 'ബിൽ പേയ്‌മെന്റ്, പുതിയ കണക്ഷൻ, ഗുണനിലവാര പരിശോധന',
            pa: 'ਬਿੱਲ ਭੁਗਤਾਨ, ਨਵਾਂ ਕੁਨੈਕਸ਼ਨ, ਗੁਣਵੱਤਾ ਜਾਂਚ', or: 'ବିଲ୍ ପେମେଣ୍ଟ, ନୂତନ ସଂଯୋଗ, ଗୁଣବତ୍ତା ଯାଞ୍ଚ', as: 'বিল পেমেণ্ট, নতুন সংযোগ, মান পৰীক্ষা'
        },
        icon: '💧',
        color: '#2196F3',
        link: '/water'
    },
    {
        id: 'municipal',
        title: {
            en: 'Municipal Services', hi: 'नगर सेवाएं', mr: 'नगरपालिका सेवा',
            bn: 'পৌর সেবা', te: 'మునిసిపల్ సేవలు', ta: 'நகராட்சி சேவைகள்',
            gu: 'મ્યુનિસિપલ સેવાઓ', kn: 'ಮುನ್ಸಿಪಲ್ ಸೇವೆಗಳು', ml: 'മുനിസിപ്പൽ സേവനങ്ങൾ',
            pa: 'ਮਿਉਂਸਪਲ ਸੇਵਾਵਾਂ', or: 'ମ୍ୟୁନିସିପାଲ୍ ସେବା', as: 'পৌৰসভা সেৱা'
        },
        description: {
            en: 'Property Tax, Birth/Death Certificate, Licenses', hi: 'संपत्ति कर, जन्म/मृत्यु प्रमाण पत्र, लाइसेंस', mr: 'मालमत्ता कर, जन्म/मृत्यू प्रमाणपत्र, परवाने',
            bn: 'সম্পত্তি কর, জন্ম/মৃত্যু সার্টিফিকেট, লাইসেন্স', te: 'ఆస్తి పన్ను, జన్మ/మరణ సర్టిఫికేట్, లైసెన్స్‌లు', ta: 'சொத்து வரி, பிறப்பு/இறப்பு சான்றிதழ், உரிமங்கள்',
            gu: 'મિલકત વેરો, જન્મ/મૃત્યુ પ્રમાણપત્ર, લાયસન્સ', kn: 'ಆಸ್ತಿ ತೆರಿಗೆ, ಜನನ/ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ಪರವಾನಗಿಗಳು', ml: 'സ്വത്ത് നികുതി, ജനന/മരണ സർട്ടിഫിക്കറ്റ്, ലൈസൻസുകൾ',
            pa: 'ਜਾਇਦਾਦ ਟੈਕਸ, ਜਨਮ/ਮੌਤ ਸਰਟੀਫਿਕੇਟ, ਲਾਇਸੈਂਸ', or: 'ସମ୍ପତ୍ତି କର, ଜନ୍ମ/ମୃତ୍ୟୁ ସାର୍ଟିଫିକେଟ୍, ଲାଇସେନ୍ସ', as: 'সম্পত্তি কৰ, জন্ম/মৃত্যু প্ৰমাণপত্ৰ, অনুজ্ঞাপত্ৰ'
        },
        icon: '🏛️',
        color: '#795548',
        link: '/municipal'
    },
    {
        id: 'health',
        title: {
            en: 'Health Services', hi: 'स्वास्थ्य सेवाएं', mr: 'आरोग्य सेवा',
            bn: 'স্বাস্থ্য সেবা', te: 'ఆరోగ్య సేవలు', ta: 'சுகாதார சேவைகள்',
            gu: 'આરોગ્ય સેવાઓ', kn: 'ಆರೋಗ್ಯ ಸೇವೆಗಳು', ml: 'ആരോഗ്യ സേവനങ്ങൾ',
            pa: 'ਸਿਹਤ ਸੇਵਾਵਾਂ', or: 'ସ୍ୱାସ୍ଥ୍ୟ ସେବା', as: 'স্বাস্থ্য সেৱা'
        },
        description: {
            en: 'Appointments, Vaccination, Health Card', hi: 'अपॉइंटमेंट, टीकाकरण, स्वास्थ्य कार्ड', mr: 'भेटी, लसीकरण, आरोग्य कार्ड',
            bn: 'অ্যাপয়েন্টমেন্ট, টিকাকরণ, স্বাস্থ্য কার্ড', te: 'అపాయింట్‌మెంట్‌లు, టీకాలు, ఆరోగ్య కార్డ్', ta: 'சந்திப்புகள், தடுப்பூசி, சுகாதார அட்டை',
            gu: 'એપોઇન્ટમેન્ટ, રસીકરણ, આરોગ્ય કાર્ડ', kn: 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು, ವ್ಯಾಕ್ಸಿನೇಷನ್, ಆರೋಗ್ಯ ಕಾರ್ಡ್', ml: 'അപ്പോയിന്റ്‌മെന്റുകൾ, വാക്സിനേഷൻ, ആരോഗ്യ കാർഡ്',
            pa: 'ਮੁਲਾਕਾਤਾਂ, ਟੀਕਾਕਰਨ, ਸਿਹਤ ਕਾਰਡ', or: 'ନିଯୁକ୍ତି, ଟୀକାକରଣ, ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ', as: 'সাক্ষাৎকাৰ, টীকাকৰণ, স্বাস্থ্য কাৰ্ড'
        },
        icon: '🏥',
        color: '#4CAF50',
        link: '/health'
    },
    {
        id: 'education',
        title: {
            en: 'Education Services', hi: 'शिक्षा सेवाएं', mr: 'शिक्षण सेवा',
            bn: 'শিক্ষা সেবা', te: 'విద్యా సేవలు', ta: 'கல்வி சேவைகள்',
            gu: 'શિક્ષણ સેવાઓ', kn: 'ಶಿಕ್ಷಣ ಸೇವೆಗಳು', ml: 'വിദ്യാഭ്യാസ സേവനങ്ങൾ',
            pa: 'ਸਿੱਖਿਆ ਸੇਵਾਵਾਂ', or: 'ଶିକ୍ଷା ସେବା', as: 'শিক্ষা সেৱা'
        },
        description: {
            en: 'School Admission, Scholarships, Certificates', hi: 'स्कूल प्रवेश, छात्रवृत्ति, प्रमाण पत्र', mr: 'शाळा प्रवेश, शिष्यवृत्ती, प्रमाणपत्रे',
            bn: 'স্কুল ভর্তি, বৃত্তি, সার্টিফিকেট', te: 'పాఠశాల ప్రవేశం, స్కాలర్‌షిప్‌లు, సర్టిఫికేట్లు', ta: 'பள்ளி சேர்க்கை, உதவித்தொகை, சான்றிதழ்கள்',
            gu: 'શાળા પ્રવેશ, શિષ્યવૃત્તિ, પ્રમાણપત્રો', kn: 'ಶಾಲಾ ಪ್ರವೇಶ, ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ಪ್ರಮಾಣಪತ್ರಗಳು', ml: 'സ്കൂൾ പ്രവേശനം, സ്കോളർഷിപ്പുകൾ, സർട്ടിഫിക്കറ്റുകൾ',
            pa: 'ਸਕੂਲ ਦਾਖਲਾ, ਸਕਾਲਰਸ਼ਿਪ, ਸਰਟੀਫਿਕੇਟ', or: 'ବିଦ୍ୟାଳୟ ଆଡମିଶନ, ଛାତ୍ରବୃତ୍ତି, ସାର୍ଟିଫିକେଟ୍', as: 'বিদ্যালয় নামভৰ্তি, বৃত্তি, প্ৰমাণপত্ৰ'
        },
        icon: '📚',
        color: '#FF9800',
        link: '/education'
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
    return (
        <Suspense fallback={<div>Loading Dashboard...</div>}>
            <DashboardContent />
        </Suspense>
    );
}

function DashboardContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [showLangModal, setShowLangModal] = useState(false);

    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const user = searchParams.get("user") || "Citizen";

    const changeLang = (code: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("lang", code);
        router.push(`/dashboard?${params.toString()}`);
        setShowLangModal(false);
    };

    const currentLang = languages.find(l => l.code === lang) || languages[0];

    const t: GenericTranslations = {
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
                            <p className={styles.cardDesc}>{service.description[lang] || service.description.en}</p>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}
