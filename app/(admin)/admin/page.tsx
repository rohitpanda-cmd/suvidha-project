"use client";

import styles from "./page.module.css";

const stats = [
    { title: "Kiosks Online", value: "124/126", sub: "98.4% Health", icon: "⚡", color: "#0D67CA" },
    { title: "Complaints Today", value: "32", sub: "12 Pending SLA", icon: "📋", color: "#F47B20" },
    { title: "New Connections", value: "45", sub: "18 Awaiting Review", icon: "🔌", color: "#65C466" },
    { title: "Revenue (Today)", value: "₹4.2L", sub: "+8.5% Week-on-Week", icon: "💰", color: "#9C27B0" },
];

const serviceFlow = [
    { name: "Bill Payments", value: 65, color: "#0D67CA" },
    { name: "New Connections", value: 20, color: "#65C466" },
    { name: "Complaint Lodging", value: 10, color: "#F47B20" },
    { name: "Subsidy Status", value: 5, color: "#9C27B0" },
];

export default function AdminDashboard() {
    return (
        <div className={styles.dashboard}>
            <header className={styles.pageHeader}>
                <div>
                    <h1>Electricity Admin Control</h1>
                    <p>Real-time monitoring of power services, kiosks, and citizen requests</p>
                </div>
                <div className={styles.headerActions}>
                    <button className={styles.refreshBtn}>🔄 Refresh Data</button>
                    <button className={styles.downloadBtn}>📥 Export Report</button>
                </div>
            </header>

            {/* Stats Grid */}
            <div className={styles.statsGrid}>
                {stats.map((stat, i) => (
                    <div key={i} className={styles.statCard}>
                        <div className={styles.statIcon} style={{ background: `${stat.color}15`, color: stat.color }}>
                            {stat.icon}
                        </div>
                        <div className={styles.statInfo}>
                            <span className={styles.statTitle}>{stat.title}</span>
                            <span className={styles.statValue}>{stat.value}</span>
                            <span className={styles.statSub}>{stat.sub}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className={styles.chartsRow}>
                <div className={styles.chartCard}>
                    <h3>Service Utilization</h3>
                    <div className={styles.barChart}>
                        {serviceFlow.map((service, i) => (
                            <div key={i} className={styles.barRow}>
                                <div className={styles.barLabel}>{service.name}</div>
                                <div className={styles.barTrack}>
                                    <div
                                        className={styles.barFill}
                                        style={{ width: `${service.value}%`, background: service.color }}
                                    ></div>
                                </div>
                                <div className={styles.barValue}>{service.value}%</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.chartCard}>
                    <h3>Kiosk Health Distribution</h3>
                    <div className={styles.healthStatus}>
                        <div className={styles.healthCircle}>
                            <div className={styles.innerCircle}>
                                <span className={styles.healthPercent}>98%</span>
                                <span className={styles.healthLabel}>Healthy</span>
                            </div>
                        </div>
                        <div className={styles.healthDetails}>
                            <div className={styles.healthItem}>
                                <span className={styles.dot} style={{ background: '#65C466' }}></span>
                                <span>Online (122)</span>
                            </div>
                            <div className={styles.healthItem}>
                                <span className={styles.dot} style={{ background: '#FDD835' }}></span>
                                <span>Maintenance (2)</span>
                            </div>
                            <div className={styles.healthItem}>
                                <span className={styles.dot} style={{ background: '#E53935' }}></span>
                                <span>Offline (0)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className={styles.activityCard}>
                <h3>Recent Alerts</h3>
                <div className={styles.activityList}>
                    {[
                        { time: "2 mins ago", msg: "Critical: Kiosk #042 (Sector 5) disconnected", type: "error" },
                        { time: "15 mins ago", msg: "Complaint #8821 assigned to Field Officer Sharma", type: "info" },
                        { time: "1 hour ago", msg: "Weekly efficiency report generated", type: "success" },
                        { time: "3 hours ago", msg: "System maintenance scheduled for Sat 02:00 AM", type: "warning" },
                    ].map((act, i) => (
                        <div key={i} className={styles.activityItem}>
                            <span className={`${styles.statusBadge} ${styles[act.type]}`}></span>
                            <span className={styles.activityMsg}>{act.msg}</span>
                            <span className={styles.activityTime}>{act.time}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
