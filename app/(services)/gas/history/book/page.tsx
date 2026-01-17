"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function BookPage() {
    return (
        <Suspense fallback={<div>Loading Booking System...</div>}>
            <BookContent />
        </Suspense>
    );
}

function BookContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const [bookingStatus, setBookingStatus] = useState<"initial" | "processing" | "success">("initial");
    const [bookingId, setBookingId] = useState("");

    const translations: any = {
        en: {
            title: "LPG Cylinder Booking",
            lastBooking: "Last Booking: 12 Dec 2025",
            consumer: "Consumer: Rahul Sharma",
            agency: "Agency: HP Gas (Central District)",
            price: "Current Price: ₹ 903.00",
            weight: "Weight: 14.2 kg",
            availability: "✓ In Stock",
            bookBtn: "CONFIRM & BOOK NOW",
            processing: "Connecting to Gas Agency...",
            success: "Booking Successful!",
            successText: "Your cylinder has been booked. You will receive SMS confirmation shortly.",
            bookingId: "Booking ID:",
            back: "Back",
            print: "Print Receipt",
            smsNote: "SMS sent to registered mobile number"
        },
        hi: {
            title: "एलपीजी सिलेंडर बुकिंग",
            lastBooking: "अंतिम बुकिंग: 12 दिसंबर 2025",
            consumer: "उपभोक्ता: राहुल शर्मा",
            agency: "एजेंसी: एचपी गैस (केंद्रीय जिला)",
            price: "वर्तमान मूल्य: ₹ 903.00",
            weight: "वजन: 14.2 किग्रा",
            availability: "✓ स्टॉक में",
            bookBtn: "पुष्टि करें और बुक करें",
            processing: "गैस एजेंसी से कनेक्ट हो रहा है...",
            success: "बुकिंग सफल!",
            successText: "आपका सिलेंडर बुक हो गया है। आपको जल्द ही एसएमएस पुष्टिकरण प्राप्त होगा।",
            bookingId: "बुकिंग आईडी:",
            back: "वापस",
            print: "रसीद प्रिंट करें",
            smsNote: "पंजीकृत मोबाइल नंबर पर एसएमएस भेजा गया"
        },
        mr: {
            title: "एलपीजी सिलिंडर बुकिंग",
            lastBooking: "शेवटची बुकिंग: 12 डिसेंबर 2025",
            consumer: "ग्राहक: राहुल शर्मा",
            agency: "एजन्सी: एचपी गॅस (मध्य जिल्हा)",
            price: "सध्याची किंमत: ₹ 903.00",
            weight: "वजन: 14.2 किलो",
            availability: "✓ स्टॉक मध्ये",
            bookBtn: "निश्चित करा आणि बुक करा",
            processing: "गॅस एजन्सीशी कनेक्ट होत आहे...",
            success: "बुकिंग यशस्वी!",
            successText: "तुमचा सिलिंडर बुक झाला आहे। तुम्हाला लवकरच एसएमएस पुष्टीकरण मिळेल।",
            bookingId: "बुकिंग आयडी:",
            back: "परत",
            print: "पावती प्रिंट करा",
            smsNote: "नोंदणीकृत मोबाइल नंबरवर एसएमएस पाठवला"
        }
    };

    const t = translations[lang] || translations.en;

    const handleBook = () => {
        setBookingStatus("processing");
        setTimeout(() => {
            const newId = "GAS" + Math.floor(100000 + Math.random() * 900000);
            setBookingId(newId);
            setBookingStatus("success");
        }, 2000);
    };

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 🛢️</h1>
                </header>

                {bookingStatus === "initial" && (
                    <div className={styles.bookingCard}>
                        <div className={styles.infoGrid}>
                            <div className={styles.infoItem}>
                                <span className={styles.label}>{t.consumer}</span>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.label}>{t.agency}</span>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.label}>{t.lastBooking}</span>
                            </div>
                        </div>

                        <div className={styles.priceCard}>
                            <div className={styles.priceRow}>
                                <span>{t.weight}</span>
                                <strong className={styles.price}>{t.price}</strong>
                            </div>
                            <div className={styles.availability}>{t.availability}</div>
                        </div>

                        <button className={styles.bookBtn} onClick={handleBook}>
                            {t.bookBtn}
                        </button>
                    </div>
                )}

                {bookingStatus === "processing" && (
                    <div className={styles.loadingCard}>
                        <div className={styles.spinner}></div>
                        <p>{t.processing}</p>
                    </div>
                )}

                {bookingStatus === "success" && (
                    <div className={styles.successCard}>
                        <div className={styles.successIcon}>🎉</div>
                        <h2>{t.success}</h2>
                        <p>{t.successText}</p>
                        <div className={styles.bookingIdBox}>
                            <span>{t.bookingId}</span>
                            <strong>{bookingId}</strong>
                        </div>
                        <div className={styles.smsNote}>📱 {t.smsNote}</div>
                        <div className={styles.actions}>
                            <button className={styles.printBtn} onClick={() => alert("Printing receipt...")}>
                                🖨️ {t.print}
                            </button>
                            <button className={styles.backBtnAlt} onClick={() => router.back()}>
                                {t.back}
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
