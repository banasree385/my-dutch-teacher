import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'flashcards',
    loadComponent: () => import('./pages/flashcards/flashcards.component').then(m => m.FlashcardsComponent),
  },
  {
    path: 'quiz',
    loadComponent: () => import('./pages/quiz/quiz.component').then(m => m.QuizComponent),
  },
  {
    path: 'conversation',
    loadComponent: () => import('./pages/conversation/conversation.component').then(m => m.ConversationComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
