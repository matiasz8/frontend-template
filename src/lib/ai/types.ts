export interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AITextResponse {
  content: string;
  provider: string;
  model: string;
  warnings?: string[];
}

export interface AIProvider {
  name: string;
  generateText(messages: AIMessage[]): Promise<AITextResponse>;
}

export interface AIProviderStatus {
  selectedProvider: "mock" | "openai" | "anthropic";
  hasCredentials: boolean;
}
