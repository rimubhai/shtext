import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Lock,
  Code2,
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About | Sh...Text",
  description: "Secure, simple, and self-destructing text sharing.",
};

export default function AboutPage() {
  const features = [
    {
      icon: Lock,
      title: "AES-256-GCM Encryption",
      description:
        "Every snippet is encrypted before being stored using AES-256-GCM with a unique initialization vector and authentication tag.",
    },
    {
      icon: Zap,
      title: "Automatic Expiration",
      description:
        "Snippets expire automatically based on your chosen timeframe (15 minutes to 30 days). Expired records are deleted directly by MongoDB.",
    },
    {
      icon: ShieldCheck,
      title: "Fast Scrypt Password Protection",
      description:
        "Protected snippets use Node's native scrypt key derivation for password hashing and constant-time verification to prevent brute-force attacks.",
    },
    {
      icon: Code2,
      title: "100% Open Source",
      description:
        "No hidden telemetry or proprietary magic. You can review the entire codebase, encryption logic, and server actions directly on GitHub.",
    },
  ];

  return (
    <Container className="py-10 sm:py-16 space-y-12 sm:space-y-16">
      {/* Header */}
      <section className="space-y-4 max-w-3xl">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
          About Sh...Text
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Sharing temporary code snippets, API keys, or private notes shouldn&apos;t require creating accounts or leaving permanent trails. Sh...Text provides a clean, minimal interface for sharing encrypted notes that self-destruct when they expire.
        </p>
      </section>

      {/* Feature Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title} className="shadow-xs border">
              <CardHeader className="space-y-2 pb-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg font-semibold tracking-tight">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Contact & Source */}
      <section className="pt-6 border-t space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Open Source & Support
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl">
            Have questions or suggestions? You can inspect the source code or reach out via email.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="mailto:rimu_mutasim@yahoo.com">
            <Button size="lg" className="w-full sm:w-auto gap-2 font-medium">
              Contact Developer <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <Link
            href="https://github.com/rimu-7/shtext"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto gap-2 font-medium"
            >
              <CheckCircle2 className="h-4 w-4" />
              View Source on GitHub
            </Button>
          </Link>
        </div>
      </section>
    </Container>
  );
}
