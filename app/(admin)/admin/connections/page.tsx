"use client";

import { useState } from "react";
import styles from "./page.module.css";

const initialConnections = [
    { id: "REQ-4401", name: "Suresh P.", mobile: "98123XXXXX", type: "Residential", documents: "Verified", status: "Under Review", date: "Jan 17, 2026" },
    { id: "REQ-4402", name: "Modern Bakery", mobile: "99221XXXXX", type: "Commercial", documents: "Pending", status: "Document Verification", date: "Jan 16, 2026" },
    { id: "REQ-4403", name: "Rina Shah", mobile: "91234XXXXX", type: "Residential", documents: "Verified", status: "Approved", consumerId: "1002934", date: "Jan 15, 2026" },
    { id: "REQ-4404", name: "Rahul J.", mobile: "88221XXXXX", type: "Industrial", documents: "Rejected", status: "Rejected", remarks: "Mismatched Aadhaar", date: "Jan 14, 2026" },
];

export default function ConnectionManagement() {
    const [filter, setFilter] = useState("All");
    const [selectedReq, setSelectedReq] = useState<any>(null);

    const filtered = filter === "All" ? initialConnections : initialConnections.filter(c => c.status === filter);

    const handleViewDocs = (req: any) => {
        setSelectedReq(req);
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>New Connection Requests</h1>
                    <p>Manage and approve electricity connection applications</p>
                </div>
                <div className={styles.filters}>
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className={styles.filterSelect}>
                        <option value="All">All Requests</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
            </header>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Request ID</th>
                            <th>Applicant Name</th>
                            <th>Type</th>
                            <th>Documents</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((req) => (
                            <tr key={req.id}>
                                <td className={styles.idCell}>{req.id}</td>
                                <td>
                                    <div className={styles.applicantInfo}>
                                        <span className={styles.name}>{req.name}</span>
                                        <span className={styles.mobile}>{req.mobile}</span>
                                    </div>
                                </td>
                                <td>{req.type}</td>
                                <td>
                                    <span className={`${styles.docBadge} ${styles[req.documents.toLowerCase()]}`}>
                                        {req.documents}
                                    </span>
                                </td>
                                <td>{req.date}</td>
                                <td>
                                    <span className={`${styles.statusBadge} ${styles[req.status.replace(" ", "")]}`}>
                                        {req.status}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.actionBtns}>
                                        <button className={styles.viewDocs} title="View Uploaded Documents" onClick={() => handleViewDocs(req)}>📄</button>
                                        <button className={styles.approveBtn} title="Approve & Generate ID">✅</button>
                                        <button className={styles.rejectBtn} title="Reject with Reason">❌</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedReq && (
                <div className={styles.modalOverlay} onClick={() => setSelectedReq(null)}>
                    <div className={styles.modal} onClick={e => e.stopPropagation()}>
                        <h2>Application Documents: {selectedReq.id}</h2>
                        <div className={styles.docGrid}>
                            <div className={styles.docItem}>
                                <span>📇 Aadhaar Card</span>
                                <div className={styles.docPlaceholder}>Aadhaar Number: XXXX XXXX 1234</div>
                            </div>
                            <div className={styles.docItem}>
                                <span>🏠 Address Proof</span>
                                <div className={styles.docPlaceholder}>Property Tax Receipt #88219</div>
                            </div>
                            <div className={styles.docItem}>
                                <span>📜 Ownership Deed</span>
                                <div className={styles.docPlaceholder}>SaleDeed_Final_Copy.pdf</div>
                            </div>
                        </div>
                        <div className={styles.modalActions}>
                            <button className={styles.closeBtn} onClick={() => setSelectedReq(null)}>Close</button>
                            <button className={styles.approveBtn}>Approve Documents</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
