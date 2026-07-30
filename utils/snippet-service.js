import connectDB from "@/utils/db";
import Snippet from "@/utils/Snippet";
import { decrypt } from "@/utils/crypto";

/**
 * Direct Database Fetcher for Snippets (Zero HTTP Roundtrip Overhead).
 * Used by Server Components & API routes directly.
 */
export async function getSnippetBySlug(slug) {
  if (!slug || typeof slug !== "string") {
    return { success: false, status: 400, message: "Invalid snippet slug." };
  }

  await connectDB();
  const snippet = await Snippet.findOne({ slug: slug.trim() }).lean();

  if (!snippet) {
    return { success: false, status: 404, message: "Snippet not found." };
  }

  // Expiry Check with background cleanup
  if (snippet.expireAt && new Date(snippet.expireAt) <= new Date()) {
    Snippet.deleteOne({ _id: snippet._id }).catch(() => {});
    return { success: false, status: 404, message: "Snippet expired." };
  }

  const isProtected = !!snippet.password;
  let content = null;

  if (!isProtected) {
    try {
      content = decrypt(snippet.content);
    } catch (e) {
      console.error("Decryption error:", e);
      return { success: false, status: 500, message: "Error decrypting content." };
    }
  }

  return {
    success: true,
    data: {
      isProtected,
      expireAt: snippet.expireAt ? new Date(snippet.expireAt).toISOString() : "Never",
      content,
    },
  };
}
