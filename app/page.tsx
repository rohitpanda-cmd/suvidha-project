"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push("/login?lang=en");
  }, [router]);

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f4f7fa',
      color: '#0D67CA',
      fontWeight: 'bold',
      fontSize: '1.2rem'
    }}>
      Loading SUVIDHA...
    </div>
  );
}
