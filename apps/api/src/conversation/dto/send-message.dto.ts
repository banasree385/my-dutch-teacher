import { ConversationLevel } from '@my-dutch-teacher/shared';

export class SendMessageDto {
  conversationId?: string;
  message: string;
  level?: ConversationLevel;
  history?: { role: string; content: string }[];
}
