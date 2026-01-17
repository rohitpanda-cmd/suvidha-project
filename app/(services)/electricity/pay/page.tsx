"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function PayBillPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PayBillContent />
        </Suspense>
    );
}

function PayBillContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [paymentMethod, setPaymentMethod] = useState("");
    const [status, setStatus] = useState<"bill" | "payment" | "processing" | "success">("bill");
    const [transactionId, setTransactionId] = useState("");

    const translations: any = {
        en: {
            title: "Pay Electricity Bill",
            consumer: "Consumer: Rajesh Kumar",
            consumerNo: "Consumer No: 1234567890",
            billAmount: "Current Bill Amount:",
            dueDate: "Due Date: 25 Jan 2026",
            outstanding: "Outstanding Dues: ₹ 0",
            payBtn: "Proceed to Payment",
            selectMethod: "Select Payment Method",
            upi: "UPI",
            card: "Debit/Credit Card",
            cash: "Cash",
            payNow: "Pay Now",
            processing: "Processing Payment...",
            success: "Payment Successful!",
            successText: "Your electricity bill has been paid successfully.",
            transactionId: "Transaction ID:",
            back: "Back",
            print: "Print Receipt"
        },
        hi: {
            title: "बिजली बिल भुगतान",
            consumer: "उपभोक्ता: राजेश कुमार",
            consumerNo: "उपभोक्ता संख्या: 1234567890",
            billAmount: "वर्तमान बिल राशि:",
            dueDate: "नियत तारीख: 25 जनवरी 2026",
            outstanding: "बकाया राशि: ₹ 0",
            payBtn: "भुगतान के लिए आगे बढ़ें",
            selectMethod: "भुगतान विधि चुनें",
            upi: "यूपीआई",
            card: "डेबिट/क्रेडिट कार्ड",
            cash: "नकद",
            payNow: "अभी भुगतान करें",
            processing: "भुगतान प्रक्रिया जारी है...",
            success: "भुगतान सफल!",
            successText: "आपका बिजली बिल सफलतापूर्वक भुगतान किया गया है।",
            transactionId: "लेनदेन आईडी:",
            back: "वापस",
            print: "रसीद प्रिंट करें"
        },
        mr: {
            title: "वीज बिल भरा",
            consumer: "ग्राहक: राजेश कुमार",
            consumerNo: "ग्राहक क्रमांक: 1234567890",
            billAmount: "सध्याची बिल रक्कम:",
            dueDate: "देय तारीख: 25 जानेवारी 2026",
            outstanding: "थकबाकी: ₹ 0",
            payBtn: "पेमेंटसाठी पुढे जा",
            selectMethod: "पेमेंट पद्धत निवडा",
            upi: "यूपीआय",
            card: "डेबिट/क्रेडिट कार्ड",
            cash: "रोख",
            payNow: "आत्ता भरा",
            processing: "पेमेंट प्रक्रिया सुरू आहे...",
            success: "पेमेंट यशस्वी!",
            successText: "तुमचे वीज बिल यशस्वीरित्या भरले गेले आहे।",
            transactionId: "व्यवहार आयडी:",
            back: "परत",
            print: "पावती प्रिंट करा"
        }
    };

    const t = translations[lang] || translations.en;

    const handleProceed = () => {
        setStatus("payment");
    };

    const handlePayment = () => {
        if (!paymentMethod) {
            alert("Please select a payment method");
            return;
        }
        setStatus("processing");
        setTimeout(() => {
            const newId = "TXN" + Math.floor(100000 + Math.random() * 900000);
            setTransactionId(newId);
            setStatus("success");
        }, 2000);
    };

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 💳</h1>
                </header>

                {status === "bill" && (
                    <div className={styles.billCard}>
                        <div className={styles.consumerInfo}>
                            <p>{t.consumer}</p>
                            <p>{t.consumerNo}</p>
                        </div>
                        <div className={styles.billDetails}>
                            <div className={styles.amountRow}>
                                <span>{t.billAmount}</span>
                                <strong className={styles.amount}>₹ 1,250.00</strong>
                            </div>
                            <p>{t.dueDate}</p>
                            <p>{t.outstanding}</p>
                        </div>
                        <button className={styles.proceedBtn} onClick={handleProceed}>
                            {t.payBtn}
                        </button>
                    </div>
                )}

                {status === "payment" && (
                    <div className={styles.paymentCard}>
                        <h2>{t.selectMethod}</h2>
                        <div className={styles.methodGrid}>
                            <button
                                className={`${styles.methodBtn} ${paymentMethod === 'upi' ? styles.selected : ''}`}
                                onClick={() => setPaymentMethod('upi')}
                            >
                                📱 {t.upi}
                            </button>
                            <button
                                className={`${styles.methodBtn} ${paymentMethod === 'card' ? styles.selected : ''}`}
                                onClick={() => setPaymentMethod('card')}
                            >
                                💳 {t.card}
                            </button>
                            <button
                                className={`${styles.methodBtn} ${paymentMethod === 'cash' ? styles.selected : ''}`}
                                onClick={() => setPaymentMethod('cash')}
                            >
                                💵 {t.cash}
                            </button>
                        </div>
                        <button className={styles.payNowBtn} onClick={handlePayment}>
                            {t.payNow}
                        </button>
                    </div>
                )}

                {status === "processing" && (
                    <div className={styles.processingCard}>
                        <div className={styles.spinner}></div>
                        <p>{t.processing}</p>
                    </div>
                )}

                {status === "success" && (
                    <div className={styles.successCard}>
                        <div className={styles.successIcon}>✅</div>
                        <h2>{t.success}</h2>
                        <p>{t.successText}</p>
                        <div className={styles.idBox}>
                            <span>{t.transactionId}</span>
                            <strong>{transactionId}</strong>
                        </div>
                        <div className={styles.actions}>
                            <button className={styles.printBtn} onClick={() => alert("Printing receipt...")}>
                                🖨️ {t.print}
                            </button>
                            <button className={styles.backBtn2} onClick={() => router.back()}>
                                {t.back}
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
