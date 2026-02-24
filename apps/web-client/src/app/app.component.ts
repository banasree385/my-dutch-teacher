import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <header class="header">
        <div class="container">
          <nav class="nav">
            <a routerLink="/" class="logo">
              <span class="logo-icon">🇳🇱</span>
              <span class="logo-text">My Dutch Teacher</span>
            </a>
            <ul class="nav-links">
              <li>
                <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                  Home
                </a>
              </li>
              <li>
                <a routerLink="/flashcards" routerLinkActive="active">
                  Flashcards
                </a>
              </li>
              <li>
                <a routerLink="/quiz" routerLinkActive="active">
                  Quiz
                </a>
              </li>
              <li>
                <a routerLink="/conversation" routerLinkActive="active">
                  Conversation
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      
      <main class="main">
        <router-outlet></router-outlet>
      </main>
      
      <footer class="footer">
        <div class="container">
          <p>🇳🇱 Learn Dutch, one word at a time!</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    
    .header {
      background-color: var(--secondary-color);
      color: white;
      padding: 1rem 0;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    
    .nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    
    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: white;
      font-weight: 700;
      font-size: 1.25rem;
    }
    
    .logo-icon {
      font-size: 1.5rem;
    }
    
    .nav-links {
      display: flex;
      list-style: none;
      gap: 2rem;
      
      a {
        color: rgba(255, 255, 255, 0.8);
        text-decoration: none;
        font-weight: 500;
        padding: 0.5rem 0;
        transition: color 0.2s ease;
        
        &:hover, &.active {
          color: white;
        }
        
        &.active {
          border-bottom: 2px solid var(--primary-color);
        }
      }
    }
    
    .main {
      flex: 1;
      padding: 2rem 0;
    }
    
    .footer {
      background-color: var(--secondary-color);
      color: rgba(255, 255, 255, 0.8);
      padding: 1.5rem 0;
      text-align: center;
    }
  `]
})
export class AppComponent {
  title = 'My Dutch Teacher';
}
