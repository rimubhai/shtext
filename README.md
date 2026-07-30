# Sh...TEXT

Sh...TEXT is an open-source, temporary pastebin for sharing text, code snippets, and passwords securely. Notes self-destruct automatically when they reach their expiration time.

Built with Next.js 16, Tailwind CSS v4, Shadcn UI, AES-256-GCM encryption, and MongoDB.

---

## Features

- **AES-256-GCM Encryption**: Payloads are encrypted with AES-256-GCM (Galois/Counter Mode) using a random initialization vector (IV) and authentication tag (`authTag`).
- **Direct Server Queries**: Server components query MongoDB directly in memory, bypassing HTTP fetch loops to load snippets in ~10ms.
- **Scrypt Password Protection**: Optional password protection uses Node.js native `crypto.scrypt` with constant-time byte verification (`crypto.timingSafeEqual`).
- **Automatic TTL Deletion**: MongoDB TTL indexes handle automatic deletion of expired snippet documents.
- **Rate Limiting**: Sliding-window rate limiting powered by Upstash Redis prevents automated spam and brute-force attempts.
- **Responsive UI**: Built with Tailwind CSS v4 and Shadcn UI components.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Server Actions, React Server Components)
- **Database**: MongoDB with Mongoose ORM
- **Cryptography**: Node.js `crypto` (`aes-256-gcm` and `scrypt`)
- **Rate Limiting**: Upstash Redis (`@upstash/ratelimit`)
- **UI & Icons**: Tailwind CSS v4, Shadcn UI, Lucide Icons

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/rimu-7/shtext.git
cd text-share
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Environment Setup

Create a `.env` file in the root directory.

Generate a 32-byte (64 hex characters) encryption key in your terminal:

```bash
openssl rand -hex 32
```

Add your environment variables to `.env`:

```env
# Database Connection
MONGODB_URI="mongodb+srv://your_user:your_pass@cluster.mongodb.net/sh-text"

# Upstash Redis (For Rate Limiting)
UPSTASH_REDIS_REST_URL="https://your-db.upstash.io"
UPSTASH_REDIS_REST_TOKEN="your_upstash_token"

# AES-256-GCM Key (Must be 64 hex characters)
ENCRYPTION_KEY="your_64_character_hex_key_here"
```

### 4. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Security Details

- Data is encrypted with `AES-256-GCM` before it is saved to MongoDB. The database stores payloads in the format `iv:authTag:ciphertext`.
- Passwords are key-derived using Node's native `crypto.scrypt` and compared in constant time (`crypto.timingSafeEqual`) to mitigate timing attacks.
- Expiration is enforced by MongoDB's TTL index engine.
- Rate limiting uses Upstash Redis with a sliding window mechanism.

---

## API Endpoints

### 1. Create Snippet

`POST /api/snippet/create`

Request Body:
```json
{
  "text": "Secret content here...",
  "duration": "1h",          // Options: 15m, 30m, 1h, 2h, 6h, 12h, 24h, 7d, 15d, 30d
  "customSlug": "my-slug",    // Optional
  "password": "secret_pass"  // Optional
}
```

Response (200 OK):
```json
{
  "success": true,
  "slug": "my-slug"
}
```

### 2. Retrieve Snippet

`GET /api/snippet/[slug]`

Response (200 OK):
```json
{
  "success": true,
  "data": {
    "isProtected": false,
    "expireAt": "2026-07-30T18:00:00.000Z",
    "content": "Secret content here..."
  }
}
```

### 3. Verify & Decrypt Protected Snippet

`POST /api/snippet/verify`

Request Body:
```json
{
  "slug": "my-slug",
  "password": "secret_pass"
}
```

Response (200 OK):
```json
{
  "success": true,
  "content": "Secret content here..."
}
```

---

## Project Structure

```bash
├── app
│   ├── [slug]
│   │   ├── page.jsx
│   │   └── SnippetClient.jsx
│   ├── about
│   │   └── page.jsx
│   ├── api
│   │   └── snippet
│   │       ├── [slug]
│   │       │   └── route.js
│   │       ├── create
│   │       └── verify
│   ├── privacy-policy
│   │   └── page.jsx
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components
│   ├── ui
│   ├── brand.jsx
│   ├── container.jsx
│   ├── footer.jsx
│   ├── hero.jsx
│   ├── mode-toggle.jsx
│   ├── navbar.jsx
│   └── ratelimit-alert.jsx
└── utils
    ├── action.js
    ├── auth-hash.js
    ├── crypto.js
    ├── db.js
    ├── ratelimit.js
    ├── snippet-service.js
    └── Snippet.js
```

---

## License

This project is licensed under the [MIT License](LICENSE). Free for lifetime use, modification, self-hosting, and distribution for personal and commercial projects.
