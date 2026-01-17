"use client";

import styles from "./page.module.css";

const kiosks = [
    { id: "K-DEL-001", location: "Connaught Place", status: "Online", lastActive: "Just now", health: 98 },
    { id: "K-DEL-002", location: "Noida Sector 18", status: "Online", lastActive: "Just now", health: 100 },
    { id: "K-DEL-003", location: "Gurugram Metro", status: "Maintenance", lastActive: "15 mins ago", health: 45 },
    { id: "K-DEL-004", location: "Terminal 3 Airport", status: "Online", lastActive: "5 mins ago", health: 92 },
    { id: "K-BOM-012", location: "Bandra Station", status: "Online", lastActive: "Just now", health: 99 },
];

export default function KioskMonitoring() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Kiosk Monitoring</h1>
                    <p>Live heartbeat and hardware health across the network</p>
                </div>
                <div className={styles.legend}>
                    <div className={styles.legendItem}><span className={styles.onlineDot}></span> Online</div>
                    <div className={styles.legendItem}><span className={styles.offlineDot}></span> Offline</div>
                    <div className={styles.legendItem}><span className={styles.maintDot}></span> Maintenance</div>
                </div>
            </header>

            <div className={styles.kioskGrid}>
                {kiosks.map((kiosk) => (
                    <div key={kiosk.id} className={styles.kioskCard}>
                        <div className={styles.cardHeader}>
                            <h3>{kiosk.id}</h3>
                            <span className={`${styles.statusBadge} ${styles[kiosk.status]}`}>
                                {kiosk.status}
                            </span>
                        </div>
                        <p className={styles.location}>📍 {kiosk.location}</p>

                        <div className={styles.hwHealth}>
                            <div className={styles.hwLabel}>
                                <span>Hardware Health</span>
                                <span>{kiosk.health}%</span>
                            </div>
                            <div className={styles.hwTrack}>
                                <div
                                    className={styles.hwFill}
                                    style={{
                                        width: `${kiosk.health}%`,
                                        background: kiosk.health > 80 ? '#65C466' : (kiosk.health > 50 ? '#FDD835' : '#E53935')
                                    }}
                                ></div>
                            </div>
                        </div>

                        <div className={styles.diagnostics}>
                            <div className={styles.diagItem}>
                                <span className={styles.diagLabel}>Printer</span>
                                <span className={styles.diagValue}>✅ OK</span>
                            </div>
                            <div className={styles.diagItem}>
                                <span className={styles.diagLabel}>Scanner</span>
                                <span className={styles.diagValue}>✅ OK</span>
                            </div>
                            <div className={styles.diagItem}>
                                <span className={styles.diagLabel}>Touch</span>
                                <span className={styles.diagValue}>✅ OK</span>
                            </div>
                        </div>

                        <div className={styles.cardFooter}>
                            <span>Last heartbeat: {kiosk.lastActive}</span>
                            <button className={styles.remoteBtn}>Remote Fix</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
