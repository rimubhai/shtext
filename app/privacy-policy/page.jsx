import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Clock, KeyRound, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Sh...Text",
  description: "Minimal data retention, AES-256-GCM encryption, and automatic snippet deletion.",
};

export default function PrivacyPolicy() {
  const securityPractices = [
    {
      icon: ShieldCheck,
      title: "AES-256-GCM Encryption",
      description:
        "Snippet payloads are encrypted with AES-256-GCM (Galois/Counter Mode). Each record includes a random 96-bit IV and an authentication tag to prevent tampering.",
    },
    {
      icon: KeyRound,
      title: "Scrypt Password Hashing",
      description:
        "Passwords are hashed using Node's native scrypt key derivation. Verification uses constant-time byte comparison to prevent timing attacks.",
    },
    {
      icon: Clock,
      title: "Automatic TTL Deletion",
      description:
        "MongoDB automatically removes snippet documents when their expireAt timestamp is reached. Expired data is permanently deleted.",
    },
    {
      icon: Lock,
      title: "Zero Account Tracking",
      description:
        "No user registration, email requirements, or persistent user profiles are collected to use the service.",
    },
  ];

  return (
    <Container className="py-10 sm:py-16 space-y-12 sm:space-y-16">
      {/* Header */}
      <section className="space-y-3 border-b pb-8">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
          Sh...Text is designed around data minimization. We only store the encrypted payload and
          necessary metadata required to serve your snippet until it expires.
        </p>
      </section>

      {/* Database Schema Transparency */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
        <div className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight">Database Transparency</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Below is an exact example of how a snippet document is structured in our database.
            Encrypted payloads are formatted as{" "}
            <code className="text-xs bg-muted px-1.5 py-0.5 rounded">iv:authTag:ciphertext</code>.
          </p>
        </div>

        {/* Code Preview Card */}
        <div className="lg:col-span-2 rounded-xl border bg-muted/50 overflow-hidden shadow-xs">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-muted border-b text-xs font-mono text-muted-foreground">
            <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
            <span className="ml-2 font-mono">snippet_schema.json</span>
          </div>

          <pre className="p-4 sm:p-6 font-mono text-xs text-foreground overflow-x-auto leading-relaxed">
            {`{
  "_id": { "$oid": "66a8e12b..." },

  // 🔒 Encrypted Content (format: iv:authTag:ciphertext)
  "content": "3a7b9c12f4e5a6d7b8c9d0e1:f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3:f11b11586ce03a2...",

  // 🔗 Unique Link Slug
  "slug": "project-x",

  // 🔑 Scrypt Password Hash (null if public)
  "password": "scrypt:4a9c12f4e5a6d7b8:8b2e3f4a5b6c7d8e9...",

  // ⏳ Expiration Timestamp (MongoDB TTL Index)
  "expireAt": { "$date": "2026-07-30T18:00:00.000Z" },
  "createdAt": { "$date": "2026-07-30T17:45:00.000Z" }
}`}
          </pre>
        </div>
      </section>

      {/* Security Architecture */}
      <section className="space-y-6 pt-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Technical Practices</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {securityPractices.map((practice) => {
            const Icon = practice.icon;
            return (
              <Card key={practice.title} className="shadow-xs border">
                <CardHeader className="space-y-2 pb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-base font-semibold">{practice.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {practice.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Back Button */}
      <div className="pt-6 border-t flex justify-center">
        <Link href="/">
          <Button variant="default" size="lg" className="gap-2 font-medium">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
    </Container>
  );
}
