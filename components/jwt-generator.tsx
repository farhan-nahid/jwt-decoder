"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { IconSparkles, IconX } from "@tabler/icons-react";
import { generateSampleJWT } from "@/lib/jwt-generator";

interface JWTGeneratorProps {
  onGenerate: (token: string) => void;
}

export function JWTGenerator({ onGenerate }: JWTGeneratorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customPayload, setCustomPayload] = useState("");

  const handleGenerateSample = () => {
    const token = generateSampleJWT();
    onGenerate(token);
    setIsOpen(false);
  };

  const handleGenerateCustom = () => {
    try {
      const payload = JSON.parse(customPayload);
      const headerB64 = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
      const payloadB64 = btoa(
        JSON.stringify({
          iat: Math.floor(Date.now() / 1000),
          exp: Math.floor(Date.now() / 1000) + 3600,
          ...payload,
        })
      );
      const signature = "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
      const token = `${headerB64}.${payloadB64}.${signature}`;
      onGenerate(token);
      setCustomPayload("");
      setIsOpen(false);
    } catch (error) {
      alert("Invalid JSON payload");
    }
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        className="gap-2"
      >
        <IconSparkles size={18} />
        Generate JWT
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Generate JWT
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <IconX size={20} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Sample JWT */}
              <div>
                <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Sample JWT
                </p>
                <Button
                  onClick={handleGenerateSample}
                  className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  Generate Sample
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-300 dark:border-slate-700" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-2 text-sm text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                    Or
                  </span>
                </div>
              </div>

              {/* Custom JWT */}
              <div>
                <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Custom Payload (JSON)
                </p>
                <textarea
                  value={customPayload}
                  onChange={(e) => setCustomPayload(e.target.value)}
                  placeholder='{"sub": "user123", "role": "admin"}'
                  className="mb-2 h-24 w-full resize-none rounded border border-slate-300 bg-slate-50 p-2 font-mono text-xs text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:placeholder-slate-500"
                />
                <Button
                  onClick={handleGenerateCustom}
                  disabled={!customPayload.trim()}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 dark:bg-purple-700 dark:hover:bg-purple-600"
                >
                  Generate Custom
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
