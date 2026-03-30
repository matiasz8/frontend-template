import { serverEnv } from "@/lib/env";

import type {
  AIMessage,
  AIProvider,
  AIProviderStatus,
  AITextResponse,
} from "./types";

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

class OpenAIProvider implements AIProvider {
  name = "openai";

  async generateText(messages: AIMessage[]): Promise<AITextResponse> {
    if (!serverEnv.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY is not configured.");
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${serverEnv.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`OpenAI request failed: ${response.status} ${body}`);
    }

    const json = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      model?: string;
    };

    return {
      content: json.choices?.[0]?.message?.content ?? "",
      provider: this.name,
      model: json.model ?? "gpt-4o-mini",
    };
  }
}

class AnthropicProvider implements AIProvider {
  name = "anthropic";

  async generateText(messages: AIMessage[]): Promise<AITextResponse> {
    if (!serverEnv.ANTHROPIC_API_KEY) {
      throw new Error("ANTHROPIC_API_KEY is not configured.");
    }

    const userMessages = messages
      .filter((message) => message.role !== "system")
      .map((message) => ({
        role: message.role === "assistant" ? "assistant" : "user",
        content: message.content,
      }));

    const systemPrompt = messages
      .filter((message) => message.role === "system")
      .map((message) => message.content)
      .join("\n\n");

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": serverEnv.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-5-haiku-latest",
        max_tokens: 1024,
        system: systemPrompt || undefined,
        messages: userMessages,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Anthropic request failed: ${response.status} ${body}`);
    }

    const json = (await response.json()) as {
      content?: Array<{ type: string; text?: string }>;
      model?: string;
    };

    const firstTextBlock = json.content?.find((block) => block.type === "text");

    return {
      content: firstTextBlock?.text ?? "",
      provider: this.name,
      model: json.model ?? "claude-3-5-haiku-latest",
    };
  }
}

export function getAIProvider(): AIProvider {
  switch (serverEnv.AI_PROVIDER) {
    case "openai":
      return new OpenAIProvider();
    case "anthropic":
      return new AnthropicProvider();
    default:
      return new MockAIProvider();
  }
}

export function getAIProviderStatus(): AIProviderStatus {
  if (serverEnv.AI_PROVIDER === "openai") {
    return {
      selectedProvider: "openai",
      hasCredentials: Boolean(serverEnv.OPENAI_API_KEY),
    };
  }

  if (serverEnv.AI_PROVIDER === "anthropic") {
    return {
      selectedProvider: "anthropic",
      hasCredentials: Boolean(serverEnv.ANTHROPIC_API_KEY),
    };
  }

  return {
    selectedProvider: "mock",
    hasCredentials: true,
  };
}
