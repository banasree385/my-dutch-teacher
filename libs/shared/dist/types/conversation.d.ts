export interface ChatMessage {
    id: string;
    role: 'user' | 'teacher';
    content: string;
    translation?: string;
    correction?: string;
    timestamp: Date;
}
export interface Conversation {
    id: string;
    messages: ChatMessage[];
    level: ConversationLevel;
    topic?: string;
    createdAt: Date;
}
export type ConversationLevel = 'beginner' | 'intermediate' | 'advanced';
export interface SendMessageRequest {
    conversationId?: string;
    message: string;
    level?: ConversationLevel;
    history?: {
        role: string;
        content: string;
    }[];
}
export interface SendMessageResponse {
    conversationId: string;
    reply: ChatMessage;
}
export type AIProvider = 'ollama' | 'groq' | 'azure';
//# sourceMappingURL=conversation.d.ts.map