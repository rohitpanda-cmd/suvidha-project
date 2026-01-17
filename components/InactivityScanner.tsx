"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function InactivityScanner() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const resetTimer = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        // Auto-logout after 2 minutes (120,000 ms)
        timeoutRef.current = setTimeout(() => {
            const lang = searchParams.get("lang") || "en";
            // Clear sensitive data simulation (just redirecting to login)
            router.push(`/login?lang=${lang}&timeout=true`);
        }, 120000);
    };

    useEffect(() => {
        const events = ["mousedown", "mousemove", "keypress", "scroll", "touchstart"];

        const handleEvent = () => resetTimer();

        events.forEach((event) => {
            window.addEventListener(event, handleEvent);
        });

        resetTimer();

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            events.forEach((event) => {
                window.removeEventListener(event, handleEvent);
            });
        };
    }, []);

    return null;
}
