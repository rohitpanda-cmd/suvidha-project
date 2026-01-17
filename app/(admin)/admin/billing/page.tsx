"use client";

import { useState } from "react";
import styles from "./page.module.css";

const initialBilling = [
    { id: "1002934", citizen: "Rina Shah", month: "December 2025", amount: "₹1,420", status: "Paid", dueDate: "Jan 10, 2026" },
    { id: "1002935", citizen: "John Doe", month: "December 2025", amount: "₹850", status: "Overdue", dueDate: "Jan 05, 2026" },
    { id: "1002936", citizen: "Sarah Khan", month: "December 2025", amount: "₹2,100", status: "Pending", dueDate: "Jan 25, 2026" },
];

export default function BillManagement() {
    const [search, setSearch] = useState("");
    const [auditLog, setAuditLog] = useState<{ date: string, action: string }[]>([]);

    const handleCorrection = (id: string) => {
        const reason = prompt("Enter reason for bill correction:");
        if (reason) {
            setAuditLog([...auditLog, { date: new Date().toLocaleString(), action: `Corrected bill for Consumer ID ${id}. Reason: ${reason}` }]);
            alert("Bill correction logged and submitted for approval.");
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Electricity Bill Management</h1>
                    <p>Search, review, and correct consumer billing data</p>
                </div>
                <div className={styles.searchBar}>
                    <input
                        type="text"
                        placeholder="Consumer ID, Aadhaar, or Mobile..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button>Search</button>
                </div>
            </header>

            <div className={styles.grid}>
                <div className={styles.tableCard}>
                    <h3>Recent Billing History</h3>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Consumer ID</th>
                                <th>Citizen</th>
                                <th>Billing Period</th>
                                <th>Amount</th>
                                <th>Dues</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {initialBilling.map((bill) => (
                                <tr key={bill.id}>
                                    <td className={styles.idCell}>{bill.id}</td>
                                    <td>{bill.citizen}</td>
                                    <td>{bill.month}</td>
                                    <td className={styles.amount}>{bill.amount}</td>
                                    <td>{bill.status === 'Overdue' ? '₹75 (Fine)' : '-'}</td>
                                    <td>
                                        <span className={`${styles.statusBadge} ${styles[bill.status]}`}>
                                            {bill.status}
                                        </span>
                                    </td>
                                    <td className={styles.actions}>
                                        <button className={styles.editBtn} onClick={() => handleCorrection(bill.id)}>✏️ Correct</button>
                                        <button className={styles.viewBtn}>👁️ View History</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className={styles.auditCard}>
                    <h3>Recent Audit Trail (Local Session)</h3>
                    <div className={styles.auditList}>
                        {auditLog.length === 0 ? (
                            <p className={styles.emptyMsg}>No actions taken in this session.</p>
                        ) : (
                            auditLog.map((log, i) => (
                                <div key={i} className={styles.auditItem}>
                                    <span className={styles.auditDate}>{log.date}</span>
                                    <span className={styles.auditAction}>{log.action}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
