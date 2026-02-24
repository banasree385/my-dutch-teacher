import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { FlashcardsService } from './flashcards.service';
import { 
  Flashcard, 
  CreateFlashcardDto, 
  UpdateFlashcardDto,
  ApiResponse,
  FlashcardCategory 
} from '@my-dutch-teacher/shared';

@Controller('flashcards')
export class FlashcardsController {
  constructor(private readonly flashcardsService: FlashcardsService) {}

  @Get()
  async findAll(
    @Query('category') category?: FlashcardCategory,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ): Promise<ApiResponse<Flashcard[]>> {
    return this.flashcardsService.findAll({
      category,
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 10,
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<ApiResponse<Flashcard>> {
    return this.flashcardsService.findOne(id);
  }

  @Post()
  async create(@Body() createDto: CreateFlashcardDto): Promise<ApiResponse<Flashcard>> {
    return this.flashcardsService.create(createDto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateFlashcardDto,
  ): Promise<ApiResponse<Flashcard>> {
    return this.flashcardsService.update(id, updateDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<ApiResponse<void>> {
    return this.flashcardsService.remove(id);
  }

  @Get('random/quiz')
  async getRandomForQuiz(
    @Query('count') count?: string,
    @Query('category') category?: FlashcardCategory,
  ): Promise<ApiResponse<Flashcard[]>> {
    return this.flashcardsService.getRandomForQuiz(
      count ? parseInt(count, 10) : 5,
      category,
    );
  }
}
