import { Module, DynamicModule } from '@nestjs/common';
import { AIProviderInterface } from './ai-provider.interface';
import { OllamaProvider, GroqProvider, AzureProvider } from './providers';

export const AI_PROVIDER = 'AI_PROVIDER';

@Module({})
export class AIModule {
  static register(): DynamicModule {
    const provider = process.env.AI_PROVIDER || 'ollama';

    const providerMap: Record<string, new () => AIProviderInterface> = {
      ollama: OllamaProvider,
      groq: GroqProvider,
      azure: AzureProvider,
    };

    const providerClass = providerMap[provider] || OllamaProvider;

    console.log(`🤖 Using AI provider: ${provider}`);

    return {
      module: AIModule,
      providers: [
        {
          provide: AI_PROVIDER,
          useClass: providerClass,
        },
      ],
      exports: [AI_PROVIDER],
    };
  }
}
