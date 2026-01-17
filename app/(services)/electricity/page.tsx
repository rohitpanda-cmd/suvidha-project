"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./page.module.css";

export default function ElectricityPage() {
    const searchParams = useSearchParams();
    const lang = searchParams.get("lang") || "en";
    const [view, setView] = useState<"menu" | "pay" | "complaint">("menu");
    const [consumerId, setConsumerId] = useState("");

    const t: any = {
        title: {
            en: "Electricity Department", hi: "विद्युत विभाग", mr: "वीज विभाग",
            bn: "বিদ্যুৎ বিভাগ", te: "విద్యుత్ శాఖ", ta: "மின்சாரத் துறை",
            gu: "વીજળી વિભાગ", kn: "ವಿದ್ಯುತ್ ಇಲಾಖೆ", ml: "വൈദ്യുതി വകുപ്പ്",
            pa: "ਬਿਜਲੀ ਵਿਭਾਗ", or: "ବିଦ୍ୟୁତ୍ ବିଭାଗ", as: "বিদ্যুৎ বিভাগ"
        },
        menu: {
            pay: {
                en: "Pay Electricity Bill", hi: "बिजली बिल भुगतान", mr: "वीज बिल भरा",
                bn: "বিদ্যুৎ বিল পরিশোধ", te: "విద్యుత్ బిల్లు చెల్లించండి", ta: "மின்சாரக் கட்டணம்",
                gu: "વીજળી બિલ ચૂકવો", kn: "ವಿದ್ಯುತ್ ಬಿಲ್ ಪಾವತಿಸಿ", ml: "വൈദ്യുതി ബിൽ",
                pa: "ਬਿਜਲੀ ਬਿੱਲ ਦਾ ਭੁਗਤਾਨ", or: "ବିଦ୍ୟୁତ୍ ବିଲ୍ ପୈଠ", as: "বিদ্যুৎ বিল পৰিশোধ"
            },
            complaint: {
                en: "Lodge Complaint", hi: "शिकायत दर्ज करें", mr: "तक्रार नोंदवा",
                bn: "অভিযোগ জানান", te: "ఫిర్యాదు చేయండి", ta: "புகார் அளிக்கவும்",
                gu: "ફરિયાદ કરો", kn: "ದೂರು ನೀಡಿ", ml: "പരാതി നൽകുക",
                pa: "ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ", or: "ଅଭିଯୋଗ କରନ୍ତୁ", as: "অভিযোগ দাখিল কৰক"
            },
            new: {
                en: "New Connection", hi: "नया कनेक्शन", mr: "नवीन कनेक्शन",
                bn: "নতুন সংযোগ", te: "కొత్త కనెక్షన్", ta: "புதிய இணைப்பு",
                gu: "નવું જોડાણ", kn: "ಹೊಸ ಸಂಪರ್ಕ", ml: "പുതിയ കണക്ഷൻ",
                pa: "ਨਵਾਂ ਕੁਨੈਕਸ਼ਨ", or: "ନୂତନ ସଂଯୋଗ", as: "নতুন সংযোগ"
            },
        },
        pay: {
            label: {
                en: "Enter Consumer Number", hi: "उपभोक्ता संख्या दर्ज करें", mr: "ग्राहक क्रमांक प्रविष्ट करा",
                bn: "গ্রাহক নম্বর লিখুন", te: "వినియోగదారు సంఖ్య", ta: "நுகர்வோர் எண்",
                gu: "ગ્રાહક નંબર", kn: "ಗ್ರಾಹಕ ಸಂಖ್ಯೆ", ml: "ഉപഭോക്തൃ നമ്പർ",
                pa: "ਖਪਤਕਾਰ ਨੰਬਰ", or: "ଗ୍ରାହକ ସଂଖ୍ୟା", as: "গ্ৰাহক নম্বৰ"
            },
            payNow: {
                en: "Pay Now", hi: "अभी भुगतान करें", mr: "आता पैसे द्या",
                bn: "এখন প্রদান করুন", te: "ఇప్పుడే చెల్లించండి", ta: "இப்போது",
                gu: "ચૂકવણી કરો", kn: "ಈಗ ಪಾವತಿಸಿ", ml: "ഇപ്പോൾ പണമടയ്ക്കുക",
                pa: "ਹੁਣੇ ਭੁਗਤਾਨ ਕਰੋ", or: "ବର୍ତ୍ତମାନ ପୈଠ କରନ୍ତୁ", as: "এতিয়া পৰিশোধ কৰক"
            },
            amount: {
                en: "Bill Amount", hi: "बिल राशि", mr: "बिल रक्कम",
                bn: "বিলের পরিমাণ", te: "బిల్లు మొత్తం", ta: "பில் தொகை",
                gu: "બિલ રકમ", kn: "ಬಿಲ್ ಮೊತ್ತ", ml: "ബിൽ തുക",
                pa: "ਬਿੱਲ ਦੀ ਰਕਮ", or: "ବିଲ୍ ପରିମାଣ", as: "বিলৰ পৰিমাণ"
            },
            success: { en: "Payment Successful!", hi: "भुगतान सफल!", mr: "पैसे दिले!" }
        }
    };

    const currentLang = t.title[lang] ? lang : "en";

    const handlePay = () => {
        alert(t.pay.success[currentLang]);
        setView("menu");
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Link href={`/dashboard?lang=${lang}`} className={styles.backBtn}>← Back</Link>
                <h1>{t.title[currentLang]} ⚡</h1>
            </header>

            <main className={styles.main}>
                {view === "menu" && (
                    <div className={styles.grid}>
                        <div className={styles.card} onClick={() => setView("pay")}>
                            <div className={styles.icon}>💸</div>
                            <h3>{t.menu.pay[currentLang]}</h3>
                        </div>
                        <div className={styles.card} onClick={() => alert("Redirecting to Complaint Module...")}>
                            <div className={styles.icon}>⚠️</div>
                            <h3>{t.menu.complaint[currentLang]}</h3>
                        </div>
                        <div className={styles.card}>
                            <div className={styles.icon}>🔌</div>
                            <h3>{t.menu.new[currentLang]}</h3>
                        </div>
                    </div>
                )}

                {view === "pay" && (
                    <div className={styles.formContainer}>
                        <h2>{t.menu.pay[currentLang]}</h2>
                        <div className={styles.inputGroup}>
                            <label>{t.pay.label[currentLang]}</label>
                            <input
                                type="text"
                                value={consumerId}
                                onChange={(e) => setConsumerId(e.target.value)}
                                placeholder="10-digit Consumer ID"
                                className={styles.input}
                            />
                        </div>

                        {consumerId.length > 5 && (
                            <div className={styles.billPreview}>
                                <p>{t.pay.amount[currentLang]}: <strong>₹ 1,240.00</strong></p>
                                <p>Due Date: 25th Jan 2026</p>
                            </div>
                        )}

                        <button className={styles.primaryBtn} onClick={handlePay}>
                            {t.pay.payNow[currentLang]}
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
