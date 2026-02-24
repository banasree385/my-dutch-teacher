import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container">
      <section class="hero">
        <h1>Welcome to My Dutch Teacher! 🇳🇱</h1>
        <p class="hero-subtitle">
          Master Dutch vocabulary with interactive flashcards and fun quizzes.
          Start your journey to speaking Dutch today!
        </p>
        <div class="hero-actions">
          <a routerLink="/flashcards" class="btn btn-primary">Browse Flashcards</a>
          <a routerLink="/quiz" class="btn btn-outline">Take a Quiz</a>
        </div>
      </section>
      
      <section class="features">
        <div class="feature card">
          <span class="feature-icon">📚</span>
          <h3>Flashcards</h3>
          <p>Learn new Dutch words with English translations and example sentences.</p>
        </div>
        
        <div class="feature card">
          <span class="feature-icon">🎯</span>
          <h3>Quiz Mode</h3>
          <p>Test your knowledge with randomized quizzes and track your progress.</p>
        </div>
        
        <div class="feature card">
          <span class="feature-icon">📊</span>
          <h3>Categories</h3>
          <p>Organize learning by topics: greetings, food, travel, and more!</p>
        </div>
      </section>
      
      <section class="sample-words">
        <h2>Sample Dutch Words</h2>
        <div class="word-grid">
          <div class="word-card card">
            <span class="dutch">Hallo</span>
            <span class="english">Hello</span>
          </div>
          <div class="word-card card">
            <span class="dutch">Dank je wel</span>
            <span class="english">Thank you</span>
          </div>
          <div class="word-card card">
            <span class="dutch">Gezellig</span>
            <span class="english">Cozy / Fun</span>
          </div>
          <div class="word-card card">
            <span class="dutch">Fiets</span>
            <span class="english">Bicycle</span>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .hero {
      text-align: center;
      padding: 3rem 0;
      
      h1 {
        font-size: 2.5rem;
        margin-bottom: 1rem;
        color: var(--secondary-color);
      }
    }
    
    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
      max-width: 600px;
      margin: 0 auto 2rem;
    }
    
    .hero-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }
    
    .features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      margin-top: 3rem;
    }
    
    .feature {
      text-align: center;
      
      .feature-icon {
        font-size: 3rem;
        display: block;
        margin-bottom: 1rem;
      }
      
      h3 {
        margin-bottom: 0.5rem;
        color: var(--secondary-color);
      }
      
      p {
        color: var(--text-secondary);
      }
    }
    
    .sample-words {
      margin-top: 4rem;
      
      h2 {
        text-align: center;
        margin-bottom: 1.5rem;
        color: var(--secondary-color);
      }
    }
    
    .word-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }
    
    .word-card {
      text-align: center;
      padding: 1.5rem;
      
      .dutch {
        display: block;
        font-size: 1.5rem;
        font-weight: 600;
        color: var(--primary-color);
        margin-bottom: 0.5rem;
      }
      
      .english {
        color: var(--text-secondary);
      }
    }
  `]
})
export class HomeComponent {}
