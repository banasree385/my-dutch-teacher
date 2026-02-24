import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlashcardService } from '../../services/flashcard.service';
import { Flashcard, FlashcardCategory } from '@my-dutch-teacher/shared';

@Component({
  selector: 'app-flashcards',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <header class="page-header">
        <h1>Flashcards</h1>
        <p>Click on a card to reveal the translation!</p>
      </header>
      
      <div class="filters">
        <label for="category">Filter by category:</label>
        <select id="category" (change)="onCategoryChange($event)">
          <option value="">All Categories</option>
          @for (category of categories; track category) {
            <option [value]="category">{{ category | titlecase }}</option>
          }
        </select>
      </div>
      
      @if (loading()) {
        <div class="loading">Loading flashcards...</div>
      } @else if (flashcards().length === 0) {
        <div class="empty-state card">
          <p>No flashcards found. Try a different category!</p>
        </div>
      } @else {
        <div class="flashcard-grid">
          @for (card of flashcards(); track card.id) {
            <div 
              class="flashcard card" 
              [class.flipped]="flippedCards().has(card.id)"
              (click)="toggleCard(card.id)"
            >
              <div class="flashcard-inner">
                <div class="flashcard-front">
                  <span class="category-badge">{{ card.category }}</span>
                  <span class="dutch-word">{{ card.dutch }}</span>
                  <span class="hint">Click to flip</span>
                </div>
                <div class="flashcard-back">
                  <span class="english-word">{{ card.english }}</span>
                  @if (card.example) {
                    <p class="example">
                      <em>"{{ card.example }}"</em>
                    </p>
                  }
                  <span class="difficulty" [class]="card.difficulty">
                    {{ card.difficulty }}
                  </span>
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .page-header {
      text-align: center;
      margin-bottom: 2rem;
      
      h1 {
        color: var(--secondary-color);
        margin-bottom: 0.5rem;
      }
      
      p {
        color: var(--text-secondary);
      }
    }
    
    .filters {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;
      
      label {
        font-weight: 500;
      }
      
      select {
        min-width: 200px;
      }
    }
    
    .loading, .empty-state {
      text-align: center;
      padding: 3rem;
      color: var(--text-secondary);
    }
    
    .flashcard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    
    .flashcard {
      height: 250px;
      perspective: 1000px;
      cursor: pointer;
      padding: 0;
      
      &:hover {
        transform: scale(1.02);
      }
    }
    
    .flashcard-inner {
      position: relative;
      width: 100%;
      height: 100%;
      transition: transform 0.6s;
      transform-style: preserve-3d;
    }
    
    .flashcard.flipped .flashcard-inner {
      transform: rotateY(180deg);
    }
    
    .flashcard-front, .flashcard-back {
      position: absolute;
      width: 100%;
      height: 100%;
      backface-visibility: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      border-radius: 12px;
      background: var(--card-background);
    }
    
    .flashcard-back {
      transform: rotateY(180deg);
      background: linear-gradient(135deg, var(--secondary-color), #2c5282);
      color: white;
    }
    
    .category-badge {
      position: absolute;
      top: 1rem;
      left: 1rem;
      background: var(--primary-color);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.75rem;
      text-transform: uppercase;
    }
    
    .dutch-word {
      font-size: 2rem;
      font-weight: 700;
      color: var(--secondary-color);
    }
    
    .english-word {
      font-size: 1.75rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    
    .example {
      font-size: 0.9rem;
      opacity: 0.9;
      text-align: center;
      margin-bottom: 1rem;
    }
    
    .hint {
      position: absolute;
      bottom: 1rem;
      font-size: 0.75rem;
      color: var(--text-secondary);
    }
    
    .difficulty {
      position: absolute;
      bottom: 1rem;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.75rem;
      text-transform: uppercase;
      
      &.beginner { background: var(--success-color); }
      &.intermediate { background: var(--warning-color); color: #333; }
      &.advanced { background: var(--error-color); }
    }
  `]
})
export class FlashcardsComponent implements OnInit {
  private readonly flashcardService = inject(FlashcardService);
  
  flashcards = signal<Flashcard[]>([]);
  loading = signal(true);
  flippedCards = signal<Set<string>>(new Set());
  
  categories: FlashcardCategory[] = [
    'greetings', 'numbers', 'colors', 'food', 'animals',
    'travel', 'household', 'verbs', 'adjectives', 'phrases'
  ];

  ngOnInit(): void {
    this.loadFlashcards();
  }

  loadFlashcards(category?: FlashcardCategory): void {
    this.loading.set(true);
    this.flashcardService.getAll(category, 1, 50).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.flashcards.set(response.data);
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load flashcards:', err);
        this.loading.set(false);
      }
    });
  }

  onCategoryChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const category = select.value as FlashcardCategory | '';
    this.flippedCards.set(new Set());
    this.loadFlashcards(category || undefined);
  }

  toggleCard(cardId: string): void {
    const current = new Set(this.flippedCards());
    if (current.has(cardId)) {
      current.delete(cardId);
    } else {
      current.add(cardId);
    }
    this.flippedCards.set(current);
  }
}
