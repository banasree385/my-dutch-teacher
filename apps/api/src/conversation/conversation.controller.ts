import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { ConversationService } from './conversation.service';
import { SendMessageDto } from './dto/send-message.dto';
import { SendMessageResponse, ApiResponse } from '@my-dutch-teacher/shared';

@Controller('conversation')
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) {}

  @Post('message')
  async sendMessage(@Body() dto: SendMessageDto): Promise<ApiResponse<SendMessageResponse>> {
    try {
      if (!dto.message || dto.message.trim() === '') {
        throw new HttpException('Message cannot be empty', HttpStatus.BAD_REQUEST);
      }

      const conversationId = dto.conversationId || this.conversationService.generateConversationId();

      const reply = await this.conversationService.sendMessage(
        dto.message,
        dto.level || 'beginner',
        dto.history || [],
      );

      return {
        success: true,
        data: {
          conversationId,
          reply,
        },
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      throw new HttpException(
        {
          success: false,
          error: errorMessage,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
