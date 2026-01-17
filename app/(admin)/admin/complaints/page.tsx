"use client";

import { useState } from "react";
import styles from "./page.module.css";

const initialComplaints = [
    { id: "CMP-001", citizen: "Rajesh Kumar", type: "Electricity", status: "Pending", location: "Sector 14", date: "Jan 17, 2026" },
    { id: "CMP-002", citizen: "Anita Devi", type: "Water", status: "In Progress", location: "Vasant Kunj", date: "Jan 16, 2026" },
    { id: "CMP-003", citizen: "Sunil Verma", type: "Gas", status: "Resolved", location: "Dwarka", date: "Jan 15, 2026" },
    { id: "CMP-004", citizen: "Meera Singh", type: "Waste", status: "Pending", location: "Sector 22", date: "Jan 17, 2026" },
    { id: "CMP-005", citizen: "Amit Shah", type: "Electricity", status: "Resolved", location: "Rohini", date: "Jan 14, 2026" },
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
                            <th>Complaint ID</th>
                            <th>Citizen Name</th>
                            <th>Issue Type</th>
                            <th>Location</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((comp) => (
                            <tr key={comp.id}>
                                <td className={styles.idCell}>{comp.id}</td>
                                <td>{comp.citizen}</td>
                                <td>
                                    <span className={styles.typeTag}>{comp.type}</span>
                                </td>
                                <td>{comp.location}</td>
                                <td>{comp.date}</td>
                                <td>
                                    <span className={`${styles.statusBadge} ${styles[comp.status.replace(" ", "")]}`}>
                                        {comp.status}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.actionBtns}>
                                        <button className={styles.assignBtn} title="Assign Officer">👤</button>
                                        <button className={styles.resolveBtn} title="Mark Resolved">✅</button>
                                        <button className={styles.viewBtn} title="View Details">👁️</button>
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
