import { useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AIResponse {
  ok: boolean;
  message?: string;
  result?: {
    content: string;
    provider: string;
    model: string;
    warnings?: string[];
  };
}

export default function AIPage() {
  const [prompt, setPrompt] = useState(
    "Summarize this boilerplate in three concise bullet points.",
  );
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<AIResponse | null>(null);

  async function generate() {
    setIsLoading(true);
    setResponse(null);

    try {
      const apiResponse = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const json = (await apiResponse.json()) as AIResponse;
      setResponse(json);
    } catch (error) {
      setResponse({
        ok: false,
        message: error instanceof Error ? error.message : "Unknown error",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="container py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-slate-900">AI Playground</h1>
        <Link href="/boilerplate" className="text-sm text-blue-600 hover:text-blue-700">
          Back to boilerplate
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Input</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              rows={8}
              className="w-full rounded-md border border-slate-300 px-3 py-2"
            />
            <Button onClick={() => void generate()} disabled={isLoading || !prompt.trim()}>
              {isLoading ? "Generating..." : "Generate text"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Output</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {!response ? <p className="text-slate-600">No response yet.</p> : null}
            {response?.ok && response.result ? (
              <>
                <p>
                  Provider: <strong>{response.result.provider}</strong>
                </p>
                <p>
                  Model: <strong>{response.result.model}</strong>
                </p>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-slate-700">
                  {response.result.content}
                </div>
              </>
            ) : null}
            {response && !response.ok ? (
              <div className="rounded-md border border-rose-200 bg-rose-50 p-3 text-rose-700">
                {response.message ?? "Generation failed."}
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
