"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./page.module.css";

export default function GasPage() {
    const searchParams = useSearchParams();
    const lang = searchParams.get("lang") || "en";
    const [view, setView] = useState<"menu" | "book" | "subsidy">("menu");
    const [consumerNo, setConsumerNo] = useState("");

    const t: any = {
        title: { en: "Gas Distribution", hi: "गैस वितरण", mr: "गॅस वितरण" },
        book: { en: "Book Cylinder", hi: "सिलेंडर बुक करें", mr: "सिलिंडर बुक करा" },
        subsidy: { en: "Check Subsidy", hi: "सब्सिडी देखें", mr: "सबसिडी तपासा" },
        price: { en: "Current Price", hi: "वर्तमान मूल्य", mr: "सध्याची किंमत" },
        btnBook: { en: "Confirm & Book", hi: "पुष्टि करें और बुक करें", mr: "निश्चित करा आणि बुक करा" }
    };

    const currentLang = t.title[lang] ? lang : "en";

    const handleBook = () => {
        alert("Cylinder Booked Successfully! Ref: G/2026/8943");
        setView("menu");
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Link href={`/dashboard?lang=${lang}`} className={styles.backBtn}>← Back</Link>
                <h1>{t.title[currentLang]} 🔥</h1>
            </header>

            <div className={styles.flameBg}></div>

            <main className={styles.main}>
                {view === "menu" ? (
                    <div className={styles.grid}>
                        <div className={`${styles.card} glass-card`} onClick={() => setView("book")}>
                            <div className={styles.icon}>🛢️</div>
                            <h3>{t.book[currentLang]}</h3>
                            <p>₹ 903.00 / 14.2kg</p>
                        </div>
                        <div className={`${styles.card} glass-card`} onClick={() => alert("Subsidy: ₹ 200 credited to Bank X4567")}>
                            <div className={styles.icon}>💰</div>
                            <h3>{t.subsidy[currentLang]}</h3>
                        </div>
                    </div>
                ) : (
                    <div className={`${styles.formCard} glass-panel`}>
                        <h2>{t.book[currentLang]}</h2>
                        <div className={styles.infoRow}>
                            <span>Agency:</span>
                            <strong>Bharat Gas</strong>
                        </div>

                        <div className={styles.inputGroup}>
                            <label>LPG ID / Mobile Number</label>
                            <input
                                type="text"
                                className={styles.input}
                                placeholder="Enter 17-digit LPG ID"
                                value={consumerNo}
                                onChange={(e) => setConsumerNo(e.target.value)}
                            />
                        </div>

                        <div className={styles.priceTag}>
                            <span>Payable:</span>
                            <span className={styles.amount}>₹ 903.00</span>
                        </div>

                        <button className="btn-pro" onClick={handleBook} style={{ width: '100%', marginTop: '20px' }}>
                            {t.btnBook[currentLang]}
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
