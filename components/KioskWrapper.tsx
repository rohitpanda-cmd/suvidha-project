"use client";

import { useState, useEffect, Suspense } from "react";
import InactivityScanner from "@/components/InactivityScanner";

export default function KioskWrapper({ children }: { children: React.ReactNode }) {
    const [largeText, setLargeText] = useState(false);
    const [voiceActive, setVoiceActive] = useState(false);

    useEffect(() => {
        if (largeText) {
            document.body.classList.add("largeText");
        } else {
            document.body.classList.remove("largeText");
        }
    }, [largeText]);

    useEffect(() => {
        if (voiceActive) {
            alert("Voice Assistance Activated: Guidance is now playing through the kiosk speakers.");
            console.log("Kiosk Audio: 'Welcome to SUVIDHA. Please use the touch screen to select your language or service.'");
        }
    }, [voiceActive]);

    return (
        <div className="kiosk-wrapper">
            <Suspense fallback={null}>
                <InactivityScanner />
            </Suspense>

            {/* Accessibility Bar */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                background: '#333',
                color: 'white',
                padding: '10px 20px',
                display: 'flex',
                justifyContent: 'center',
                gap: '24px',
                zIndex: 9999,
                fontSize: '0.9rem'
            }}>
                <button
                    onClick={() => setLargeText(!largeText)}
                    style={{ background: 'none', border: '1px solid white', color: 'white', padding: '5px 15px', cursor: 'pointer', borderRadius: '4px' }}
                >
                    {largeText ? "Standard Text" : "Large Text (बड़े अक्षर)"}
                </button>
                <button
                    onClick={() => setVoiceActive(!voiceActive)}
                    style={{ background: 'none', border: '1px solid white', color: 'white', padding: '5px 15px', cursor: 'pointer', borderRadius: '4px' }}
                >
                    {voiceActive ? "Voice: ON (आवाज़ चालू)" : "Voice: OFF (आवाज़ बंद)"}
                </button>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    ♿ Accessibility Options
                </span>
            </div>

            <div style={{ paddingBottom: '60px' }}>
                {children}
            </div>
        </div>
    );
}
