export interface User {
    id: string;
    email: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface UserProgress {
    userId: string;
    flashcardId: string;
    correctCount: number;
    incorrectCount: number;
    lastReviewedAt: Date;
    nextReviewAt: Date;
    masteryLevel: MasteryLevel;
}
export type MasteryLevel = 'new' | 'learning' | 'reviewing' | 'mastered';
export interface CreateUserDto {
    email: string;
    name: string;
    password: string;
}
export interface LoginDto {
    email: string;
    password: string;
}
//# sourceMappingURL=user.d.ts.map