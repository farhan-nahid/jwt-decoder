"use client";

import { useState } from "react";
import { IconChevronDown, IconChevronUp, IconAlertCircle } from "@tabler/icons-react";
import { getClaimInfo } from "@/lib/jwt-claims";

interface ClaimsInfoProps {
  claims: Record<string, any>;
  isHeader?: boolean;
}

export function ClaimsInfo({ claims, isHeader = false }: ClaimsInfoProps) {
  const [expandedClaim, setExpandedClaim] = useState<string | null>(null);

  const standardClaims = Object.keys(claims).filter((key) => getClaimInfo(key, isHeader));
  const customClaims = Object.keys(claims).filter((key) => !getClaimInfo(key, isHeader));

  if (standardClaims.length === 0 && customClaims.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <h3 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
        <IconAlertCircle size={18} />
        Claims Reference
      </h3>

      {/* Standard Claims */}
      {standardClaims.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Standard Claims
          </p>
          {standardClaims.map((claim) => {
            const info = getClaimInfo(claim, isHeader);
            const isExpanded = expandedClaim === claim;

            return (
              <div
                key={claim}
                className="rounded border border-slate-200 dark:border-slate-700"
              >
                <button
                  onClick={() => setExpandedClaim(isExpanded ? null : claim)}
                  className="flex w-full items-center justify-between bg-slate-50 px-3 py-2 text-left hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800"
                >
                  <div className="flex-1">
                    <p className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {claim}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {info?.name}
                    </p>
                  </div>
                  {isExpanded ? (
                    <IconChevronUp size={16} className="text-slate-500" />
                  ) : (
                    <IconChevronDown size={16} className="text-slate-500" />
                  )}
                </button>
                {isExpanded && (
                  <div className="border-t border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      {info?.description}
                    </p>
                    <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                      Value: {JSON.stringify(claims[claim])}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Custom Claims */}
      {customClaims.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Custom Claims
          </p>
          {customClaims.map((claim) => {
            const isExpanded = expandedClaim === `custom-${claim}`;

            return (
              <div
                key={claim}
                className="rounded border border-slate-200 dark:border-slate-700"
              >
                <button
                  onClick={() => setExpandedClaim(isExpanded ? null : `custom-${claim}`)}
                  className="flex w-full items-center justify-between bg-slate-50 px-3 py-2 text-left hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800"
                >
                  <div className="flex-1">
                    <p className="font-mono text-xs font-semibold text-purple-600 dark:text-purple-400">
                      {claim}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Custom Claim
                    </p>
                  </div>
                  {isExpanded ? (
                    <IconChevronUp size={16} className="text-slate-500" />
                  ) : (
                    <IconChevronDown size={16} className="text-slate-500" />
                  )}
                </button>
                {isExpanded && (
                  <div className="border-t border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
                    <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
                      {JSON.stringify(claims[claim], null, 2)}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
