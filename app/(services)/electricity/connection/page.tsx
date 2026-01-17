"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function ConnectionPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ConnectionContent />
        </Suspense>
    );
}

function ConnectionContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [applicationId, setApplicationId] = useState("");

    const translations: any = {
        en: {
            title: "New Gas Connection",
            step1: "Personal Details",
            step2: "Document Upload",
            step3: "Confirmation",
            nameLabel: "Full Name",
            addressLabel: "Address",
            nextBtn: "Next",
            uploadAadhaar: "Upload Aadhaar",
            uploadAddress: "Upload Address Proof",
            uploadPhoto: "Upload Photo",
            uploadRation: "Upload Ration Card",
            submitBtn: "Submit Application",
            success: "Application Submitted!",
            successText: "Your application has been submitted successfully.",
            applicationId: "Application ID:",
            back: "Back"
        },
        hi: {
            title: "नया गैस कनेक्शन",
            step1: "व्यक्तिगत विवरण",
            step2: "दस्तावेज़ अपलोड",
            step3: "पुष्टि",
            nameLabel: "पूरा नाम",
            addressLabel: "पता",
            nextBtn: "अगला",
            uploadAadhaar: "आधार अपलोड करें",
            uploadAddress: "पता प्रमाण अपलोड करें",
            uploadPhoto: "फोटो अपलोड करें",
            uploadRation: "राशन कार्ड अपलोड करें",
            submitBtn: "आवेदन जमा करें",
            success: "आवेदन जमा!",
            successText: "आपका आवेदन सफलतापूर्वक जमा हो गया है।",
            applicationId: "आवेदन आईडी:",
            back: "वापस"
        },
        mr: {
            title: "नवीन गॅस कनेक्शन",
            step1: "वैयक्तिक तपशील",
            step2: "दस्तऐवज अपलोड",
            step3: "पुष्टी",
            nameLabel: "पूर्ण नाव",
            addressLabel: "पत्ता",
            nextBtn: "पुढे",
            uploadAadhaar: "आधार अपलोड करा",
            uploadAddress: "पत्ता पुरावा अपलोड करा",
            uploadPhoto: "फोटो अपलोड करा",
            uploadRation: "रेशन कार्ड अपलोड करा",
            submitBtn: "अर्ज सबमिट करा",
            success: "अर्ज सबमिट!",
            successText: "तुमचा अर्ज यशस्वीरित्या सबमिट झाला आहे।",
            applicationId: "अर्ज आयडी:",
            back: "परत"
        }
    };

    const t = translations[lang] || translations.en;

    const handleSubmit = () => {
        const newId = "APP" + Math.floor(100000 + Math.random() * 900000);
        setApplicationId(newId);
        setStep(3);
    };

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 🏠</h1>
                </header>

                {step === 1 && (
                    <div className={styles.formCard}>
                        <div className={styles.field}>
                            <label>{t.nameLabel}</label>
                            <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className={styles.field}>
                            <label>{t.addressLabel}</label>
                            <textarea className={styles.textarea} rows={3} value={address} onChange={(e) => setAddress(e.target.value)} />
                        </div>
                        <button className={styles.nextBtn} onClick={() => setStep(2)}>{t.nextBtn}</button>
                    </div>
                )}

                {step === 2 && (
                    <div className={styles.formCard}>
                        <div className={styles.uploadGrid}>
                            <button className={styles.uploadBtn} onClick={() => alert("Uploading Aadhaar...")}>{t.uploadAadhaar}</button>
                            <button className={styles.uploadBtn} onClick={() => alert("Uploading Address Proof...")}>{t.uploadAddress}</button>
                            <button className={styles.uploadBtn} onClick={() => alert("Uploading Photo...")}>{t.uploadPhoto}</button>
                            <button className={styles.uploadBtn} onClick={() => alert("Uploading Ration Card...")}>{t.uploadRation}</button>
                        </div>
                        <button className={styles.submitBtn} onClick={handleSubmit}>{t.submitBtn}</button>
                    </div>
                )}

                {step === 3 && (
                    <div className={styles.successCard}>
                        <div className={styles.successIcon}>🎉</div>
                        <h2>{t.success}</h2>
                        <p>{t.successText}</p>
                        <div className={styles.idBox}>
                            <span>{t.applicationId}</span>
                            <strong>{applicationId}</strong>
                        </div>
                        <button className={styles.backBtn2} onClick={() => router.back()}>{t.back}</button>
                    </div>
                )}
            </main>
        </div>
    );
}
