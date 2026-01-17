"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./layout.module.css";

const menuItems = [
    { name: "Dashboard", path: "/admin", icon: "📊" },
    { name: "Complaints", path: "/admin/complaints", icon: "📋" },
    { name: "New Connections", path: "/admin/connections", icon: "🔌" },
    { name: "Bill Management", path: "/admin/billing", icon: "💰" },
    { name: "Kiosk Status", path: "/admin/kiosks", icon: "📟" },
    { name: "Citizen Records", path: "/admin/citizens", icon: "👥" },
    { name: "Performance", path: "/admin/performance", icon: "📈" },
    { name: "Reports", path: "/admin/reports", icon: "📥" },
    { name: "Audit Logs", path: "/admin/logs", icon: "🛡️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isLoginPage = pathname === "/admin/login";

    if (isLoginPage) return <>{children}</>;

    return (
        <div className={styles.adminContainer}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.sidebarBrand}>
                    <span style={{ fontSize: '1.5rem' }}>🏛️</span>
                    <span>SUVIDHA Admin</span>
                </div>

                <nav className={styles.nav}>
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`${styles.navItem} ${pathname === item.path ? styles.active : ""}`}
                        >
                            <span className={styles.icon}>{item.icon}</span>
                            <span className={styles.name}>{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className={styles.sidebarFooter}>
                    <Link href="/admin/login" className={styles.logoutBtn}>
                        <span>🚪</span> Log Out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.mainContent}>
                <header className={styles.topHeader}>
                    <div className={styles.headerSearch}>
                        <input type="text" placeholder="Search complaints, Aadhaar, kiosks..." />
                    </div>
                    <div className={styles.adminInfo}>
                        <span className={styles.notifIcon}>🔔</span>
                        <div className={styles.divider}></div>
                        <div className={styles.profile}>
                            <span className={styles.avatar}>👤</span>
                            <div className={styles.profileText}>
                                <span className={styles.adminName}>Adani Admin</span>
                                <span className={styles.adminRole}>Super Admin</span>
                            </div>
                        </div>
                    </div>
                </header>
                <div className={styles.pageBody}>
                    {children}
                </div>
            </main>
        </div>
    );
}
