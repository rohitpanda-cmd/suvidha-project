"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import { LanguageCode } from "@/types";

export default function HistoryPage() {
    return (
        <Suspense fallback={<div>Loading History...</div>}>
            <HistoryContent />
        </Suspense>
    );
}

function HistoryContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const lang = (searchParams.get("lang") || "en") as LanguageCode;

    const history = [
        { id: "GAS894321", date: "15 Jan 2026", type: "Refill Booking", status: "Delivered", amount: "₹ 903.00" },
        { id: "GAS772109", date: "20 Dec 2025", type: "Refill Booking", status: "Delivered", amount: "₹ 903.00" },
        { id: "CMP443210", date: "05 Nov 2025", type: "Complaint", status: "Resolved", amount: "N/A" },
        { id: "GAS543210", date: "10 Oct 2025", type: "Refill Booking", status: "Delivered", amount: "₹ 850.00" },
    ];

    const translations: any = {
        en: {
            title: "Booking & Payment History",
            idHeader: "Transaction ID",
            dateHeader: "Date",
            typeHeader: "Type",
            statusHeader: "Status",
            amountHeader: "Amount",
            print: "Print",
            back: "Back"
        },
        hi: {
            title: "बुकिंग और भुगतान इतिहास",
            idHeader: "लेनदेन आईडी",
            dateHeader: "तारीख",
            typeHeader: "प्रकार",
            statusHeader: "स्थिति",
            amountHeader: "राशि",
            print: "प्रिंट",
            back: "वापस"
        },
        mr: {
            title: "बुकिंग आणि पेमेंट इतिहास",
            idHeader: "व्यवहार आयडी",
            dateHeader: "तारीख",
            typeHeader: "प्रकार",
            statusHeader: "स्थिती",
            amountHeader: "रक्कम",
            print: "प्रिंट",
            back: "परत"
        }
    };

    const t = translations[lang] || translations.en;

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <header className={styles.header}>
                    <button onClick={() => router.back()} className={styles.backBtn}>← {t.back}</button>
                    <h1>{t.title} 📜</h1>
                </header>

                <div className={styles.historyCard}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>{t.idHeader}</th>
                                <th>{t.dateHeader}</th>
                                <th>{t.typeHeader}</th>
                                <th>{t.statusHeader}</th>
                                <th>{t.amountHeader}</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((item) => (
                                <tr key={item.id}>
                                    <td className={styles.idCol}>{item.id}</td>
                                    <td>{item.date}</td>
                                    <td>{item.type}</td>
                                    <td>
                                        <span className={`${styles.status} ${styles[item.status.toLowerCase()]}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td>{item.amount}</td>
                                    <td>
                                        <button className={styles.printBtn} onClick={() => alert(`Printing receipt for ${item.id}...`)}>
                                            🖨️ {t.print}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
