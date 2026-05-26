export interface JWTDecoded {
  header: Record<string, any>;
  payload: Record<string, any>;
  signature: string;
  isValid: boolean;
  error?: string;
}

export function decodeJWT(token: string): JWTDecoded {
  try {
    const parts = token.trim().split(".");

    if (parts.length !== 3) {
      return {
        header: {},
        payload: {},
        signature: "",
        isValid: false,
        error: "Invalid JWT format. Expected 3 parts separated by dots.",
      };
    }

    const [headerB64, payloadB64, signatureB64] = parts;

    // Decode header
    let header: Record<string, any> = {};
    try {
      const headerJson = atob(headerB64);
      header = JSON.parse(headerJson);
    } catch {
      return {
        header: {},
        payload: {},
        signature: signatureB64,
        isValid: false,
        error: "Failed to decode header. Invalid base64 or JSON.",
      };
    }

    // Decode payload
    let payload: Record<string, any> = {};
    try {
      const payloadJson = atob(payloadB64);
      payload = JSON.parse(payloadJson);
    } catch {
      return {
        header,
        payload: {},
        signature: signatureB64,
        isValid: false,
        error: "Failed to decode payload. Invalid base64 or JSON.",
      };
    }

    return {
      header,
      payload,
      signature: signatureB64,
      isValid: true,
    };
  } catch (error) {
    return {
      header: {},
      payload: {},
      signature: "",
      isValid: false,
      error: `Error decoding JWT: ${error instanceof Error ? error.message : "Unknown error"}`,
    };
  }
}

export function formatDate(timestamp: number): string {
  try {
    return new Date(timestamp * 1000).toLocaleString();
  } catch {
    return "Invalid date";
  }
}

export function isExpired(exp: number): boolean {
  return exp < Math.floor(Date.now() / 1000);
}
