export interface Flashcard {
    id: string;
    dutch: string;
    english: string;
    example?: string;
    category: FlashcardCategory;
    difficulty: Difficulty;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateFlashcardDto {
    dutch: string;
    english: string;
    example?: string;
    category: FlashcardCategory;
    difficulty: Difficulty;
}
export interface UpdateFlashcardDto {
    dutch?: string;
    english?: string;
    example?: string;
    category?: FlashcardCategory;
    difficulty?: Difficulty;
}
export type FlashcardCategory = 'greetings' | 'numbers' | 'colors' | 'food' | 'animals' | 'travel' | 'household' | 'verbs' | 'adjectives' | 'phrases';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
//# sourceMappingURL=flashcard.d.ts.map