import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  Flashcard, 
  CreateFlashcardDto, 
  ApiResponse, 
  FlashcardCategory 
} from '@my-dutch-teacher/shared';

@Injectable({
  providedIn: 'root'
})
export class FlashcardService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/flashcards';

  getAll(category?: FlashcardCategory, page = 1, limit = 10): Observable<ApiResponse<Flashcard[]>> {
    let url = `${this.apiUrl}?page=${page}&limit=${limit}`;
    if (category) {
      url += `&category=${category}`;
    }
    return this.http.get<ApiResponse<Flashcard[]>>(url);
  }

  getById(id: string): Observable<ApiResponse<Flashcard>> {
    return this.http.get<ApiResponse<Flashcard>>(`${this.apiUrl}/${id}`);
  }

  create(flashcard: CreateFlashcardDto): Observable<ApiResponse<Flashcard>> {
    return this.http.post<ApiResponse<Flashcard>>(this.apiUrl, flashcard);
  }

  update(id: string, flashcard: Partial<CreateFlashcardDto>): Observable<ApiResponse<Flashcard>> {
    return this.http.put<ApiResponse<Flashcard>>(`${this.apiUrl}/${id}`, flashcard);
  }

  delete(id: string): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  getRandomForQuiz(count = 5, category?: FlashcardCategory): Observable<ApiResponse<Flashcard[]>> {
    let url = `${this.apiUrl}/random/quiz?count=${count}`;
    if (category) {
      url += `&category=${category}`;
    }
    return this.http.get<ApiResponse<Flashcard[]>>(url);
  }
}
