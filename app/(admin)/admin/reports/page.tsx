"use client";

import styles from "./page.module.css";

const reportCategories = [
    { title: "Daily Analytics", description: "Summary of complaints, connections, and revenue for the last 24 hours.", type: "PDF" },
    { title: "Kiosk Usage Report", description: "Detailed breakdown of services used per kiosk location.", type: "CSV" },
    { title: "Monthly SLA Report", description: "Officer performance and resolution times against department SLAs.", type: "Excel" },
    { title: "Revenue Summary", description: "Financial report of all bill payments and connection fees.", type: "PDF" },
];

export default function ReportsPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Automated Reports</h1>
                    <p>Download generated analytics or schedule custom reports</p>
                </div>
                <button className={styles.scheduleBtn}>📅 Schedule New Job</button>
            </header>

            <div className={styles.grid}>
                {reportCategories.map((report, i) => (
                    <div key={i} className={styles.reportCard}>
                        <div className={styles.icon}>{report.type === 'PDF' ? '📄' : (report.type === 'CSV' ? '📊' : '📑')}</div>
                        <div className={styles.info}>
                            <h3>{report.title}</h3>
                            <p>{report.description}</p>
                            <div className={styles.actions}>
                                <button className={styles.downloadBtn}>Download {report.type}</button>
                                <button className={styles.emailBtn}>📧 Email Me</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.scheduledJobs}>
                <h3>Nightly Analytics Jobs</h3>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Job Name</th>
                            <th>Frequency</th>
                            <th>Last Run</th>
                            <th>Next Run</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Standard Daily Sync</td>
                            <td>Every Night (02:00)</td>
                            <td>Jan 17 02:00</td>
                            <td>Jan 18 02:00</td>
                            <td><span className={styles.statusOk}>Active</span></td>
                        </tr>
                        <tr>
                            <td>Revenue Reconciliation</td>
                            <td>Weekly (Sun 03:00)</td>
                            <td>Jan 11 03:00</td>
                            <td>Jan 18 03:00</td>
                            <td><span className={styles.statusOk}>Active</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
