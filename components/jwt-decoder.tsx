"use client";

import { useState } from "react";
import { decodeJWT, formatDate, isExpired, type JWTDecoded } from "@/lib/jwt-decoder";
import { Button } from "@/components/ui/button";
import { IconCopy, IconCheck, IconTrash } from "@tabler/icons-react";

export function JWTDecoderApp() {
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState<JWTDecoded | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleDecode = () => {
    const result = decodeJWT(token);
    setDecoded(result);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleClear = () => {
    setToken("");
    setDecoded(null);
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-slate-900">
      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Input */}
        <div className="flex w-full flex-col border-r border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950 lg:w-1/2">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              JWT Token
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Paste your JWT token below to decode it
            </p>
          </div>

          <textarea
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
            className="mb-4 flex-1 resize-none rounded-lg border border-slate-300 bg-slate-50 p-4 font-mono text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:placeholder-slate-500"
          />

          <div className="flex gap-2">
            <Button
              onClick={handleDecode}
              disabled={!token.trim()}
              className="flex-1 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
            >
              Decode Token
            </Button>
            <Button
              onClick={handleClear}
              variant="outline"
              className="gap-2"
            >
              <IconTrash size={18} />
              Clear
            </Button>
          </div>
        </div>

        {/* Right Panel - Output */}
        <div className="hidden w-1/2 flex-col overflow-y-auto bg-slate-50 p-6 dark:bg-slate-900 lg:flex">
          {decoded ? (
            <>
              {decoded.error ? (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950">
                  <p className="font-semibold text-red-800 dark:text-red-200">
                    ✗ Error
                  </p>
                  <p className="mt-2 text-sm text-red-700 dark:text-red-300">
                    {decoded.error}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Status Badge */}
                  <div
                    className={`rounded-lg border p-4 ${
                      decoded.isValid
                        ? "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950"
                        : "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950"
                    }`}
                  >
                    <p
                      className={`font-semibold ${
                        decoded.isValid
                          ? "text-green-800 dark:text-green-200"
                          : "text-red-800 dark:text-red-200"
                      }`}
                    >
                      {decoded.isValid ? "✓ Valid JWT" : "✗ Invalid JWT"}
                    </p>
                  </div>

                  {/* Header Section */}
                  <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                    <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        Header
                      </h3>
                      <button
                        onClick={() =>
                          handleCopy(JSON.stringify(decoded.header, null, 2), "header")
                        }
                        className="rounded p-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Copy header"
                      >
                        {copied === "header" ? (
                          <IconCheck size={18} className="text-green-600" />
                        ) : (
                          <IconCopy size={18} className="text-slate-500" />
                        )}
                      </button>
                    </div>
                    <pre className="max-h-40 overflow-y-auto p-4 text-xs text-slate-700 dark:text-slate-300">
                      {JSON.stringify(decoded.header, null, 2)}
                    </pre>
                  </div>

                  {/* Payload Section */}
                  <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                    <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        Payload
                      </h3>
                      <button
                        onClick={() =>
                          handleCopy(JSON.stringify(decoded.payload, null, 2), "payload")
                        }
                        className="rounded p-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Copy payload"
                      >
                        {copied === "payload" ? (
                          <IconCheck size={18} className="text-green-600" />
                        ) : (
                          <IconCopy size={18} className="text-slate-500" />
                        )}
                      </button>
                    </div>
                    <pre className="max-h-64 overflow-y-auto p-4 text-xs text-slate-700 dark:text-slate-300">
                      {JSON.stringify(decoded.payload, null, 2)}
                    </pre>

                    {/* Payload Details */}
                    {Object.keys(decoded.payload).length > 0 && (
                      <div className="space-y-2 border-t border-slate-200 px-4 py-3 dark:border-slate-800">
                        {decoded.payload.exp && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-600 dark:text-slate-400">
                              Expires:
                            </span>
                            <span
                              className={`${
                                isExpired(decoded.payload.exp)
                                  ? "text-red-600 dark:text-red-400"
                                  : "text-green-600 dark:text-green-400"
                              }`}
                            >
                              {formatDate(decoded.payload.exp)}
                              {isExpired(decoded.payload.exp) && " (Expired)"}
                            </span>
                          </div>
                        )}
                        {decoded.payload.iat && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-600 dark:text-slate-400">
                              Issued At:
                            </span>
                            <span className="text-slate-700 dark:text-slate-300">
                              {formatDate(decoded.payload.iat)}
                            </span>
                          </div>
                        )}
                        {decoded.payload.sub && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-600 dark:text-slate-400">
                              Subject:
                            </span>
                            <span className="text-slate-700 dark:text-slate-300">
                              {decoded.payload.sub}
                            </span>
                          </div>
                        )}
                        {decoded.payload.iss && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-600 dark:text-slate-400">
                              Issuer:
                            </span>
                            <span className="text-slate-700 dark:text-slate-300">
                              {decoded.payload.iss}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Signature Section */}
                  <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                    <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        Signature
                      </h3>
                      <button
                        onClick={() => handleCopy(decoded.signature, "signature")}
                        className="rounded p-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Copy signature"
                      >
                        {copied === "signature" ? (
                          <IconCheck size={18} className="text-green-600" />
                        ) : (
                          <IconCopy size={18} className="text-slate-500" />
                        )}
                      </button>
                    </div>
                    <pre className="max-h-40 overflow-y-auto break-all p-4 text-xs text-slate-700 dark:text-slate-300">
                      {decoded.signature}
                    </pre>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                  <span className="text-2xl">🔐</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Paste a JWT token and click Decode to see the details
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile View - Stacked */}
      <div className="flex flex-col gap-4 p-4 lg:hidden">
        {decoded && (
          <>
            {decoded.error ? (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950">
                <p className="font-semibold text-red-800 dark:text-red-200">
                  ✗ Error
                </p>
                <p className="mt-2 text-sm text-red-700 dark:text-red-300">
                  {decoded.error}
                </p>
              </div>
            ) : (
              <>
                {/* Status Badge */}
                <div
                  className={`rounded-lg border p-4 ${
                    decoded.isValid
                      ? "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950"
                      : "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950"
                  }`}
                >
                  <p
                    className={`font-semibold ${
                      decoded.isValid
                        ? "text-green-800 dark:text-green-200"
                        : "text-red-800 dark:text-red-200"
                    }`}
                  >
                    {decoded.isValid ? "✓ Valid JWT" : "✗ Invalid JWT"}
                  </p>
                </div>

                {/* Header */}
                <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      Header
                    </h3>
                    <button
                      onClick={() =>
                        handleCopy(JSON.stringify(decoded.header, null, 2), "header")
                      }
                      className="rounded p-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {copied === "header" ? (
                        <IconCheck size={18} className="text-green-600" />
                      ) : (
                        <IconCopy size={18} className="text-slate-500" />
                      )}
                    </button>
                  </div>
                  <pre className="max-h-40 overflow-y-auto p-4 text-xs text-slate-700 dark:text-slate-300">
                    {JSON.stringify(decoded.header, null, 2)}
                  </pre>
                </div>

                {/* Payload */}
                <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      Payload
                    </h3>
                    <button
                      onClick={() =>
                        handleCopy(JSON.stringify(decoded.payload, null, 2), "payload")
                      }
                      className="rounded p-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {copied === "payload" ? (
                        <IconCheck size={18} className="text-green-600" />
                      ) : (
                        <IconCopy size={18} className="text-slate-500" />
                      )}
                    </button>
                  </div>
                  <pre className="max-h-64 overflow-y-auto p-4 text-xs text-slate-700 dark:text-slate-300">
                    {JSON.stringify(decoded.payload, null, 2)}
                  </pre>
                </div>

                {/* Signature */}
                <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      Signature
                    </h3>
                    <button
                      onClick={() => handleCopy(decoded.signature, "signature")}
                      className="rounded p-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {copied === "signature" ? (
                        <IconCheck size={18} className="text-green-600" />
                      ) : (
                        <IconCopy size={18} className="text-slate-500" />
                      )}
                    </button>
                  </div>
                  <pre className="max-h-40 overflow-y-auto break-all p-4 text-xs text-slate-700 dark:text-slate-300">
                    {decoded.signature}
                  </pre>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
