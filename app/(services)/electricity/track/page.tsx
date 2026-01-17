"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function TrackPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <TrackContent />
        </Suspense>
    );
}

function TrackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [complaintId, setComplaintId] = useState("");
    const [trackingData, setTrackingData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const translations: any = {
        en: {
            title: "Track Complaint Status",
            label: "Enter Complaint ID or Scan QR",
            placeholder: "e.g., ELEC456789",
            trackBtn: "Track Status",
            scanBtn: "📷 Scan QR Code",
            status: "Status:",
            category: "Category:",
            registered: "Registered On:",
            resolution: "Expected Resolution:",
            back: "Back"
        },
        hi: {
            title: "शिकायत स्थिति ट्रैक करें",
            label: "शिकायत आईडी दर्ज करें या क्यूआर स्कैन करें",
            placeholder: "उदा., ELEC456789",
            trackBtn: "स्थिति ट्रैक करें",
            scanBtn: "📷 क्यूआर कोड स्कैन करें",
            status: "स्थिति:",
            category: "श्रेणी:",
            registered: "पंजीकृत:",
            resolution: "अपेक्षित समाधान:",
            back: "वापस"
        },
        mr: {
            title: "तक्रार स्थिती ट्रॅक करा",
            label: "तक्रार आयडी प्रविष्ट करा किंवा क्यूआर स्कॅन करा",
            placeholder: "उदा., ELEC456789",
            trackBtn: "स्थिती ट्रॅक करा",
            scanBtn: "📷 क्यूआर कोड स्कॅन करा",
            status: "स्थिती:",
            category: "श्रेणी:",
            registered: "नोंदणीकृत:",
            resolution: "अपेक्षित निराकरण:",
            back: "परत"
        }
    };

    const t = translations[lang] || translations.en;

    const handleTrack = () => {
        if (!complaintId) return;
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setTrackingData({
                id: complaintId,
                status: "In Progress",
                category: "Power Cut",
                registered: "15 Jan 2026",
                resolution: "Within 48 hours"
            });
        }, 1500);
    };

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 📋</h1>
                </header>

                <div className={styles.searchCard}>
                    <label>{t.label}</label>
                    <div className={styles.inputGroup}>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder={t.placeholder}
                            value={complaintId}
                            onChange={(e) => setComplaintId(e.target.value)}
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
                        <div className={styles.statusBadge} data-status={trackingData.status.toLowerCase().replace(' ', '-')}>
                            {trackingData.status}
                        </div>
                        <div className={styles.details}>
                            <div className={styles.detailRow}>
                                <span>{t.category}</span>
                                <strong>{trackingData.category}</strong>
                            </div>
                            <div className={styles.detailRow}>
                                <span>{t.registered}</span>
                                <strong>{trackingData.registered}</strong>
                            </div>
                            <div className={styles.detailRow}>
                                <span>{t.resolution}</span>
                                <strong>{trackingData.resolution}</strong>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
