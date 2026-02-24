import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import {
  Flashcard,
  CreateFlashcardDto,
  UpdateFlashcardDto,
  ApiResponse,
  FlashcardCategory,
} from '@my-dutch-teacher/shared';

@Injectable()
export class FlashcardsService {
  private flashcards: Flashcard[] = [
    {
      id: uuidv4(),
      dutch: 'Hallo',
      english: 'Hello',
      example: 'Hallo, hoe gaat het?',
      category: 'greetings',
      difficulty: 'beginner',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      dutch: 'Goedemorgen',
      english: 'Good morning',
      example: 'Goedemorgen, lekker geslapen?',
      category: 'greetings',
      difficulty: 'beginner',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      dutch: 'Dank je wel',
      english: 'Thank you',
      example: 'Dank je wel voor je hulp!',
      category: 'phrases',
      difficulty: 'beginner',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      dutch: 'Alsjeblieft',
      english: 'Please / Here you go',
      example: 'Alsjeblieft, hier is je koffie.',
      category: 'phrases',
      difficulty: 'beginner',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      dutch: 'Rood',
      english: 'Red',
      example: 'De appel is rood.',
      category: 'colors',
      difficulty: 'beginner',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      dutch: 'Eten',
      english: 'To eat',
      example: 'Ik eet graag kaas.',
      category: 'verbs',
      difficulty: 'beginner',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      dutch: 'Fiets',
      english: 'Bicycle',
      example: 'Ik ga met de fiets naar werk.',
      category: 'travel',
      difficulty: 'beginner',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      dutch: 'Gezellig',
      english: 'Cozy / Fun / Nice atmosphere',
      example: 'Het was een gezellige avond.',
      category: 'adjectives',
      difficulty: 'intermediate',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  async findAll(options: {
    category?: FlashcardCategory;
    page: number;
    limit: number;
  }): Promise<ApiResponse<Flashcard[]>> {
    let filtered = [...this.flashcards];

    if (options.category) {
      filtered = filtered.filter((f) => f.category === options.category);
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / options.limit);
    const start = (options.page - 1) * options.limit;
    const data = filtered.slice(start, start + options.limit);

    return {
      success: true,
      data,
      meta: {
        page: options.page,
        limit: options.limit,
        total,
        totalPages,
      },
    };
  }

  async findOne(id: string): Promise<ApiResponse<Flashcard>> {
    const flashcard = this.flashcards.find((f) => f.id === id);

    if (!flashcard) {
      throw new NotFoundException(`Flashcard with id ${id} not found`);
    }

    return {
      success: true,
      data: flashcard,
    };
  }

  async create(dto: CreateFlashcardDto): Promise<ApiResponse<Flashcard>> {
    const flashcard: Flashcard = {
      id: uuidv4(),
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.flashcards.push(flashcard);

    return {
      success: true,
      data: flashcard,
    };
  }

  async update(id: string, dto: UpdateFlashcardDto): Promise<ApiResponse<Flashcard>> {
    const index = this.flashcards.findIndex((f) => f.id === id);

    if (index === -1) {
      throw new NotFoundException(`Flashcard with id ${id} not found`);
    }

    this.flashcards[index] = {
      ...this.flashcards[index],
      ...dto,
      updatedAt: new Date(),
    };

    return {
      success: true,
      data: this.flashcards[index],
    };
  }

  async remove(id: string): Promise<ApiResponse<void>> {
    const index = this.flashcards.findIndex((f) => f.id === id);

    if (index === -1) {
      throw new NotFoundException(`Flashcard with id ${id} not found`);
    }

    this.flashcards.splice(index, 1);

    return {
      success: true,
    };
  }

  async getRandomForQuiz(
    count: number,
    category?: FlashcardCategory,
  ): Promise<ApiResponse<Flashcard[]>> {
    let pool = [...this.flashcards];

    if (category) {
      pool = pool.filter((f) => f.category === category);
    }

    // Shuffle and pick random cards
    const shuffled = pool.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(count, shuffled.length));

    return {
      success: true,
      data: selected,
    };
  }
}
