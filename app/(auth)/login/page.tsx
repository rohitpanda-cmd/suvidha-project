"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode, LoginTranslations, LoginTranslationStrings } from "@/types";

export default function LoginPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LoginContent />
        </Suspense>
    );
}

function LoginContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;

    const [view, setView] = useState<"selection" | "form">("selection");
    const [aadhaar, setAadhaar] = useState("");
    const [loading, setLoading] = useState(false);
    const [userType] = useState<"user" | "admin">("user");
    const [showLangModal, setShowLangModal] = useState(false);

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

    const handleDigit = (digit: string) => {
        if (aadhaar.length < 12) {
            setAadhaar((prev) => prev + digit);
        }
    };

    const handleBackspace = () => {
        setAadhaar((prev) => prev.slice(0, -1));
    };

    const clear = () => setAadhaar("");

    const handleLogin = () => {
        if (aadhaar.length === 12) {
            setLoading(true);
            setTimeout(() => {
                const userLabel = userType === "admin" ? "Admin" : "User";
                router.push(`/dashboard?lang=${lang}&user=${userLabel}`);
            }, 1500);
        } else {
            alert(t.alert);
        }
    };

    const changeLang = (code: string) => {
        router.push(`/login?lang=${code}`);
        setShowLangModal(false);
    };

    const translations: LoginTranslations = {
        en: {
            back: "Back", user: "User", admin: "Admin", title: "Login", subtitle: "Identify yourself to proceed",
            label: "Enter Aadhaar Number", verify: "Verify & Proceed", scan: "Scan Fingerprint",
            alert: "Please enter a valid 12-digit Aadhaar number", secure: "Secure • Transparent • Fast",
            encryption: "Your data is protected with end-to-end encryption.",
            step1: "1. Enter 12-digit Aadhaar", step2: "2. Verify Biometric", step3: "3. Access Services",
            numerals: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
            selectRole: "Who are you?", userDesc: "I am a citizen/resident using services", adminDesc: "I am an official managing the kiosk",
            langName: "Language"
        },
        hi: {
            back: "वापस", user: "यूज़र", admin: "एडमीन", title: "लॉगिन", subtitle: "आगे बढ़ने के लिए अपनी पहचान दें",
            label: "आधार नंबर दर्ज करें", verify: "सत्यापित करें और आगे बढ़ें", scan: "फिंगरप्रिंट स्कैन करें",
            alert: "कृपया वैध 12-अंकीय आधार संख्या दर्ज करें", secure: "सुरक्षित • पारदर्शी • तेज़",
            encryption: "आपका डेटा एंड-टू-एंड एन्क्रिप्शन के साथ सुरक्षित है।",
            step1: "1. 12-अंकीय आधार दर्ज करें", step2: "2. बायोमेट्रिक सत्यापित करें", step3: "3. सेवाओं तक पहुंचें",
            numerals: ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"],
            selectRole: "आप कौन हैं?", userDesc: "मैं सेवाओं का उपयोग करने वाला नागरिक हूँ", adminDesc: "मैं कियोस्क का प्रबंधन करने वाला अधिकारी हूँ",
            langName: "भाषा"
        },
        mr: {
            back: "मागे", user: "वापरकर्ता", admin: "प्रशासक", title: "लॉगिन", subtitle: "पुढे जाण्यासाठी आपली ओळख द्या",
            label: "आधार क्रमांक प्रविष्ट करा", verify: "पळताळणी करा", scan: "फिंगरप्रिंट स्कॅन करा",
            alert: "कृपया वैध 12-अंकी आधार क्रमांक प्रविष्ट करा", secure: "सुरक्षित • पारदर्शक • वेगवान",
            encryption: "तुमचा डेटा एंड-टू-एंड एन्क्रिप्शनसह संरक्षित आहे।",
            step1: "1. 12-अंकी आधार प्रविष्ट करा", step2: "2. बायोमेट्रिक सत्यापित करा", step3: "3. सेवांमध्ये प्रवेश करा",
            numerals: ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"],
            selectRole: "तुम्ही कोण आहात?", userDesc: "मी सेवा वापरणारा नागरिक आहे", adminDesc: "मी किओस्क व्यवस्थापित करणारा अधिकारी आहे",
            langName: "भाषा"
        },
        bn: { back: "ফিরে যান", user: "ব্যবহারকারী", admin: "অ্যাডমিন", title: "লগইন", subtitle: "এগিয়ে যেতে আপনার পরিচয় দিন", label: "আধার নম্বর লিখুন", verify: "যাচাই করুন", scan: "ফিঙ্গারপ্রিন্ট স্ক্যান", alert: "দয়া করে ১২-সংখ্যার আধার নম্বর দিন", secure: "সুরক্ষিত • স্বচ্ছ • দ্রুত", encryption: "আপনার ডেটা সুরক্ষিত।", step1: "১. আধার নম্বর লিখুন", step2: "২. বায়োমেট্রিক দিন", step3: "৩. পরিষেবা পান", numerals: ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"], selectRole: "আপনি কে?", userDesc: "আমি একজন নাগরিক/বাসিন্দা পরিষেবা ব্যবহার করছি", adminDesc: "আমি কিওস্ক পরিচালনা করছি এমন একজন কর্মকর্তা", langName: "ভাষা" },
        te: { back: "వెనుకకు", user: "వినియోగదారు", admin: "అడ్మిన్", title: "లాగిన్", subtitle: "కొనసాగడానికి మీ గుర్తింపును ఇవ్వండి", label: "ఆధార్ సంఖ్య నమోదు చేయండి", verify: "ధృవీకరించండి", scan: "వేలిముద్ర స్కాన్", alert: "సరైన ఆధార్ సంఖ్య ఇవ్వండి", secure: "సురక్షితం • పారదర్శకం • వేగవంతం", encryption: "మీ డేటా సురక్షితం.", step1: "1. ఆధార్ ఇవ్వండి", step2: "2. ధృవీకరించండి", step3: "3. సేవలు", numerals: ["౦", "౧", "౨", "౩", "౪", "౫", "౬", "౭", "౮", "౯"], selectRole: "మీరు ఎవరు?", userDesc: "నేను సేవలను ఉపయోగించే పౌరుడిని", adminDesc: "నేను కియోస్క్‌ను నిర్వహించే అధికారిని", langName: "భాష" },
        ta: { back: "பின்னால்", user: "பயனர்", admin: "நிர்வாகி", title: "உள்நுழைவு", subtitle: "தொடர அடையாளத்தை அளிக்கவும்", label: "ஆதார் எண்ணை உள்ளிடவும்", verify: "சரிபார்க்கவும்", scan: "கைரேகையை ஸ்கேன் செய்யவும்", alert: "சரியான ஆதார் எண்ணை இடவும்", secure: "பாதுகாப்பானது • வெளிப்படையானது", encryption: "உங்கள் தரவு பாதுகாப்பானது.", step1: "1. எண் இடவும்", step2: "2. சரிபார்க்கவும்", step3: "3. சேவைகள்", numerals: ["௦", "௧", "௨", "௩", "௪", "௫", "௬", "௭", "௮", "௯"], selectRole: "நீங்கள் யார்?", userDesc: "நான் சேவைகளைப் பயன்படுத்தும் ஒரு குடிமகன்", adminDesc: "நான் கியோஸ்க் நிர்வாகி", langName: "மொழி" },
        gu: { back: "પાછા", user: "વપરાશકર્તા", admin: "એડમિન", title: "લૉગિન", subtitle: "આગળ વધવા ઓળખ આપો", label: "આધાર નંબર દાખલ કરો", verify: "ચકાસો", scan: "ફિંગરપ્રિન્ટ સ્કેન", alert: "સાચો નંબર લખો", secure: "સુરક્ષિત • પારદર્શક • ઝડપી", encryption: "તમારી માહિતી સુરક્ષિત છે.", step1: "1. નંબર લખો", step2: "2. ચકાસો", step3: "3. સેવાઓ", numerals: ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"], selectRole: "તમે કોણ છો?", userDesc: "હું સેવાઓનો ઉપયોગ કરતો નાગરિક છું", adminDesc: "હું કિઓસ્કનું સંચાલન કરતો અધિકારી છું", langName: "ભાષા" },
        kn: { back: "ಹಿಂದಕ್ಕೆ", user: "ಬಳಕೆದಾರ", admin: "ಅಡ್ಮಿನ್", title: "ಲಾಗಿನ್", subtitle: "ಗುರುತನ್ನು ನೀಡಿ", label: "ಆಧಾರ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ", verify: "ಪರಿಶೀಲಿಸಿ", scan: "ಬೆರಳಚ್ಚು ಸ್ಕ್ಯಾನ್", alert: "ಸರಿಯಾದ ಸಂಖ್ಯೆ ನೀಡಿ", secure: "ಸುರಕ್ಷಿತ • ಪಾರದರ್ಶಕ", encryption: "ಮಾಹಿತಿ ಸುರಕ್ಷಿತವಾಗಿದೆ.", step1: "1. ಸಂಖ್ಯೆ ನೀಡಿ", step2: "2. ಪರಿಶೀಲಿಸಿ", step3: "3. ಸೇವೆಗಳು", numerals: ["೦", "೧", "೨", "౩", "೪", "೫", "౬", "೭", "೮", "೯"], selectRole: "ನೀವು ಯಾರು?", userDesc: "ನಾನು ಸೇವೆಗಳನ್ನು ಬಳಸುವ ನಾಗರಿಕ", adminDesc: "ನಾನು ಕಿಯೋಸ್ಕ್ ನಿರ್ವಹಿಸುವ ಅಧಿಕಾರಿ", langName: "ಭಾಷೆ" },
        ml: { back: "മടങ്ങുക", user: "ഉപയോക്താവ്", admin: "അഡ്മിൻ", title: "ലോഗിൻ", subtitle: "തിരിച്ചറിയുക", label: "ആധാർ നമ്പർ നൽകുക", verify: "പരിശോധിക്കുക", scan: "വിരലടയാളം സ്കാൻ", alert: "ശരിയായ നമ്പർ നൽകുക", secure: "സുരക്ഷിതം • സുതാര്യം", encryption: "വിവരങ്ങൾ സുരക്ഷിതം.", step1: "1. ആധാർ നൽകുക", step2: "2. പരിശോധിക്കുക", step3: "3. സേവന മന്ത്രാലയം", numerals: ["൦", "൧", "൨", "൩", "൪", "൫", "൬", "൭", "൮", "൯"], selectRole: "നിങ്ങൾ ആരാണ്?", userDesc: "ഞാൻ സേവനങ്ങൾ ഉപയോഗിക്കുന്ന ഒരു പൗരനാണ്", adminDesc: "ഞാൻ കിയോസ്ക് കൈകാര്യം ചെയ്യുന്ന ഒരു ഉദ്യോഗസ്ഥനാണ്", langName: "ഭാഷ" },
        pa: { back: "ਵਾਪਸ", user: "ਉਪਭੋਗਤਾ", admin: "ਐਡਮਿਨ", title: "ਲਾਗਇਨ", subtitle: "ਪਛਾਣ ਦਿਓ", label: "ਆਧਾਰ ਨੰਬਰ ਭਰੋ", verify: "ਤਸਦੀਕ ਕਰੋ", scan: "ਫਿੰਗਰਪ੍ਰਿੰਟ ਸਕੈਨ", alert: "ਸਹੀ ਨੰਬਰ ਭਰੋ", secure: "ਸੁਰੱਖਿਅਤ • ਪਾਰਦਰਸ਼ੀ", encryption: "ਡਾਟਾ ਸੁਰੱਖਿਅਤ ਹੈ।", step1: "1. ਨੰਬਰ ਭਰੋ", step2: "2. ਤਸਦੀਕ", step3: "3. ਸੇਵਾਵਾਂ", numerals: ["੦", "੧", "੨", "੩", "੪", "੫", "੬", "੭", "੮", "੯"], selectRole: "ਤੁਸੀਂ ਕੌਣ ਹੋ?", userDesc: "ਮੈਂ ਸੇਵਾਵਾਂ ਦੀ ਵਰਤੋਂ ਕਰਨ ਵਾਲਾ ਨਾਗਰਿਕ ਹਾਂ", adminDesc: "ਮੈਂ ਕਿਓਸਕ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰਨ ਵਾਲਾ ਅਧਿਕਾਰੀ ਹਾਂ", langName: "ਭਾਸ਼ਾ" },
        or: { back: "ପଛକୁ", user: "ବ୍ୟବହାରକାରୀ", admin: "ଆଡମିନ", title: "ଲଗଇନ", subtitle: "ପରିଚୟ ଦିଅନ୍ତୁ", label: "ଆଧାର ନମ୍ବର ଦିଅନ୍ତୁ", verify: "ଯାଞ୍ଚ କରନ୍ତୁ", scan: "ଫିଙ୍ଗର ପ୍ରିଣ୍ଟ ସ୍କାନ", alert: "ସଠିକ ନମ୍ବର ଦିଅନ୍ତୁ", secure: "ସୁରକ୍ଷିତ • ସ୍ବଚ୍ଛ", encryption: "ତଥ୍ୟ ସୁରକ୍ଷିତ।", step1: "1. ନମ୍ବର ଦିଅନ୍ତୁ", step2: "2. ଯାଞ୍ଚ", step3: "3. ସେବା", numerals: ["୦", "୧", "୨", "୩", "୪", "୫", "୬", "୭", "୮", "୯"], selectRole: "ଆପଣ କିଏ?", userDesc: "ମୁଁ ସେବା ବ୍ୟବହାର କରୁଥିବା ଜଣେ ନାଗରିକ", adminDesc: "ମୁଁ କିଓସ୍କ ପରିଚାଳନା କରୁଥିବା ଜଣେ ଅଧିକାରୀ", langName: "ଭାଷା" },
        as: { back: "পিছলৈ", user: "ব্যৱহাৰকাৰী", admin: "এডমিন", title: "লগইন", subtitle: "পৰিচয় দিয়ক", label: "আধাৰ নম্বৰ লিখক", verify: "যাচাই কৰক", scan: "ফিংগাৰপ্ৰিণ্ট স্কেন", alert: "সঠিক নম্বৰ লিখক", secure: "সুৰক্ষিত • স্বচ্ছ", encryption: "তথ্য সুৰক্ষিত।", step1: "1. নম্বৰ লিখক", step2: "2. যাচাই", step3: "3. সেৱা", numerals: ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"], selectRole: "আপুনি কোন?", userDesc: "মই সেৱা বাছনি কৰা এজন নাগৰিক", adminDesc: "মই কিয়স্ক পৰিচালনা কৰা এজন বিষয়া", langName: "ভাষা" }
    };

    const t = (translations[lang] || translations.en) as LoginTranslationStrings;
    const currentLang = languages.find(l => l.code === lang) || languages[0];

    const formatAadhaar = (val: string) => {
        if (!val) return "XXXX XXXX XXXX";
        return val.split('').map(char => {
            const digit = parseInt(char);
            return (digit >= 0 && digit <= 9) ? t.numerals[digit] : char;
        }).join('');
    };

    const langSwitcher = (
        <div className={styles.langSwitcher}>
            <button className={styles.langBtn} onClick={() => setShowLangModal(!showLangModal)}>
                🌐 {currentLang.native} <span style={{ fontSize: '0.7rem' }}>▼</span>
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
    );

    if (view === "selection") {
        return (
            <div className={styles.container} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {langSwitcher}
                <div className={styles.selectionArea}>
                    <h1 className={styles.selectionTitle}>{t.selectRole || "Who are you?"}</h1>
                    <div className={styles.selectionGrid}>
                        <div className={styles.roleCard} onClick={() => setView("form")}>
                            <div className={styles.roleIcon}>👤</div>
                            <h3>{t.user}</h3>
                            <p>{t.userDesc || "Access citizen services via Aadhaar"}</p>
                        </div>
                        <div className={styles.roleCard} onClick={() => router.push("/admin/login")}>
                            <div className={styles.roleIcon}>🛡️</div>
                            <h3>{t.admin}</h3>
                            <p>{t.adminDesc || "Manage kiosk operations and tracking"}</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {langSwitcher}
            <div className={styles.leftPanel}>
                <div className={styles.illustration}>🔐</div>
                <h2>{t.secure}</h2>
                <p>{t.encryption}</p>
                <div className={styles.guide}>
                    <p>{t.step1}</p>
                    <p>{t.step2}</p>
                    <p>{t.step3}</p>
                </div>
            </div>

            <div className={styles.rightPanel}>
                <header className={styles.header}>
                    <button onClick={() => setView("selection")} className={styles.backButton} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
                        ← {t.back}
                    </button>
                    <h1>{t.user} {t.title}</h1>
                    <p>{t.subtitle}</p>
                </header>

                <div className={styles.form}>
                    <label className={styles.label}>{t.label}</label>
                    <div className={styles.inputDisplay}>
                        {formatAadhaar(aadhaar)}
                    </div>

                    <div className={styles.keypad}>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                            <button key={num} className={styles.key} onClick={() => handleDigit(num.toString())}>
                                {t.numerals[num]}
                            </button>
                        ))}
                        <button className={styles.keyAction} onClick={clear}>C</button>
                        <button className={styles.key} onClick={() => handleDigit("0")}>
                            {t.numerals[0]}
                        </button>
                        <button className={styles.keyAction} onClick={handleBackspace}>⌫</button>
                    </div>

                    <div className={styles.actions}>
                        <button
                            className={`${styles.primaryBtn} ${loading ? styles.loading : ''}`}
                            onClick={handleLogin}
                            disabled={loading}
                        >
                            {loading ? "..." : t.verify}
                        </button>
                        <div className={styles.otherAuth}>
                            <button className={styles.authBtn} onClick={() => alert("Simulating Camera for Fingerprint...")}>
                                👆 {t.scan}
                            </button>
                            <button className={styles.authBtn} onClick={() => alert("Simulating Camera for QR Code...")}>
                                📷 QR Scan
                            </button>
                            <button className={styles.authBtn} onClick={() => alert("Simulating Face Recognition...")}>
                                😊 Face ID
                            </button>
                        </div>
                        <button
                            className={styles.mobileLink}
                            onClick={() => alert("Switching to Mobile + OTP mode...")}
                        >
                            Login with Mobile Number Instead
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
