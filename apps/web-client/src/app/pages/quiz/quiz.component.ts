import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlashcardService } from '../../services/flashcard.service';
import { Flashcard } from '@my-dutch-teacher/shared';

interface QuizQuestion {
  flashcard: Flashcard;
  options: string[];
  selectedAnswer?: string;
  isCorrect?: boolean;
}

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <header class="page-header">
        <h1>Dutch Vocabulary Quiz</h1>
        <p>Test your knowledge! Select the correct English translation.</p>
      </header>
      
      @if (loading()) {
        <div class="loading">Loading quiz...</div>
      } @else if (!quizStarted()) {
        <div class="quiz-start card">
          <h2>Ready to test your Dutch?</h2>
          <p>You'll be given {{ questionCount }} random Dutch words to translate.</p>
          <button class="btn btn-primary" (click)="startQuiz()">Start Quiz</button>
        </div>
      } @else if (quizFinished()) {
        <div class="quiz-results card">
          <h2>Quiz Complete! 🎉</h2>
          <div class="score">
            <span class="score-number">{{ correctCount() }}</span>
            <span class="score-label">out of {{ questions().length }}</span>
          </div>
          <p class="score-message">{{ getScoreMessage() }}</p>
          
          <div class="results-breakdown">
            <h3>Results Breakdown:</h3>
            @for (q of questions(); track q.flashcard.id; let i = $index) {
              <div class="result-item" [class.correct]="q.isCorrect" [class.incorrect]="!q.isCorrect">
                <span class="result-icon">{{ q.isCorrect ? '✓' : '✗' }}</span>
                <span class="result-dutch">{{ q.flashcard.dutch }}</span>
                <span class="result-answer">
                  {{ q.flashcard.english }}
                  @if (!q.isCorrect) {
                    <span class="your-answer">(You: {{ q.selectedAnswer }})</span>
                  }
                </span>
              </div>
            }
          </div>
          
          <button class="btn btn-primary mt-3" (click)="restartQuiz()">Try Again</button>
        </div>
      } @else {
        <div class="quiz-progress">
          <span>Question {{ currentIndex() + 1 }} of {{ questions().length }}</span>
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="progressPercent()"></div>
          </div>
        </div>
        
        <div class="quiz-card card">
          <div class="question">
            <span class="question-label">What is the English translation of:</span>
            <span class="dutch-word">{{ currentQuestion()?.flashcard?.dutch }}</span>
          </div>
          
          <div class="options">
            @for (option of currentQuestion()?.options; track option) {
              <button 
                class="option-btn"
                [class.selected]="currentQuestion()?.selectedAnswer === option"
                [class.correct]="showResult() && option === currentQuestion()?.flashcard?.english"
                [class.incorrect]="showResult() && currentQuestion()?.selectedAnswer === option && !currentQuestion()?.isCorrect"
                [disabled]="showResult()"
                (click)="selectAnswer(option)"
              >
                {{ option }}
              </button>
            }
          </div>
          
          @if (showResult()) {
            <div class="feedback" [class.correct]="currentQuestion()?.isCorrect">
              @if (currentQuestion()?.isCorrect) {
                <span>✓ Correct! Goed gedaan!</span>
              } @else {
                <span>✗ Incorrect. The answer is: {{ currentQuestion()?.flashcard?.english }}</span>
              }
            </div>
            
            <button class="btn btn-primary mt-2" (click)="nextQuestion()">
              {{ isLastQuestion() ? 'See Results' : 'Next Question' }}
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .page-header {
      text-align: center;
      margin-bottom: 2rem;
      
      h1 { color: var(--secondary-color); margin-bottom: 0.5rem; }
      p { color: var(--text-secondary); }
    }
    
    .loading, .quiz-start {
      text-align: center;
      padding: 3rem;
    }
    
    .quiz-start {
      max-width: 500px;
      margin: 0 auto;
      
      h2 { margin-bottom: 1rem; color: var(--secondary-color); }
      p { margin-bottom: 2rem; color: var(--text-secondary); }
    }
    
    .quiz-progress {
      max-width: 600px;
      margin: 0 auto 2rem;
      text-align: center;
      
      span { color: var(--text-secondary); font-size: 0.9rem; }
    }
    
    .progress-bar {
      height: 8px;
      background: var(--border-color);
      border-radius: 4px;
      margin-top: 0.5rem;
      overflow: hidden;
    }
    
    .progress-fill {
      height: 100%;
      background: var(--primary-color);
      transition: width 0.3s ease;
    }
    
    .quiz-card {
      max-width: 600px;
      margin: 0 auto;
      text-align: center;
    }
    
    .question {
      margin-bottom: 2rem;
      
      .question-label {
        display: block;
        color: var(--text-secondary);
        margin-bottom: 0.5rem;
      }
      
      .dutch-word {
        display: block;
        font-size: 2.5rem;
        font-weight: 700;
        color: var(--secondary-color);
      }
    }
    
    .options {
      display: grid;
      gap: 1rem;
    }
    
    .option-btn {
      padding: 1rem;
      border: 2px solid var(--border-color);
      border-radius: 8px;
      background: white;
      font-size: 1.1rem;
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover:not(:disabled) {
        border-color: var(--primary-color);
        background: rgba(255, 107, 53, 0.05);
      }
      
      &.selected {
        border-color: var(--primary-color);
        background: rgba(255, 107, 53, 0.1);
      }
      
      &.correct {
        border-color: var(--success-color);
        background: rgba(0, 184, 148, 0.1);
      }
      
      &.incorrect {
        border-color: var(--error-color);
        background: rgba(214, 48, 49, 0.1);
      }
      
      &:disabled { cursor: default; }
    }
    
    .feedback {
      margin-top: 1.5rem;
      padding: 1rem;
      border-radius: 8px;
      font-weight: 500;
      
      &.correct {
        background: rgba(0, 184, 148, 0.1);
        color: var(--success-color);
      }
      
      &:not(.correct) {
        background: rgba(214, 48, 49, 0.1);
        color: var(--error-color);
      }
    }
    
    .quiz-results {
      max-width: 600px;
      margin: 0 auto;
      text-align: center;
      
      h2 { margin-bottom: 1rem; }
    }
    
    .score {
      margin: 1.5rem 0;
      
      .score-number {
        display: block;
        font-size: 4rem;
        font-weight: 700;
        color: var(--primary-color);
      }
      
      .score-label {
        color: var(--text-secondary);
      }
    }
    
    .score-message {
      font-size: 1.25rem;
      margin-bottom: 2rem;
    }
    
    .results-breakdown {
      text-align: left;
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid var(--border-color);
      
      h3 { margin-bottom: 1rem; }
    }
    
    .result-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem;
      border-radius: 8px;
      margin-bottom: 0.5rem;
      
      &.correct { background: rgba(0, 184, 148, 0.1); }
      &.incorrect { background: rgba(214, 48, 49, 0.1); }
      
      .result-icon { font-weight: bold; }
      .result-dutch { font-weight: 600; }
      .result-answer { color: var(--text-secondary); flex: 1; text-align: right; }
      .your-answer { font-size: 0.85rem; }
    }
  `]
})
export class QuizComponent implements OnInit {
  private readonly flashcardService = inject(FlashcardService);
  
  questions = signal<QuizQuestion[]>([]);
  currentIndex = signal(0);
  loading = signal(false);
  quizStarted = signal(false);
  showResult = signal(false);
  
  questionCount = 5;
  
  currentQuestion = computed(() => this.questions()[this.currentIndex()]);
  progressPercent = computed(() => ((this.currentIndex() + 1) / this.questions().length) * 100);
  quizFinished = computed(() => this.quizStarted() && this.currentIndex() >= this.questions().length);
  isLastQuestion = computed(() => this.currentIndex() === this.questions().length - 1);
  
  correctCount = computed(() => 
    this.questions().filter(q => q.isCorrect).length
  );

  ngOnInit(): void {}

  startQuiz(): void {
    this.loading.set(true);
    this.flashcardService.getRandomForQuiz(this.questionCount).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          const allFlashcards = response.data;
          const questions = allFlashcards.map(flashcard => ({
            flashcard,
            options: this.generateOptions(flashcard, allFlashcards),
          }));
          this.questions.set(questions);
          this.currentIndex.set(0);
          this.quizStarted.set(true);
          this.showResult.set(false);
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load quiz:', err);
        this.loading.set(false);
      }
    });
  }

  generateOptions(correct: Flashcard, allCards: Flashcard[]): string[] {
    const wrongOptions = allCards
      .filter(c => c.id !== correct.id)
      .map(c => c.english)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    
    const options = [correct.english, ...wrongOptions];
    return options.sort(() => Math.random() - 0.5);
  }

  selectAnswer(answer: string): void {
    const current = this.currentQuestion();
    if (!current || this.showResult()) return;
    
    const updatedQuestions = this.questions().map((q, i) => 
      i === this.currentIndex() 
        ? { ...q, selectedAnswer: answer, isCorrect: answer === q.flashcard.english }
        : q
    );
    this.questions.set(updatedQuestions);
    this.showResult.set(true);
  }

  nextQuestion(): void {
    this.showResult.set(false);
    this.currentIndex.update(i => i + 1);
  }

  restartQuiz(): void {
    this.quizStarted.set(false);
    this.questions.set([]);
    this.currentIndex.set(0);
    this.startQuiz();
  }

  getScoreMessage(): string {
    const percent = (this.correctCount() / this.questions().length) * 100;
    if (percent === 100) return 'Perfect! Je bent geweldig! 🌟';
    if (percent >= 80) return 'Great job! Heel goed! 👏';
    if (percent >= 60) return 'Good effort! Keep practicing! 💪';
    if (percent >= 40) return 'Not bad, but room for improvement! 📚';
    return 'Keep learning! Practice makes perfect! 🎯';
  }
}
