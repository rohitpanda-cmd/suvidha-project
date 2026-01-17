"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function ElectricityDashboard() {
    return (
        <Suspense fallback={<div>Loading Electricity Services...</div>}>
            <DashboardContent />
        </Suspense>
    );
}

function DashboardContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;
    const user = searchParams.get("user") || "User";

    const translations: any = {
        en: {
            title: "Electricity Department Services",
            welcome: "Welcome",
            back: "Back to Dashboard",
            services: [
                { id: "pay", title: "Pay Electricity Bill", icon: "💳", desc: "Pay your current bill instantly", link: "/electricity/pay" },
                { id: "complaint", title: "Lodge Complaint", icon: "⚠️", desc: "Report electricity issues", link: "/electricity/complaint" },
                { id: "track", title: "Track Complaint", icon: "📋", desc: "Check complaint status", link: "/electricity/track" },
                { id: "connection", title: "New Connection", icon: "🔌", desc: "Apply for new electricity connection", link: "/electricity/connection" },
                { id: "history", title: "Bill History", icon: "📜", desc: "View past bills & payments", link: "/electricity/history" },
                { id: "receipt", title: "Download Receipt", icon: "📄", desc: "Get payment receipts", link: "/electricity/receipt" },
            ]
        },
        hi: {
            title: "बिजली विभाग सेवाएं",
            welcome: "स्वागत है",
            back: "डैशबोर्ड पर वापस जाएं",
            services: [
                { id: "pay", title: "बिजली बिल भुगतान", icon: "💳", desc: "अपना वर्तमान बिल तुरंत भुगतान करें", link: "/electricity/pay" },
                { id: "complaint", title: "शिकायत दर्ज करें", icon: "⚠️", desc: "बिजली की समस्याओं की रिपोर्ट करें", link: "/electricity/complaint" },
                { id: "track", title: "शिकायत ट्रैक करें", icon: "📋", desc: "शिकायत की स्थिति जांचें", link: "/electricity/track" },
                { id: "connection", title: "नया कनेक्शन", icon: "🔌", desc: "नए बिजली कनेक्शन के लिए आवेदन करें", link: "/electricity/connection" },
                { id: "history", title: "बिल इतिहास", icon: "📜", desc: "पिछले बिल और भुगतान देखें", link: "/electricity/history" },
                { id: "receipt", title: "रसीद डाउनलोड करें", icon: "📄", desc: "भुगतान रसीदें प्राप्त करें", link: "/electricity/receipt" },
            ]
        },
        mr: {
            title: "वीज विभाग सेवा",
            welcome: "स्वागत आहे",
            back: "डॅशबोर्डवर परत जा",
            services: [
                { id: "pay", title: "वीज बिल भरा", icon: "💳", desc: "तुमचे सध्याचे बिल त्वरित भरा", link: "/electricity/pay" },
                { id: "complaint", title: "तक्रार नोंदवा", icon: "⚠️", desc: "वीज समस्यांची तक्रार करा", link: "/electricity/complaint" },
                { id: "track", title: "तक्रार ट्रॅक करा", icon: "📋", desc: "तक्रारीची स्थिती तपासा", link: "/electricity/track" },
                { id: "connection", title: "नवीन कनेक्शन", icon: "🔌", desc: "नवीन वीज कनेक्शनसाठी अर्ज करा", link: "/electricity/connection" },
                { id: "history", title: "बिल इतिहास", icon: "📜", desc: "मागील बिले आणि पेमेंट पहा", link: "/electricity/history" },
                { id: "receipt", title: "पावती डाउनलोड करा", icon: "📄", desc: "पेमेंट पावत्या मिळवा", link: "/electricity/receipt" },
            ]
        }
    };

    const t = translations[lang] || translations.en;

    const handleServiceClick = (link: string) => {
        router.push(`${link}?lang=${lang}`);
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={() => router.push(`/dashboard?lang=${lang}`)} className={styles.backBtn}>
                    ← {t.back}
                </button>
                <h1>{t.title} ⚡</h1>
                <div className={styles.userBadge}>
                    {t.welcome}, {user}
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.grid}>
                    {t.services.map((service: any) => (
                        <div
                            key={service.id}
                            className={styles.card}
                            onClick={() => handleServiceClick(service.link)}
                        >
                            <div className={styles.icon}>{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </div>
                    ))}
                </div>
            </main>

            <footer className={styles.footer}>
                Smart Urban Digital Helpdesk Assistant • Electricity Department
            </footer>
        </div>
    );
}
