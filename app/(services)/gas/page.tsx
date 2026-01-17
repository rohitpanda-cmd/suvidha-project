"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function GasDashboard() {
    return (
        <Suspense fallback={<div>Loading Gas Services...</div>}>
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
            title: "Gas Department Services",
            welcome: "Welcome",
            back: "Back to Dashboard",
            emergency: "🚨 Report Gas Leakage (EMERGENCY)",
            services: [
                { id: "book", title: "Book LPG Cylinder", icon: "🛢️", desc: "Book your refill instantly", link: "/gas/book" },
                { id: "track", title: "Track Delivery", icon: "🚚", desc: "Check cylinder delivery status", link: "/gas/track" },
                { id: "complaint", title: "Lodge Complaint", icon: "📝", desc: "Register gas-related issues", link: "/gas/complaint" },
                { id: "connection", title: "New Connection", icon: "🏠", desc: "Apply for new gas connection", link: "/gas/connection" },
                { id: "kyc", title: "Update KYC", icon: "👤", desc: "Update your details", link: "/gas/kyc" },
                { id: "history", title: "View History", icon: "📜", desc: "Booking & payment records", link: "/gas/history" },
            ]
        },
        hi: {
            title: "गैस विभाग सेवाएं",
            welcome: "स्वागत है",
            back: "डैशबोर्ड पर वापस जाएं",
            emergency: "🚨 गैस रिसाव की रिपोर्ट करें (आपातकाल)",
            services: [
                { id: "book", title: "एलपीजी सिलेंडर बुक करें", icon: "🛢️", desc: "तुरंत रिफिल बुक करें", link: "/gas/book" },
                { id: "track", title: "डिलीवरी ट्रैक करें", icon: "🚚", desc: "सिलेंडर डिलीवरी स्थिति जांचें", link: "/gas/track" },
                { id: "complaint", title: "शिकायत दर्ज करें", icon: "📝", desc: "गैस संबंधी समस्याएं दर्ज करें", link: "/gas/complaint" },
                { id: "connection", title: "नया कनेक्शन", icon: "🏠", desc: "नए गैस कनेक्शन के लिए आवेदन करें", link: "/gas/connection" },
                { id: "kyc", title: "केवाईसी अपडेट करें", icon: "👤", desc: "अपना विवरण अपडेट करें", link: "/gas/kyc" },
                { id: "history", title: "इतिहास देखें", icon: "📜", desc: "बुकिंग और भुगतान रिकॉर्ड", link: "/gas/history" },
            ]
        },
        mr: {
            title: "गॅस विभाग सेवा",
            welcome: "स्वागत आहे",
            back: "डॅशबोर्डवर परत जा",
            emergency: "🚨 गॅस गळतीची तक्रार करा (आणीबाणी)",
            services: [
                { id: "book", title: "एलपीजी सिलिंडर बुक करा", icon: "🛢️", desc: "त्वरित रिफिल बुक करा", link: "/gas/book" },
                { id: "track", title: "डिलिव्हरी ट्रॅक करा", icon: "🚚", desc: "सिलिंडर डिलिव्हरी स्थिती तपासा", link: "/gas/track" },
                { id: "complaint", title: "तक्रार नोंदवा", icon: "📝", desc: "गॅस संबंधित समस्या नोंदवा", link: "/gas/complaint" },
                { id: "connection", title: "नवीन कनेक्शन", icon: "🏠", desc: "नवीन गॅस कनेक्शनसाठी अर्ज करा", link: "/gas/connection" },
                { id: "kyc", title: "केवायसी अपडेट करा", icon: "👤", desc: "तुमचा तपशील अपडेट करा", link: "/gas/kyc" },
                { id: "history", title: "इतिहास पहा", icon: "📜", desc: "बुकिंग आणि पेमेंट रेकॉर्ड", link: "/gas/history" },
            ]
        }
    };

    const t = translations[lang] || translations.en;

    const handleServiceClick = (link: string) => {
        router.push(`${link}?lang=${lang}`);
    };

    const handleEmergency = () => {
        router.push(`/gas/emergency?lang=${lang}`);
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={() => router.push(`/dashboard?lang=${lang}`)} className={styles.backBtn}>
                    ← {t.back}
                </button>
                <h1>{t.title} 🔥</h1>
                <div className={styles.userBadge}>
                    {t.welcome}, {user}
                </div>
            </header>

            <main className={styles.main}>
                {/* Emergency Button - High Priority */}
                <div className={styles.emergencyCard} onClick={handleEmergency}>
                    <div className={styles.emergencyIcon}>🚨</div>
                    <h3>{t.emergency}</h3>
                </div>

                {/* Service Grid */}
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
                Smart Urban Digital Helpdesk Assistant • Gas Department
            </footer>
        </div>
    );
}
