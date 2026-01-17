"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function TrackPage() {
    return (
        <Suspense fallback={<div>Loading Tracking...</div>}>
            <TrackContent />
        </Suspense>
    );
}

function TrackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [bookingId, setBookingId] = useState("");
    const [trackingData, setTrackingData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const translations: any = {
        en: {
            title: "Track Cylinder Delivery",
            label: "Enter Booking ID or Scan QR",
            placeholder: "e.g., GAS456789",
            trackBtn: "Track Status",
            scanBtn: "📷 Scan QR Code",
            stages: ["Booked", "Dispatched", "Out for Delivery", "Delivered"],
            location: "Current Location:",
            eta: "Estimated Delivery:",
            back: "Back"
        },
        hi: {
            title: "सिलेंडर डिलीवरी ट्रैक करें",
            label: "बुकिंग आईडी दर्ज करें या क्यूआर स्कैन करें",
            placeholder: "उदा., GAS456789",
            trackBtn: "स्थिति ट्रैक करें",
            scanBtn: "📷 क्यूआर कोड स्कैन करें",
            stages: ["बुक किया गया", "भेजा गया", "डिलीवरी के लिए बाहर", "डिलीवर किया गया"],
            location: "वर्तमान स्थान:",
            eta: "अनुमानित डिलीवरी:",
            back: "वापस"
        },
        mr: {
            title: "सिलिंडर डिलिव्हरी ट्रॅक करा",
            label: "बुकिंग आयडी प्रविष्ट करा किंवा क्यूआर स्कॅन करा",
            placeholder: "उदा., GAS456789",
            trackBtn: "स्थिती ट्रॅक करा",
            scanBtn: "📷 क्यूआर कोड स्कॅन करा",
            stages: ["बुक केले", "पाठवले", "डिलिव्हरीसाठी बाहेर", "डिलिव्हर केले"],
            location: "सध्याचे स्थान:",
            eta: "अंदाजित डिलिव्हरी:",
            back: "परत"
        }
    };

    const t = translations[lang] || translations.en;

    const handleTrack = () => {
        if (!bookingId) return;
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setTrackingData({
                id: bookingId,
                stage: 2,
                location: "Sector 14 Distribution Hub",
                eta: "Today, by 6:00 PM"
            });
        }, 1500);
    };

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 🚚</h1>
                </header>

                <div className={styles.searchCard}>
                    <label>{t.label}</label>
                    <div className={styles.inputGroup}>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder={t.placeholder}
                            value={bookingId}
                            onChange={(e) => setBookingId(e.target.value)}
                        />
                        <button className={styles.trackBtn} onClick={handleTrack}>{t.trackBtn}</button>
                    </div>
                    <button className={styles.scanBtn} onClick={() => alert("Opening camera for QR scan...")}>
                        {t.scanBtn}
                    </button>
                </div>

                {loading && (
                    <div className={styles.loadingCard}>
                        <div className={styles.spinner}></div>
                    </div>
                )}

                {trackingData && (
                    <div className={styles.trackingCard}>
                        <h2>#{trackingData.id}</h2>
                        <div className={styles.progressTracker}>
                            {t.stages.map((stage: string, index: number) => (
                                <div key={index} className={`${styles.step} ${index <= trackingData.stage ? styles.activeStep : ''}`}>
                                    <div className={styles.stepDot}>
                                        {index < trackingData.stage ? "✓" : index + 1}
                                    </div>
                                    <span>{stage}</span>
                                </div>
                            ))}
                        </div>
                        <div className={styles.details}>
                            <div className={styles.detailRow}>
                                <span>{t.location}</span>
                                <strong>{trackingData.location}</strong>
                            </div>
                            <div className={styles.detailRow}>
                                <span>{t.eta}</span>
                                <strong>{trackingData.eta}</strong>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
