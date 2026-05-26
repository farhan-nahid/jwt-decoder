// Simple JWT generator for demo purposes
export function generateSampleJWT(): string {
  const header = {
    alg: "HS256",
    typ: "JWT",
  };

  const payload = {
    sub: "1234567890",
    name: "John Doe",
    email: "john@example.com",
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
    iss: "jwt-decoder-app",
    aud: "users",
  };

  // Note: This is a demo JWT. The signature is not cryptographically valid.
  // For real JWTs, you need a backend to sign them properly.
  const headerB64 = btoa(JSON.stringify(header));
  const payloadB64 = btoa(JSON.stringify(payload));
  const signature = "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

  return `${headerB64}.${payloadB64}.${signature}`;
}

export function generateCustomJWT(payload: Record<string, any>): string {
  const header = {
    alg: "HS256",
    typ: "JWT",
  };

  const finalPayload = {
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600,
    ...payload,
  };

  const headerB64 = btoa(JSON.stringify(header));
  const payloadB64 = btoa(JSON.stringify(finalPayload));
  const signature = "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

  return `${headerB64}.${payloadB64}.${signature}`;
}
