import { Component, inject, signal, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConversationService } from '../../services/conversation.service';
import { ConversationLevel, ChatMessage } from '@my-dutch-teacher/shared';

interface DisplayMessage {
  id: string;
  role: 'user' | 'teacher';
  content: string;
  timestamp: Date;
}

@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container conversation-container">
      <div class="conversation-header">
        <h1>🗣️ Practice Dutch Conversation</h1>
        <p class="subtitle">Chat with Meester Jan, your AI Dutch teacher</p>
        
        <div class="level-selector">
          <label for="level">Difficulty Level:</label>
          <select id="level" [(ngModel)]="selectedLevel" (change)="onLevelChange()">
            <option value="beginner">🌱 Beginner</option>
            <option value="intermediate">🌿 Intermediate</option>
            <option value="advanced">🌳 Advanced</option>
          </select>
        </div>
      </div>

      <div class="chat-container card">
        <div class="messages" #messagesContainer>
          @if (messages().length === 0) {
            <div class="welcome-message">
              <div class="teacher-avatar">👨‍🏫</div>
              <div class="welcome-bubble">
                <p><strong>Meester Jan:</strong></p>
                <p>Hallo! [Hello!] I'm your Dutch teacher. Start a conversation with me!</p>
                <p class="hint">Try saying: "Hallo, hoe gaat het?" (Hello, how are you?)</p>
              </div>
            </div>
          }
          
          @for (message of messages(); track message.id) {
            <div class="message" [class.user]="message.role === 'user'" [class.teacher]="message.role === 'teacher'">
              <div class="message-avatar">
                {{ message.role === 'user' ? '👤' : '👨‍🏫' }}
              </div>
              <div class="message-bubble">
                <p class="message-content">{{ message.content }}</p>
                <span class="message-time">{{ message.timestamp | date:'shortTime' }}</span>
              </div>
            </div>
          }
          
          @if (isLoading()) {
            <div class="message teacher">
              <div class="message-avatar">👨‍🏫</div>
              <div class="message-bubble typing">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
              </div>
            </div>
          }
        </div>

        <div class="input-container">
          <input
            type="text"
            [(ngModel)]="userInput"
            (keyup.enter)="sendMessage()"
            placeholder="Type your message in Dutch or English..."
            [disabled]="isLoading()"
            class="message-input"
          />
          <button 
            (click)="sendMessage()" 
            [disabled]="isLoading() || !userInput.trim()"
            class="btn btn-primary send-btn"
          >
            {{ isLoading() ? '...' : 'Send' }}
          </button>
        </div>
      </div>

      @if (error()) {
        <div class="error-message">
          {{ error() }}
        </div>
      }

      <div class="tips card">
        <h3>💡 Tips for practicing</h3>
        <ul>
          <li>Start with greetings: "Goedemorgen" (Good morning)</li>
          <li>Ask questions: "Wat is jouw naam?" (What is your name?)</li>
          <li>Don't worry about mistakes - Meester Jan will help you!</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .conversation-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }

    .conversation-header {
      text-align: center;
      margin-bottom: 2rem;

      h1 {
        font-size: 2rem;
        color: var(--secondary-color);
        margin-bottom: 0.5rem;
      }

      .subtitle {
        color: var(--text-secondary);
        margin-bottom: 1rem;
      }
    }

    .level-selector {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;

      label {
        font-weight: 500;
      }

      select {
        padding: 0.5rem 1rem;
        border-radius: 8px;
        border: 2px solid var(--border-color);
        font-size: 1rem;
        cursor: pointer;

        &:focus {
          outline: none;
          border-color: var(--primary-color);
        }
      }
    }

    .chat-container {
      display: flex;
      flex-direction: column;
      height: 500px;
      padding: 0;
      overflow: hidden;
    }

    .messages {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .welcome-message {
      display: flex;
      gap: 1rem;
      align-items: flex-start;

      .teacher-avatar {
        font-size: 2.5rem;
      }

      .welcome-bubble {
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 1rem;
        max-width: 80%;

        p {
          margin: 0.25rem 0;
        }

        .hint {
          font-size: 0.9rem;
          opacity: 0.9;
          margin-top: 0.75rem;
          font-style: italic;
        }
      }
    }

    .message {
      display: flex;
      gap: 0.75rem;
      align-items: flex-end;

      &.user {
        flex-direction: row-reverse;

        .message-bubble {
          background-color: var(--primary-color);
          color: white;
          border-bottom-right-radius: 4px;
        }
      }

      &.teacher {
        .message-bubble {
          background-color: #f0f0f0;
          color: var(--text-color);
          border-bottom-left-radius: 4px;
        }
      }
    }

    .message-avatar {
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .message-bubble {
      padding: 0.75rem 1rem;
      border-radius: 1rem;
      max-width: 70%;
      word-wrap: break-word;

      .message-content {
        margin: 0;
        white-space: pre-wrap;
      }

      .message-time {
        font-size: 0.75rem;
        opacity: 0.7;
        display: block;
        margin-top: 0.25rem;
      }
    }

    .typing {
      display: flex;
      gap: 4px;
      padding: 1rem 1.25rem;

      .dot {
        width: 8px;
        height: 8px;
        background-color: #666;
        border-radius: 50%;
        animation: bounce 1.4s infinite ease-in-out both;

        &:nth-child(1) { animation-delay: -0.32s; }
        &:nth-child(2) { animation-delay: -0.16s; }
      }
    }

    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1); }
    }

    .input-container {
      display: flex;
      gap: 0.75rem;
      padding: 1rem;
      border-top: 1px solid var(--border-color);
      background: #fafafa;
    }

    .message-input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 2px solid var(--border-color);
      border-radius: 24px;
      font-size: 1rem;

      &:focus {
        outline: none;
        border-color: var(--primary-color);
      }

      &:disabled {
        background-color: #eee;
      }
    }

    .send-btn {
      border-radius: 24px;
      padding: 0.75rem 1.5rem;
    }

    .error-message {
      background-color: #fee;
      color: #c00;
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
      text-align: center;
    }

    .tips {
      margin-top: 2rem;
      background: #f8f9fa;

      h3 {
        margin-top: 0;
        color: var(--secondary-color);
      }

      ul {
        margin: 0;
        padding-left: 1.25rem;

        li {
          margin: 0.5rem 0;
          color: var(--text-secondary);
        }
      }
    }
  `]
})
export class ConversationComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;

  private readonly conversationService = inject(ConversationService);

  messages = signal<DisplayMessage[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);
  userInput = '';
  selectedLevel: ConversationLevel = 'beginner';
  private conversationId: string | undefined;
  private shouldScrollToBottom = false;

  ngAfterViewChecked() {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  onLevelChange() {
    // Clear conversation when level changes
    this.messages.set([]);
    this.conversationId = undefined;
    this.error.set(null);
  }

  sendMessage() {
    const message = this.userInput.trim();
    if (!message || this.isLoading()) return;

    // Add user message to chat
    const userMessage: DisplayMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: message,
      timestamp: new Date()
    };

    this.messages.update(msgs => [...msgs, userMessage]);
    this.userInput = '';
    this.isLoading.set(true);
    this.error.set(null);
    this.shouldScrollToBottom = true;

    // Build history for context
    const history = this.messages().map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content
    }));

    this.conversationService.sendMessage({
      message,
      conversationId: this.conversationId,
      level: this.selectedLevel,
      history: history.slice(0, -1) // Exclude the message we just added
    }).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.conversationId = response.data.conversationId;
          
          const teacherMessage: DisplayMessage = {
            id: response.data.reply.id,
            role: 'teacher',
            content: response.data.reply.content,
            timestamp: new Date(response.data.reply.timestamp)
          };

          this.messages.update(msgs => [...msgs, teacherMessage]);
          this.shouldScrollToBottom = true;
        } else {
          this.error.set('Failed to get response from teacher');
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Conversation error:', err);
        this.error.set(err.error?.error || 'Failed to connect to the server. Is the API running?');
        this.isLoading.set(false);
      }
    });
  }

  private scrollToBottom() {
    try {
      const el = this.messagesContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
    } catch (err) { }
  }
}
