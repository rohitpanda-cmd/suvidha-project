"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function ReceiptPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ReceiptContent />
        </Suspense>
    );
}

function ReceiptContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;

    const translations: any = {
        en: {
            title: "Download Receipt",
            receiptTitle: "Payment Receipt",
            transactionId: "Transaction ID: TXN894521",
            date: "Date: 17 Jan 2026, 09:30 PM",
            consumer: "Consumer: Rajesh Kumar",
            consumerNo: "Consumer No: 1234567890",
            billAmount: "Bill Amount: ₹ 1,250.00",
            paymentMethod: "Payment Method: UPI",
            status: "Status: Successful",
            printBtn: "🖨️ Print Receipt",
            downloadBtn: "📥 Download PDF",
            smsBtn: "📱 Send via SMS",
            back: "Back"
        },
        hi: {
            title: "रसीद डाउनलोड करें",
            receiptTitle: "भुगतान रसीद",
            transactionId: "लेनदेन आईडी: TXN894521",
            date: "तारीख: 17 जनवरी 2026, 09:30 PM",
            consumer: "उपभोक्ता: राजेश कुमार",
            consumerNo: "उपभोक्ता संख्या: 1234567890",
            billAmount: "बिल राशि: ₹ 1,250.00",
            paymentMethod: "भुगतान विधि: यूपीआई",
            status: "स्थिति: सफल",
            printBtn: "🖨️ रसीद प्रिंट करें",
            downloadBtn: "📥 पीडीएफ डाउनलोड करें",
            smsBtn: "📱 एसएमएस के माध्यम से भेजें",
            back: "वापस"
        },
        mr: {
            title: "पावती डाउनलोड करा",
            receiptTitle: "पेमेंट पावती",
            transactionId: "व्यवहार आयडी: TXN894521",
            date: "तारीख: 17 जानेवारी 2026, 09:30 PM",
            consumer: "ग्राहक: राजेश कुमार",
            consumerNo: "ग्राहक क्रमांक: 1234567890",
            billAmount: "बिल रक्कम: ₹ 1,250.00",
            paymentMethod: "पेमेंट पद्धत: यूपीआय",
            status: "स्थिती: यशस्वी",
            printBtn: "🖨️ पावती प्रिंट करा",
            downloadBtn: "📥 पीडीएफ डाउनलोड करा",
            smsBtn: "📱 एसएमएसद्वारे पाठवा",
            back: "परत"
        }
    };

    const t = translations[lang] || translations.en;

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 📄</h1>
                </header>

                <div className={styles.receiptCard}>
                    <h2>{t.receiptTitle}</h2>
                    <div className={styles.receiptContent}>
                        <p><strong>{t.transactionId}</strong></p>
                        <p>{t.date}</p>
                        <hr />
                        <p>{t.consumer}</p>
                        <p>{t.consumerNo}</p>
                        <hr />
                        <p className={styles.amount}>{t.billAmount}</p>
                        <p>{t.paymentMethod}</p>
                        <p className={styles.status}>{t.status}</p>
                    </div>

                    <div className={styles.actions}>
                        <button className={styles.printBtn} onClick={() => alert("Printing receipt...")}>
                            {t.printBtn}
                        </button>
                        <button className={styles.downloadBtn} onClick={() => alert("Downloading PDF...")}>
                            {t.downloadBtn}
                        </button>
                        <button className={styles.smsBtn} onClick={() => alert("Sending via SMS...")}>
                            {t.smsBtn}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
