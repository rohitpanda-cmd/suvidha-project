"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function EmergencyPage() {
    return (
        <Suspense fallback={<div>Loading Emergency System...</div>}>
            <EmergencyContent />
        </Suspense>
    );
}

function EmergencyContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [status, setStatus] = useState<"initial" | "reporting" | "confirmed">("initial");
    const [emergencyId, setEmergencyId] = useState("");

    const translations: any = {
        en: {
            title: "Emergency Gas Leakage Report",
            warning: "⚠️ EMERGENCY ALERT",
            reportBtn: "REPORT GAS LEAKAGE NOW",
            reporting: "Sending Emergency Alert...",
            confirmed: "Emergency Alert Sent!",
            confirmedText: "Emergency response team has been notified. Help is on the way.",
            emergencyId: "Emergency ID:",
            location: "Location: Kiosk #K-2401, Sector 14",
            safetyTitle: "SAFETY INSTRUCTIONS:",
            safety: [
                "1. Evacuate the area immediately",
                "2. Do NOT use any electrical switches",
                "3. Do NOT light matches or lighters",
                "4. Open all windows and doors",
                "5. Call emergency: 1906 (24x7 Helpline)"
            ],
            back: "Back",
            close: "Close"
        },
        hi: {
            title: "आपातकालीन गैस रिसाव रिपोर्ट",
            warning: "⚠️ आपातकालीन अलर्ट",
            reportBtn: "अभी गैस रिसाव की रिपोर्ट करें",
            reporting: "आपातकालीन अलर्ट भेजा जा रहा है...",
            confirmed: "आपातकालीन अलर्ट भेजा गया!",
            confirmedText: "आपातकालीन प्रतिक्रिया टीम को सूचित कर दिया गया है। मदद आ रही है।",
            emergencyId: "आपातकालीन आईडी:",
            location: "स्थान: कियोस्क #K-2401, सेक्टर 14",
            safetyTitle: "सुरक्षा निर्देश:",
            safety: [
                "1. तुरंत क्षेत्र खाली करें",
                "2. किसी भी बिजली के स्विच का उपयोग न करें",
                "3. माचिस या लाइटर न जलाएं",
                "4. सभी खिड़कियां और दरवाजे खोलें",
                "5. आपातकालीन कॉल करें: 1906 (24x7 हेल्पलाइन)"
            ],
            back: "वापस",
            close: "बंद करें"
        },
        mr: {
            title: "आणीबाणी गॅस गळती अहवाल",
            warning: "⚠️ आणीबाणी सूचना",
            reportBtn: "आत्ताच गॅस गळतीचा अहवाल द्या",
            reporting: "आणीबाणी सूचना पाठवली जात आहे...",
            confirmed: "आणीबाणी सूचना पाठवली!",
            confirmedText: "आणीबाणी प्रतिसाद टीमला सूचित केले आहे। मदत येत आहे।",
            emergencyId: "आणीबाणी आयडी:",
            location: "स्थान: किओस्क #K-2401, सेक्टर 14",
            safetyTitle: "सुरक्षा सूचना:",
            safety: [
                "1. ताबडतोब क्षेत्र रिकामे करा",
                "2. कोणतेही विद्युत स्विच वापरू नका",
                "3. माचिस किंवा लाइटर पेटवू नका",
                "4. सर्व खिडक्या आणि दरवाजे उघडा",
                "5. आणीबाणी कॉल करा: 1906 (24x7 हेल्पलाइन)"
            ],
            back: "परत",
            close: "बंद करा"
        }
    };

    const t = translations[lang] || translations.en;

    const handleReport = () => {
        setStatus("reporting");
        setTimeout(() => {
            const newId = "EMG" + Math.floor(10000 + Math.random() * 90000);
            setEmergencyId(newId);
            setStatus("confirmed");
        }, 1500);
    };

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 🚨</h1>
                </header>

                {status === "initial" && (
                    <div className={styles.emergencyCard}>
                        <div className={styles.warningBanner}>
                            <h2>{t.warning}</h2>
                        </div>

                        <button className={styles.reportBtn} onClick={handleReport}>
                            {t.reportBtn}
                        </button>

                        <div className={styles.safetySection}>
                            <h3>{t.safetyTitle}</h3>
                            <div className={styles.safetyList}>
                                {t.safety.map((item: string, index: number) => (
                                    <div key={index} className={styles.safetyItem}>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {status === "reporting" && (
                    <div className={styles.reportingCard}>
                        <div className={styles.spinner}></div>
                        <p>{t.reporting}</p>
                    </div>
                )}

                {status === "confirmed" && (
                    <div className={styles.confirmedCard}>
                        <div className={styles.successIcon}>✅</div>
                        <h2>{t.confirmed}</h2>
                        <p>{t.confirmedText}</p>
                        <div className={styles.emergencyIdBox}>
                            <span>{t.emergencyId}</span>
                            <strong>{emergencyId}</strong>
                        </div>
                        <div className={styles.locationBox}>
                            📍 {t.location}
                        </div>
                        <button className={styles.closeBtn} onClick={() => router.back()}>
                            {t.close}
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
