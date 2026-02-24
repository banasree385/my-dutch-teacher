import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  ApiResponse, 
  SendMessageResponse, 
  ConversationLevel,
  ChatMessage 
} from '@my-dutch-teacher/shared';

export interface SendMessageRequest {
  message: string;
  conversationId?: string;
  level?: ConversationLevel;
  history?: { role: string; content: string }[];
}

@Injectable({
  providedIn: 'root'
})
export class ConversationService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/conversation';

  sendMessage(request: SendMessageRequest): Observable<ApiResponse<SendMessageResponse>> {
    return this.http.post<ApiResponse<SendMessageResponse>>(`${this.apiUrl}/message`, request);
  }
}
