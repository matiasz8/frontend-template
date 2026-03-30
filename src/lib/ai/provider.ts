import { serverEnv } from "@/lib/env";

import type { AIMessage, AIProvider, AITextResponse } from "./types";

class MockAIProvider implements AIProvider {
  name = "mock";

  async generateText(messages: AIMessage[]): Promise<AITextResponse> {
    const lastUserMessage = [...messages].reverse().find((message) => message.role === "user");

    return {
      content:
        lastUserMessage?.content ||
        "Mock provider active. Configure AI_PROVIDER and provider API keys to enable real model responses.",
      provider: this.name,
      model: "mock-v1",
      warnings: [
        "This is a deterministic mock response intended for local development.",
      ],
    };
  }
}

class PlaceholderRemoteProvider implements AIProvider {
  constructor(public name: string) {}

  async generateText(): Promise<AITextResponse> {
    throw new Error(
      `${this.name} provider was selected but the concrete provider client is not implemented yet.`,
    );
  }
}

export function getAIProvider(): AIProvider {
  switch (serverEnv.AI_PROVIDER) {
    case "openai":
      return new PlaceholderRemoteProvider("openai");
    case "anthropic":
      return new PlaceholderRemoteProvider("anthropic");
    default:
      return new MockAIProvider();
  }
}
