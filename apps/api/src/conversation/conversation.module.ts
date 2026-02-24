import { Module } from '@nestjs/common';
import { ConversationController } from './conversation.controller';
import { ConversationService } from './conversation.service';
import { AIModule } from '../ai/ai.module';

@Module({
  imports: [AIModule.register()],
  controllers: [ConversationController],
  providers: [ConversationService],
})
export class ConversationModule {}
