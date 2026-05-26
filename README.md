# JWT Decoder

A modern, user-friendly JWT decoder web application built with Next.js and React. Decode and analyze JWT tokens to view their header, payload, signature, and other details.

## Features

- **JWT Decoding**: Paste any JWT token and instantly decode it
- **Header Display**: View the token's header information (algorithm, type, etc.)
- **Payload Display**: See all claims in the token's payload
- **Signature Display**: View the token's signature
- **Token Validation**: Check if the token format is valid
- **Expiration Check**: See if the token has expired (if it has an `exp` claim)
- **Standard Claims**: Display common JWT claims like:
  - `exp` (Expiration Time)
  - `iat` (Issued At)
  - `sub` (Subject)
  - `iss` (Issuer)
- **Copy to Clipboard**: Easily copy header, payload, or signature
- **Dark Mode**: Full dark mode support
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm or bun package manager

### Installation

```bash
# Install dependencies
npm install
# or
bun install
```

### Development

```bash
# Start the development server
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Usage

1. **Paste JWT Token**: Copy your JWT token and paste it into the left panel
2. **Click Decode**: Click the "Decode" button to parse the token
3. **View Details**: The right panel will display:
   - Validation status
   - Header information
   - Payload with all claims
   - Signature
   - Expiration status (if applicable)
4. **Copy Data**: Click the copy icon next to any section to copy it to your clipboard

## How JWT Decoding Works

A JWT consists of three parts separated by dots (`.`):

```
header.payload.signature
```

- **Header**: Contains metadata about the token (algorithm, type)
- **Payload**: Contains the claims (user data, permissions, etc.)
- **Signature**: Used to verify the token's authenticity

This app decodes the first two parts (which are Base64-encoded JSON) and displays them in a readable format. Note: The signature cannot be verified without the secret key.

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **Icons**: Tabler Icons
- **Theme**: next-themes (dark mode support)
- **Language**: TypeScript

## License

MIT
