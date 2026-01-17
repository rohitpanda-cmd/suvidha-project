"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import Link from "next/link";

export default function AdminLogin() {
    const router = useRouter();
    const [step, setStep] = useState(1); // 1: Login, 2: OTP
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        role: "Department Admin"
    });
    const [otp, setOtp] = useState(["", "", "", ""]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.username && formData.password) {
            setStep(2);
        }
    };

    const handleVerify = () => {
        if (otp.every(d => d !== "")) {
            router.push("/admin");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.loginCard}>
                <div className={styles.logoArea}>
                    <span style={{ fontSize: '4rem' }}>🏛️</span>
                    <h1>SUVIDHA Admin</h1>
                    <p className={styles.subtitle}>Administrative Portal for Citizen Services</p>
                </div>

                {step === 1 ? (
                    <form onSubmit={handleLogin}>
                        <div className={styles.formGroup}>
                            <label>Role</label>
                            <select
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            >
                                <option>Super Admin</option>
                                <option>Department Admin</option>
                                <option>Field Officer</option>
                            </select>
                        </div>
                        <div className={styles.formGroup}>
                            <label>Username</label>
                            <input
                                type="text"
                                placeholder="Enter admin ID"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                required
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                        <Link href="#" className={styles.forgotPass}>Forgot Password?</Link>
                        <button type="submit" className={styles.loginBtn}>Secure Login</button>

                        <div style={{ marginTop: '20px' }}>
                            <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>← Back to Kiosk</Link>
                        </div>
                    </form>
                ) : (
                    <div>
                        <h3>Two-Factor Authentication</h3>
                        <p className={styles.subtitle}>Enter the 4-digit code sent to your official mobile ending in •••• 5678</p>

                        <div className={styles.otpInputs}>
                            {otp.map((digit, i) => (
                                <input
                                    key={i}
                                    type="text"
                                    maxLength={1}
                                    className={styles.otpDigit}
                                    value={digit}
                                    onChange={(e) => {
                                        const newOtp = [...otp];
                                        newOtp[i] = e.target.value;
                                        setOtp(newOtp);
                                        if (e.target.value && e.target.nextSibling) {
                                            (e.target.nextSibling as HTMLInputElement).focus();
                                        }
                                    }}
                                />
                            ))}
                        </div>

                        <button onClick={handleVerify} className={styles.loginBtn}>Verify & Enter</button>

                        <p className={styles.resend}>
                            Didn&apos;t receive the code? <span>Resend OTP</span>
                        </p>
                        <button
                            onClick={() => setStep(1)}
                            style={{ background: 'none', border: 'none', color: 'var(--primary)', marginTop: '20px', cursor: 'pointer' }}
                        >
                            Change Credentials
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
