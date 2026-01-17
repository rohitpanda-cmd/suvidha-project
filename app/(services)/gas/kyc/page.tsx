"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function KYCPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <KYCContent />
        </Suspense>
    );
}

function KYCContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [mobile, setMobile] = useState("");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState<"form" | "success">("form");

    const translations: any = {
        en: {
            title: "Update KYC Details",
            mobileLabel: "Mobile Number",
            addressLabel: "Address",
            uploadBtn: "Upload Supporting Documents",
            updateBtn: "Update Details",
            success: "KYC Updated Successfully!",
            successText: "Your details have been updated. The gas agency will verify and update your records.",
            back: "Back"
        },
        hi: {
            title: "केवाईसी विवरण अपडेट करें",
            mobileLabel: "मोबाइल नंबर",
            addressLabel: "पता",
            uploadBtn: "सहायक दस्तावेज़ अपलोड करें",
            updateBtn: "विवरण अपडेट करें",
            success: "केवाईसी सफलतापूर्वक अपडेट!",
            successText: "आपका विवरण अपडेट कर दिया गया है। गैस एजेंसी सत्यापित करेगी और आपके रिकॉर्ड अपडेट करेगी।",
            back: "वापस"
        },
        mr: {
            title: "केवायसी तपशील अपडेट करा",
            mobileLabel: "मोबाइल नंबर",
            addressLabel: "पत्ता",
            uploadBtn: "सहायक दस्तऐवज अपलोड करा",
            updateBtn: "तपशील अपडेट करा",
            success: "केवायसी यशस्वीरित्या अपडेट!",
            successText: "तुमचा तपशील अपडेट केला गेला आहे। गॅस एजन्सी सत्यापित करेल आणि तुमचे रेकॉर्ड अपडेट करेल।",
            back: "परत"
        }
    };

    const t = translations[lang] || translations.en;

    const handleUpdate = () => {
        setStatus("success");
    };

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 👤</h1>
                </header>

                {status === "form" && (
                    <div className={styles.formCard}>
                        <div className={styles.field}>
                            <label>{t.mobileLabel}</label>
                            <input className={styles.input} type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} />
                        </div>
                        <div className={styles.field}>
                            <label>{t.addressLabel}</label>
                            <textarea className={styles.textarea} rows={3} value={address} onChange={(e) => setAddress(e.target.value)} />
                        </div>
                        <button className={styles.uploadBtn} onClick={() => alert("Opening document upload...")}>
                            📄 {t.uploadBtn}
                        </button>
                        <button className={styles.updateBtn} onClick={handleUpdate}>
                            {t.updateBtn}
                        </button>
                    </div>
                )}

                {status === "success" && (
                    <div className={styles.successCard}>
                        <div className={styles.successIcon}>✅</div>
                        <h2>{t.success}</h2>
                        <p>{t.successText}</p>
                        <button className={styles.backBtn2} onClick={() => router.back()}>{t.back}</button>
                    </div>
                )}
            </main>
        </div>
    );
}
