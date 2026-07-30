"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "next-toast";
import { Lock, Copy, Check, Clock, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { verifySnippetPassword } from "@/utils/action";
import RateLimitAlert from "@/components/ratelimit-alert";

export default function SnippetClient({ initialData, slug }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // State
  const [isLocked, setIsLocked] = useState(initialData.isProtected);
  const [content, setContent] = useState(initialData.content || "");
  const [passwordInput, setPasswordInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [resetTime, setResetTime] = useState(null);

  // Auto-copy link effect
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isNew = searchParams?.get("new") === "1";
    if (!isNew) return;

    const cleanUrl = `${window.location.origin}/${slug}`;
    let ignore = false;

    async function copyAndReplace() {
      try {
        await navigator.clipboard.writeText(cleanUrl);
        if (!ignore) toast.success("Link copied to clipboard");
      } catch {
        try {
          const textarea = document.createElement("textarea");
          textarea.value = cleanUrl;
          textarea.style.position = "fixed";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
          if (!ignore) toast.success("Link copied to clipboard");
        } catch {
          if (!ignore) toast.error("Failed to copy — press Ctrl+C to copy");
        }
      } finally {
        if (!ignore) {
          window.history.replaceState(null, "", "/" + slug);
        }
      }
    }

    copyAndReplace();

    return () => {
      ignore = true;
    };
  }, [searchParams, slug]);

  // Unlock Function
  const handleUnlock = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await verifySnippetPassword(slug, passwordInput.trim());

      if (!result.success) {
        if (result.reset) {
          setResetTime(result.reset);
        }
        toast.error(result.message || "Incorrect password.");
        setLoading(false);
        return;
      }

      setContent(result.content || "");
      setIsLocked(false);
      setPasswordInput("");
      toast.success("Snippet unlocked");
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Copy Utilities
  const copyLink = async () => {
    const cleanUrl = `${window.location.origin}/${slug}`;
    await navigator.clipboard.writeText(cleanUrl);
    toast.success("Link copied");
  };

  const copyText = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  };

  // LOCKED STATE UI
  if (isLocked) {
    return (
      <div className="w-full max-w-md mx-auto py-8">
        <Card className="shadow-sm text-center">
          <CardHeader className="pt-8 pb-4 space-y-3">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <Lock className="h-6 w-6" />
            </div>
            <CardTitle className="text-xl font-bold">Password Protected</CardTitle>
            <CardDescription className="text-sm">
              Enter the password to decrypt and view this snippet.
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-8 space-y-4">
            <form onSubmit={handleUnlock} className="space-y-4">
              <Input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password..."
                className="font-mono text-sm"
              />
              {resetTime > 0 && (
                <RateLimitAlert resetTime={resetTime} onExpire={() => setResetTime(null)} />
              )}
              {!resetTime && (
                <Button type="submit" disabled={loading} className="w-full font-medium">
                  {loading ? "Verifying..." : "Unlock Snippet"}
                </Button>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // UNLOCKED STATE UI
  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 animate-in fade-in duration-300">
      {/* Status & Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-card p-4 rounded-xl border shadow-sm">
        <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
          <Clock className="h-4 w-4 text-primary shrink-0" />
          <span>
            {initialData.expireAt === "Never"
              ? "Expires: Never"
              : `Expires: ${new Date(initialData.expireAt).toLocaleString()}`}
          </span>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            onClick={copyLink}
            variant="outline"
            size="sm"
            aria-label="Copy snippet link"
            className="flex-1 sm:flex-initial gap-1.5"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Copy Link</span>
          </Button>
          <Button
            onClick={copyText}
            variant="default"
            size="sm"
            aria-label="Copy snippet text content"
            className="flex-1 sm:flex-initial gap-1.5"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : "Copy Text"}</span>
          </Button>
        </div>
      </div>

      {/* Content Window */}
      <Card className="overflow-hidden shadow-sm p-0">
        <div className="bg-muted/50 border-b px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            <span>Decrypted Content</span>
          </div>
          <Badge variant="outline" className="font-mono text-[11px]">
            {content.length} chars
          </Badge>
        </div>
        <pre className="p-4 sm:p-6 font-mono text-sm sm:text-base text-foreground bg-background whitespace-pre-wrap overflow-auto max-h-[65vh] leading-relaxed">
          {content}
        </pre>
      </Card>

      {/* Back Link */}
      <div className="text-center pt-4">
        <Link
          href="/"
          aria-label="Create another snippet"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Create another snippet
        </Link>
      </div>
    </div>
  );
}
