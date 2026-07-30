import { NextResponse } from 'next/server';

export async function GET() {
  const content = `# Sh...Text

> Sh...Text is a minimal, secure, open-source, and transient pastebin application for sharing secret notes, credentials, and code snippets with zero-knowledge AES-256-GCM encryption and automatic expiration.

## Core Pages

- [Home / Create Snippet](https://sh.rimubhai.com/): Create encrypted self-destructing text snippets with customizable expiration durations, password protection, and custom slug URLs.
- [About Sh...Text](https://sh.rimubhai.com/about): Technical background on our AES-256-GCM encryption, MongoDB automatic TTL deletion, scrypt password hashing, and zero-knowledge principles.
- [Privacy Policy](https://sh.rimubhai.com/privacy-policy): Transparent data minimization policies, database schema structure (\`iv:authTag:ciphertext\`), and zero account tracking guarantees.

## Resources & Documentation

- [GitHub Repository](https://github.com/rimu-7/shtext): Open-source codebase, security implementations, server actions, and issue tracker.
- [XML Sitemap](https://sh.rimubhai.com/sitemap.xml): Index of public pages available on Sh...Text.
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
