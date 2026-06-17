export const STANDARD_CLAIMS: Record<string, { name: string; description: string }> = {
  iss: {
    name: "Issuer",
    description: "The principal that issued the JWT",
  },
  sub: {
    name: "Subject",
    description: "The principal that is the subject of the JWT",
  },
  aud: {
    name: "Audience",
    description: "The recipients that the JWT is intended for",
  },
  exp: {
    name: "Expiration Time",
    description: "The time on or after which the JWT MUST NOT be accepted",
  },
  nbf: {
    name: "Not Before",
    description: "The time before which the JWT MUST NOT be accepted",
  },
  iat: {
    name: "Issued At",
    description: "The time at which the JWT was issued",
  },
  jti: {
    name: "JWT ID",
    description: "A unique identifier for the JWT",
  },
};

export const HEADER_CLAIMS: Record<string, { name: string; description: string }> = {
  alg: {
    name: "Algorithm",
    description: "The cryptographic algorithm used to sign the JWT",
  },
  typ: {
    name: "Type",
    description: "The type of the token (usually JWT)",
  },
  kid: {
    name: "Key ID",
    description: "The key ID used to sign the JWT",
  },
  cty: {
    name: "Content Type",
    description: "The content type of the JWT",
  },
};

export function getClaimInfo(
  claim: string,
  isHeader: boolean = false,
): { name: string; description: string } | null {
  const claims = isHeader ? HEADER_CLAIMS : STANDARD_CLAIMS;
  return claims[claim] || null;
}
