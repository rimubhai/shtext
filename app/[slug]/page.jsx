import SnippetClient from "./SnippetClient";
import RateLimitAlert from "@/components/ratelimit-alert";
import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Container from "@/components/container";
import { getSnippetBySlug } from "@/utils/snippet-service";

export const dynamic = "force-dynamic";

export default async function ViewSnippet({ params }) {
  const { slug } = await params;

  // Direct Server Memory Query (Zero HTTP Roundtrip Overhead)
  const result = await getSnippetBySlug(slug);

  if (result?.rateLimited) {
    return (
      <Container className="py-12 sm:py-20">
        <div className="max-w-md mx-auto">
          <RateLimitAlert resetTime={result.reset} />
        </div>
      </Container>
    );
  }

  // 404 View
  if (!result?.success || !result?.data) {
    return (
      <Container className="py-16 sm:py-24">
        <Card className="max-w-md mx-auto text-center shadow-sm">
          <CardContent className="pt-8 pb-8 px-6 space-y-6">
            <div className="mx-auto w-14 h-14 rounded-full bg-muted flex items-center justify-center">
              <FileQuestion className="h-7 w-7 text-muted-foreground" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-foreground">Snippet not found</h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This link is invalid or the snippet has automatically expired and been deleted.
              </p>
            </div>

            <Link href="/" className="inline-block w-full">
              <Button variant="default" className="w-full gap-2 font-medium">
                <ArrowLeft className="h-4 w-4" />
                Create New Snippet
              </Button>
            </Link>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="py-8 sm:py-12">
      <SnippetClient initialData={result.data} slug={slug} />
    </Container>
  );
}
