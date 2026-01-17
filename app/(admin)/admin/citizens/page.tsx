"use client";

import { useState } from "react";
import styles from "./page.module.css";

const citizens = [
    { aadhaar: "XXXX-XXXX-1234", name: "Rajesh Kumar", mobile: "98765-XXXXX", complaints: 2, services: 4 },
    { aadhaar: "XXXX-XXXX-5678", name: "Anita Devi", mobile: "99887-XXXXX", complaints: 1, services: 2 },
    { aadhaar: "XXXX-XXXX-9012", name: "Sunil Verma", mobile: "91234-XXXXX", complaints: 0, services: 8 },
];

export default function CitizenRecords() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Citizen Record Management</h1>
                    <p>Search and view citizen service history</p>
                </div>
                <div className={styles.searchBar}>
                    <input type="text" placeholder="Search by Aadhaar or Mobile..." />
                    <button>Search</button>
                </div>
            </header>

            <div className={styles.recordsTable}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Aadhaar</th>
                            <th>Full Name</th>
                            <th>Mobile Number</th>
                            <th>Total Complaints</th>
                            <th>Services Used</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {citizens.map((c, i) => (
                            <tr key={i}>
                                <td className={styles.aadhaar}>{c.aadhaar}</td>
                                <td className={styles.name}>{c.name}</td>
                                <td>{c.mobile}</td>
                                <td>{c.complaints}</td>
                                <td>{c.services}</td>
                                <td><button className={styles.viewLink}>View History</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
