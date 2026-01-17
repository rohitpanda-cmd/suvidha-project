"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function ComplaintPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ComplaintContent />
        </Suspense>
    );
}

function ComplaintContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [complaintType, setComplaintType] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState<"form" | "success">("form");
    const [complaintId, setComplaintId] = useState("");

    const translations: any = {
        en: {
            title: "Lodge Electricity Complaint",
            typeLabel: "Select Complaint Type",
            types: ["Power Cut", "Meter Not Working", "High Bill Issue", "Street Light Failure", "Transformer Problem", "Other"],
            descLabel: "Description",
            photoBtn: "📷 Capture Photo",
            voiceBtn: "🎤 Record Voice",
            submitBtn: "Submit Complaint",
            success: "Complaint Registered!",
            successText: "Your complaint has been registered. You will receive updates via SMS.",
            complaintId: "Complaint ID:",
            back: "Back"
        },
        hi: {
            title: "बिजली शिकायत दर्ज करें",
            typeLabel: "शिकायत का प्रकार चुनें",
            types: ["बिजली कटौती", "मीटर काम नहीं कर रहा", "उच्च बिल समस्या", "स्ट्रीट लाइट खराब", "ट्रांसफार्मर समस्या", "अन्य"],
            descLabel: "विवरण",
            photoBtn: "📷 फोटो लें",
            voiceBtn: "🎤 आवाज रिकॉर्ड करें",
            submitBtn: "शिकायत जमा करें",
            success: "शिकायत दर्ज!",
            successText: "आपकी शिकायत दर्ज कर ली गई है। आपको एसएमएस के माध्यम से अपडेट मिलेगा।",
            complaintId: "शिकायत आईडी:",
            back: "वापस"
        },
        mr: {
            title: "वीज तक्रार नोंदवा",
            typeLabel: "तक्रारीचा प्रकार निवडा",
            types: ["वीज खंडित", "मीटर काम करत नाही", "जास्त बिल समस्या", "रस्त्याचा दिवा खराब", "ट्रान्सफॉर्मर समस्या", "इतर"],
            descLabel: "वर्णन",
            photoBtn: "📷 फोटो घ्या",
            voiceBtn: "🎤 आवाज रेकॉर्ड करा",
            submitBtn: "तक्रार सबमिट करा",
            success: "तक्रार नोंदवली!",
            successText: "तुमची तक्रार नोंदवली गेली आहे। तुम्हाला एसएमएसद्वारे अपडेट मिळेल।",
            complaintId: "तक्रार आयडी:",
            back: "परत"
        }
    };

    const t = translations[lang] || translations.en;

    const handleSubmit = () => {
        if (!complaintType) {
            alert("Please select complaint type");
            return;
        }
        const newId = "ELEC" + Math.floor(100000 + Math.random() * 900000);
        setComplaintId(newId);
        setStatus("success");
    };

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} ⚠️</h1>
                </header>

                {status === "form" && (
                    <div className={styles.formCard}>
                        <div className={styles.field}>
                            <label>{t.typeLabel}</label>
                            <select className={styles.select} value={complaintType} onChange={(e) => setComplaintType(e.target.value)}>
                                <option value="">-- Select --</option>
                                {t.types.map((type: string, i: number) => (
                                    <option key={i} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>

                        <div className={styles.field}>
                            <label>{t.descLabel}</label>
                            <textarea className={styles.textarea} rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
                        </div>

                        <div className={styles.mediaButtons}>
                            <button className={styles.mediaBtn} onClick={() => alert("Opening camera...")}>
                                {t.photoBtn}
                            </button>
                            <button className={styles.mediaBtn} onClick={() => alert("Recording voice...")}>
                                {t.voiceBtn}
                            </button>
                        </div>

                        <button className={styles.submitBtn} onClick={handleSubmit}>
                            {t.submitBtn}
                        </button>
                    </div>
                )}

                {status === "success" && (
                    <div className={styles.successCard}>
                        <div className={styles.successIcon}>✅</div>
                        <h2>{t.success}</h2>
                        <p>{t.successText}</p>
                        <div className={styles.idBox}>
                            <span>{t.complaintId}</span>
                            <strong>{complaintId}</strong>
                        </div>
                        <button className={styles.backBtn2} onClick={() => router.back()}>{t.back}</button>
                    </div>
                )}
            </main>
        </div>
    );
}
