"use client";

import styles from "./page.module.css";

const officers = [
    { name: "Officer Sharma", dept: "Sub-Division A", resolved: 124, avgTime: "4.2h", rating: 4.8 },
    { name: "Officer Gupta", dept: "Sub-Division B", resolved: 98, avgTime: "5.1h", rating: 4.5 },
    { name: "Officer Verma", dept: "Maintenance", resolved: 112, avgTime: "3.8h", rating: 4.9 },
];

export default function PerformanceTracking() {
    return (
        <div className={styles.container}>
            <h1>Field Officer Performance</h1>
            <p>Track resolution times and citizen satisfaction ratings</p>

            <div className={styles.grid}>
                {officers.map((o, i) => (
                    <div key={i} className={styles.officerCard}>
                        <div className={styles.header}>
                            <h3>{o.name}</h3>
                            <span className={styles.dept}>{o.dept}</span>
                        </div>
                        <div className={styles.stats}>
                            <div className={styles.statItem}>
                                <span className={styles.val}>{o.resolved}</span>
                                <span className={styles.lab}>Resolved</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.val}>{o.avgTime}</span>
                                <span className={styles.lab}>Avg Time</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.val}>{o.rating}⭐</span>
                                <span className={styles.lab}>Rating</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
