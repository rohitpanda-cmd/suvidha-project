"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode, GenericTranslations } from "@/types";

export default function MunicipalPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <MunicipalContent />
        </Suspense>
    );
}

function MunicipalContent() {
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const defaultTab = searchParams.get("tab") || "menu";
    const [view, setView] = useState<string>(defaultTab);

    const [text, setText] = useState("");

    const t: GenericTranslations = {
        title: { en: "Municipal Corporation", hi: "नगर निगम", mr: "महानगरपालिका" },
        water: { en: "Water Tax", hi: "जल कर", mr: "पाणीपट्टी" },
        property: { en: "Property Tax", hi: "संपत्ति कर", mr: "मालमत्ता कर" },
        birth: { en: "Birth Certificate", hi: "जन्म प्रमाण पत्र", mr: "जन्म दाखला" },
        pay: { en: "Pay Now", hi: "भुगतान करें", mr: "पैसे भरा" }
    };

    const currentLang = t.title[lang] ? lang : "en";

    const handlePay = () => {
        alert("Tax Paid Successfully! Receipt sent to mobile.");
        setView("menu");
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Link href={`/dashboard?lang=${lang}`} className={styles.backBtn}>← Back</Link>
                <h1>{t.title[currentLang]} 🏛️</h1>
            </header>

            <div className={styles.urbanBg}></div>

            <main className={styles.main}>
                {view === "menu" ? (
                    <div className={styles.grid}>
                        <div className={`${styles.card} glass-card`} onClick={() => setView("water")}>
                            <div className={styles.icon}>💧</div>
                            <h3>{t.water[currentLang]}</h3>
                        </div>
                        <div className={`${styles.card} glass-card`} onClick={() => setView("tax")}>
                            <div className={styles.icon}>🏠</div>
                            <h3>{t.property[currentLang]}</h3>
                        </div>
                        <div className={`${styles.card} glass-card`} onClick={() => alert("Printing Application Form...")}>
                            <div className={styles.icon}>📜</div>
                            <h3>{t.birth[currentLang]}</h3>
                        </div>
                    </div>
                ) : (
                    <div className={`${styles.formCard} glass-panel`}>
                        <h2>
                            {view === "water" ? t.water[currentLang] : t.property[currentLang]}
                        </h2>

                        <div className={styles.inputGroup}>
                            <label>Property / Water Connection ID</label>
                            <input
                                type="text"
                                className={styles.input}
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="e.g. MC-2024-X99"
                            />
                        </div>

                        {text.length > 3 && (
                            <div className={styles.billDetails}>
                                <p>Owner: <strong>Rohit Sharma</strong></p>
                                <p>Address: Block A, Cyber City</p>
                                <div className={styles.amount}>Due: ₹ {view === 'water' ? '450' : '2,300'}</div>
                            </div>
                        )}

                        <button className="btn-pro" onClick={handlePay} style={{ width: '100%' }}>
                            {t.pay[currentLang]}
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
