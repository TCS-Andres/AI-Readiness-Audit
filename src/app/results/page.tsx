"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loadResultSession } from "@/lib/session";
import { isValidAnswerSet } from "@/lib/scoring";
import type { SubmitPayload } from "@/lib/types";
import { ResultsView } from "@/components/results-view";

/**
 * Results are only reachable right after a submission in the normal flow.
 * A cold visit (no session payload) redirects back to the welcome screen.
 */
export default function ResultsPage() {
  const router = useRouter();
  const [payload, setPayload] = useState<SubmitPayload | null>(null);

  useEffect(() => {
    const stored = loadResultSession();
    if (!stored || !isValidAnswerSet(stored.answers)) {
      router.replace("/");
      return;
    }
    setPayload(stored);
  }, [router]);

  if (!payload) return null;

  return <ResultsView payload={payload} />;
}
