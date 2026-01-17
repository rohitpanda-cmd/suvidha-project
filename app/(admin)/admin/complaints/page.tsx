"use client";

import { useState } from "react";
import styles from "./page.module.css";

const initialComplaints = [
    { id: "ELE-8821", citizen: "Rajesh Kumar", type: "Meter Fault", status: "Pending", area: "Sector 14", date: "Jan 17, 2026", sla: "12h left", officer: "-" },
    { id: "ELE-8822", citizen: "Anita Devi", type: "Power Outage", status: "In Progress", area: "Vasant Kunj", date: "Jan 17, 2026", sla: "2h overdue", officer: "Officer Sharma" },
    { id: "ELE-8823", citizen: "Sunil Verma", type: "Billing Error", status: "Resolved", area: "Dwarka", date: "Jan 15, 2026", sla: "Resolved", officer: "Officer Gupta" },
    { id: "ELE-8824", citizen: "Meera Singh", type: "Wire Danging", status: "Pending", area: "Sector 22", date: "Jan 17, 2026", sla: "36h left", officer: "-" },
    { id: "ELE-8825", citizen: "Amit Shah", type: "Meter Fault", status: "Resolved", area: "Rohini", date: "Jan 14, 2026", sla: "Resolved", officer: "Officer Verma" },
];

export default function ComplaintCenter() {
    const [filter, setFilter] = useState("All");

    const filtered = filter === "All" ? initialComplaints : initialComplaints.filter(c => c.status === filter);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Complaint Management</h1>
                    <p>Track, assign, and resolve citizen grievances</p>
                </div>
                <div className={styles.filters}>
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className={styles.filterSelect}>
                        <option value="All">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>
            </header>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Citizen</th>
                            <th>Issue</th>
                            <th>Area</th>
                            <th>Assigned To</th>
                            <th>SLA Status</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((comp) => (
                            <tr key={comp.id}>
                                <td className={styles.idCell}>{comp.id}</td>
                                <td>{comp.citizen}</td>
                                <td>{comp.type}</td>
                                <td>{comp.area}</td>
                                <td className={styles.officerCell}>{comp.officer}</td>
                                <td>
                                    <span className={`${styles.slaBadge} ${comp.sla.includes('overdue') ? styles.overdue : ''}`}>
                                        {comp.sla}
                                    </span>
                                </td>
                                <td>
                                    <span className={`${styles.statusBadge} ${styles[comp.status.replace(" ", "")]}`}>
                                        {comp.status}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.actionBtns}>
                                        <button className={styles.assignBtn} title="Assign Officer">👤</button>
                                        <button className={styles.viewBtn} title="View Photo/Details">📸</button>
                                        <button className={styles.resolveBtn} title="Mark Resolved">✅</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
