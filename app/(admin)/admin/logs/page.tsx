"use client";

import styles from "./page.module.css";

const logs = [
    { id: "LOG_7721", admin: "Adani Admin", action: "Approved New Connection REQ-4403", timestamp: "Jan 17, 2026 14:22:10", ip: "192.168.1.105" },
    { id: "LOG_7720", admin: "Officer Sharma", action: "Login Successful", timestamp: "Jan 17, 2026 12:05:45", ip: "192.168.1.112" },
    { id: "LOG_7719", admin: "Adani Admin", action: "Corrected Bill 1002934 (Amount Adjusted)", timestamp: "Jan 17, 2026 11:30:02", ip: "192.168.1.105" },
    { id: "LOG_7718", admin: "Super Admin", action: "System Maintenance Scheduled", timestamp: "Jan 17, 2026 09:15:00", ip: "10.0.0.1" },
    { id: "LOG_7717", admin: "Field Officer Gupta", action: "Marked Complaint ELE-8823 as Resolved", timestamp: "Jan 17, 2026 08:45:12", ip: "4G_Mobile_Net" },
];

export default function AuditLogsPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Audit Trails & Security Logs</h1>
                    <p>Transparent record of every administrative action for accountability</p>
                </div>
                <div className={styles.filters}>
                    <input type="text" placeholder="Search by Admin or Action..." className={styles.searchInput} />
                    <button className={styles.exportBtn}>Export CSV</button>
                </div>
            </header>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Log ID</th>
                            <th>Admin / Officer</th>
                            <th>Action Performed</th>
                            <th>Timestamp</th>
                            <th>Source IP</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.map((log) => (
                            <tr key={log.id}>
                                <td className={styles.idCell}>{log.id}</td>
                                <td className={styles.adminCell}>
                                    <span className={styles.adminIcon}>👤</span>
                                    {log.admin}
                                </td>
                                <td className={styles.actionCell}>{log.action}</td>
                                <td className={styles.timeCell}>{log.timestamp}</td>
                                <td className={styles.ipCell}>{log.ip}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className={styles.securityAlert}>
                <span className={styles.alertIcon}>🛡️</span>
                <p>All logs are cryptographically signed and immutable. Deletion of audit records is strictly restricted to Super Admins with high-level clearance.</p>
            </div>
        </div>
    );
}
