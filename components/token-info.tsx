"use client";

import { IconClock, IconFileText, IconAlertCircle } from "@tabler/icons-react";
import { formatDate, isExpired } from "@/lib/jwt-decoder";

interface TokenInfoProps {
  token: string;
  payload: Record<string, any>;
}

export function TokenInfo({ token, payload }: TokenInfoProps) {
  const parts = token.split(".");
  const tokenSize = token.length;
  const headerSize = parts[0]?.length || 0;
  const payloadSize = parts[1]?.length || 0;
  const signatureSize = parts[2]?.length || 0;

  const exp = payload.exp;
  const iat = payload.iat;

  let timeRemaining = "";
  let isTokenExpired = false;

  if (exp) {
    isTokenExpired = isExpired(exp);
    const now = Math.floor(Date.now() / 1000);
    const diff = exp - now;

    if (isTokenExpired) {
      const absDiff = Math.abs(diff);
      if (absDiff < 60) {
        timeRemaining = `Expired ${absDiff} seconds ago`;
      } else if (absDiff < 3600) {
        timeRemaining = `Expired ${Math.floor(absDiff / 60)} minutes ago`;
      } else if (absDiff < 86400) {
        timeRemaining = `Expired ${Math.floor(absDiff / 3600)} hours ago`;
      } else {
        timeRemaining = `Expired ${Math.floor(absDiff / 86400)} days ago`;
      }
    } else {
      if (diff < 60) {
        timeRemaining = `Expires in ${diff} seconds`;
      } else if (diff < 3600) {
        timeRemaining = `Expires in ${Math.floor(diff / 60)} minutes`;
      } else if (diff < 86400) {
        timeRemaining = `Expires in ${Math.floor(diff / 3600)} hours`;
      } else {
        timeRemaining = `Expires in ${Math.floor(diff / 86400)} days`;
      }
    }
  }

  const tokenAge = iat ? Math.floor((Date.now() / 1000 - iat) / 60) : null;

  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <h3 className="font-semibold text-slate-900 dark:text-white">Token Information</h3>

      {/* Token Size */}
      <div className="flex items-start gap-3 text-sm">
        <IconFileText size={18} className="mt-0.5 text-slate-500 dark:text-slate-400" />
        <div className="flex-1">
          <p className="font-medium text-slate-700 dark:text-slate-300">Token Size</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {tokenSize} bytes (Header: {headerSize}, Payload: {payloadSize}, Signature:{" "}
            {signatureSize})
          </p>
        </div>
      </div>

      {/* Expiration */}
      {exp && (
        <div className="flex items-start gap-3 text-sm">
          <IconClock
            size={18}
            className={`mt-0.5 ${
              isTokenExpired
                ? "text-red-500 dark:text-red-400"
                : "text-green-500 dark:text-green-400"
            }`}
          />
          <div className="flex-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              {isTokenExpired ? "Expired" : "Expiration"}
            </p>
            <p
              className={`text-xs ${
                isTokenExpired
                  ? "text-red-600 dark:text-red-400"
                  : "text-green-600 dark:text-green-400"
              }`}
            >
              {timeRemaining}
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {formatDate(exp)}
            </p>
          </div>
        </div>
      )}

      {/* Token Age */}
      {iat && (
        <div className="flex items-start gap-3 text-sm">
          <IconAlertCircle
            size={18}
            className="mt-0.5 text-slate-500 dark:text-slate-400"
          />
          <div className="flex-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">Token Age</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {tokenAge !== null ? `${tokenAge} minutes old` : "Unknown"}
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Issued: {formatDate(iat)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
