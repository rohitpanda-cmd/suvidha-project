"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode, GenericTranslations } from "@/types";

interface StatusStep {
    label: string;
    date: string;
    done: boolean;
}

interface StatusData {
    id: string;
    date: string;
    category: string;
    steps: StatusStep[];
    currentStatus: string;
}

export default function StatusPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <StatusContent />
        </Suspense>
    );
}

function StatusContent() {
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [pnr, setPnr] = useState("");
    const [status, setStatus] = useState<StatusData | null>(null);

    const t: GenericTranslations = {
        title: {
            en: "Complaint Status", hi: "शिकायत की स्थिति", mr: "तक्रार स्थिती",
            bn: "অভিযোগের স্থিতি", te: "ఫిర్యాదు స్థితి", ta: "புகார் நிலை",
            gu: "ફરિયાદની સ્થિતિ", kn: "ದೂರು ಸ್ಥಿತಿ", ml: "പരാതി നില",
            pa: "ਸ਼ਿਕਾਇਤ ਦੀ ਸਥਿਤੀ", or: "ଅଭିଯୋଗ ସ୍ଥିତି", as: "অভিযোগৰ স্থিতি"
        },
        label: {
            en: "Enter Complaint ID / PNR", hi: "शिकायत आईडी / PNR दर्ज करें", mr: "तक्रार आयडी / PNR प्रविष्ट करा",
            bn: "অভিযোগ আইডি লিখুন", te: "ఫిర్యాదు ID నమోదు చేయండి", ta: "புகார் ஐடியை உள்ளிடவும்",
            gu: "ફરિયાદ ID દાખલ કરો", kn: "ದೂರು ಐಡಿ ನಮೂದಿಸಿ", ml: "പരാതി ഐഡി നൽകുക",
            pa: "ਸ਼ਿਕਾਇਤ ਆਈਡੀ ਦਰਜ ਕਰੋ", or: "ଅଭିଯୋଗ ID ପ୍ରବେଶ କରନ୍ତୁ", as: "অভিযোগ আইডি লিখক"
        },
        btn: {
            en: "Check Status", hi: "स्थिति देखें", mr: "स्थिती तपासा",
            bn: "স্থিতি দেখুন", te: "స్థితిని తనిఖీ చేయండి", ta: "நிலையைச் சரிபார்க்கவும்",
            gu: "સ્થિતિ તપાસો", kn: "ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ", ml: "നില പരിശോധിക്കുക",
            pa: "ਸਥਿਤੀ ਚੈੱਕ ਕਰੋ", or: "ସ୍ଥିତି ଯାଞ୍ଚ କରନ୍ତୁ", as: "স্থিতি পৰীক্ষা কৰক"
        },
        current: {
            en: "Current Status", hi: "वर्तमान स्थिति", mr: "सध्याची स्थिती",
            bn: "বর্তমান অবস্থা", te: "ప్రస్తుత స్థితి", ta: "தற்போதைய நிலை",
            gu: "વર્તમાન સ્થિતિ", kn: "ಪ್ರಸ್ತುತ ಸ್ಥಿತಿ", ml: "നിലവിലെ അവസ്ഥ",
            pa: "ਮੌਜੂਦਾ ਸਥਿਤੀ", or: "ବର୍ତ୍ତମାନର ସ୍ଥିତି", as: "বৰ্তমান স্থিতি"
        }
    };

    const currentLang = t.title[lang] ? lang : "en";

    const handleCheck = () => {
        // Mock Result simulating a simplified Railway PNR status
        if (pnr.length > 5) {
            setStatus({
                id: pnr,
                date: "14 Jan 2026",
                category: "Electricity - Meter Fault",
                steps: [
                    { label: "Submitted", date: "14 Jan", done: true },
                    { label: "Processing", date: "15 Jan", done: true },
                    { label: "Field Visit", date: "Scheduled 18 Jan", done: false },
                    { label: "Resolved", date: "-", done: false }
                ],
                currentStatus: "RAC / Processing (In Progress)"
            });
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Link href={`/dashboard?lang=${lang}`} className={styles.backBtn}>← Back</Link>
                <h1>{t.title[currentLang]} 🛤️</h1>
            </header>

            <main className={styles.main}>
                <div className={styles.searchCard}>
                    <label>{t.label[currentLang]}</label>
                    <div className={styles.inputRow}>
                        <input
                            type="text"
                            className={styles.pnrInput}
                            placeholder="e.g. EL-2026-8899"
                            value={pnr}
                            onChange={(e) => setPnr(e.target.value.toUpperCase())}
                        />
                        <button className={styles.checkBtn} onClick={handleCheck}>
                            {t.btn[currentLang]}
                        </button>
                    </div>
                </div>

                {status && (
                    <div className={styles.ticketCard}>
                        <div className={styles.ticketHeader}>
                            <div>
                                <span className={styles.labelBlock}>PNR / ID</span>
                                <div className={styles.valueBlock}>{status.id}</div>
                            </div>
                            <div>
                                <span className={styles.labelBlock}>Date</span>
                                <div className={styles.valueBlock}>{status.date}</div>
                            </div>
                            <div>
                                <span className={styles.labelBlock}>Category</span>
                                <div className={styles.valueBlock}>{status.category}</div>
                            </div>
                        </div>

                        <div className={styles.statusRow}>
                            <span className={styles.statusLabel}>{t.current[currentLang]}:</span>
                            <span className={styles.statusValue}>{status.currentStatus}</span>
                        </div>

                        {/* Railway Style Timeline */}
                        <div className={styles.timeline}>
                            {status.steps.map((step: StatusStep, index: number) => (
                                <div key={index} className={`${styles.step} ${step.done ? styles.stepDone : ''}`}>
                                    <div className={styles.circle}></div>
                                    <div className={styles.stepLabel}>{step.label}</div>
                                    <div className={styles.stepDate}>{step.date}</div>
                                </div>
                            ))}
                            <div className={styles.line}></div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
