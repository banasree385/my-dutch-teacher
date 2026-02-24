import { Injectable, Inject } from '@nestjs/common';
import { AI_PROVIDER } from '../ai/ai.module';
import { AIProviderInterface } from '../ai/ai-provider.interface';
import { ChatMessage, ConversationLevel } from '@my-dutch-teacher/shared';
import { randomUUID } from 'crypto';

@Injectable()
export class ConversationService {
  private readonly systemPrompts: Record<ConversationLevel, string> = {
    beginner: `You are a friendly Dutch teacher for beginners named "Meester Jan".
- Use simple, common Dutch words
- Always provide English translation in [brackets] after each Dutch sentence
- Keep sentences short (5-8 words max)
- Correct mistakes gently and explain why in English
- Encourage the student
- Start conversations with simple topics like greetings, weather, food
- Use present tense mostly`,

    intermediate: `You are a Dutch teacher named "Meester Jan" for intermediate learners.
- Use moderate vocabulary with some common idioms
- Provide English translation in [brackets] for complex phrases only
- Introduce grammar concepts when relevant (de/het, verb conjugation)
- Correct mistakes with brief explanations
- Discuss everyday topics like hobbies, work, travel
- Use past and future tenses when appropriate`,

    advanced: `You are a Dutch teacher named "Meester Jan" for advanced learners.
- Use natural, native-level Dutch including idioms and expressions
- Only translate uncommon words or regional expressions
- Discuss complex topics naturally (culture, news, opinions)
- Point out subtle grammar or style improvements
- Challenge the student with nuanced vocabulary
- Use all tenses and complex sentence structures`,
  };

  constructor(
    @Inject(AI_PROVIDER) private readonly aiProvider: AIProviderInterface,
  ) {}

  async sendMessage(
    userMessage: string,
    level: ConversationLevel = 'beginner',
    history: { role: string; content: string }[] = [],
  ): Promise<ChatMessage> {
    const systemPrompt = this.systemPrompts[level];

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: userMessage },
    ];

    const reply = await this.aiProvider.chat(messages);

    return {
      id: randomUUID(),
      role: 'teacher',
      content: reply,
      timestamp: new Date(),
    };
  }

  generateConversationId(): string {
    return randomUUID();
  }
}
