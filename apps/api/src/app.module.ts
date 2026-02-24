import { Module } from '@nestjs/common';
import { FlashcardsModule } from './flashcards/flashcards.module';
import { ConversationModule } from './conversation/conversation.module';

@Module({
  imports: [FlashcardsModule, ConversationModule],
})
export class AppModule {}
