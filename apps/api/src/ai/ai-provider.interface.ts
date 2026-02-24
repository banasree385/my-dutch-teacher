export interface AIProviderInterface {
  chat(messages: { role: string; content: string }[]): Promise<string>;
}
