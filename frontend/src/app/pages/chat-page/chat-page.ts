import {
  Component,
  signal,
  inject,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../services/chat.service';
import { Message } from '../../models/message.model';
import { ChatMessageComponent } from '../../components/chat-message/chat-message';
import { TypingIndicatorComponent } from '../../components/typing-indicator/typing-indicator';

interface QuickPrompt {
  icon: string;
  label: string;
  text: string;
}

@Component({
  selector: 'app-chat-page',
  standalone: true,
  imports: [FormsModule, ChatMessageComponent, TypingIndicatorComponent],
  templateUrl: './chat-page.html',
})
export class ChatPageComponent {
  private chatService = inject(ChatService);

  messages = signal<Message[]>([]);
  inputText = '';
  isLoading = signal(false);
  errorMessage = signal('');

  @ViewChild('messagesContainer') private messagesContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('inputEl') private inputEl!: ElementRef<HTMLTextAreaElement>;

  readonly quickPrompts: QuickPrompt[] = [
    {
      icon: '✉️',
      label: 'Onboarding email',
      text: 'Generate a professional onboarding email for a new software developer joining our team next Monday.',
    },
    {
      icon: '📋',
      label: 'Meeting summary',
      text: 'Summarize the following meeting notes into a structured summary with key decisions and action items:',
    },
    {
      icon: '🗓️',
      label: 'Leave request',
      text: 'Write a professional leave request email for 3 days of sick leave starting tomorrow.',
    },
    {
      icon: '💡',
      label: 'Explain concept',
      text: 'Explain the concept of REST APIs in simple terms for a non-technical project manager.',
    },
  ];

  usePrompt(text: string): void {
    this.inputText = text;
    this.inputEl?.nativeElement?.focus();
  }

  clearChat(): void {
    this.messages.set([]);
    this.errorMessage.set('');
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  sendMessage(): void {
    const text = this.inputText.trim();
    if (!text || this.isLoading()) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    this.messages.update(msgs => [...msgs, userMessage]);
    this.inputText = '';
    this.errorMessage.set('');
    this.isLoading.set(true);
    this.scrollToBottom();

    this.chatService.sendMessage(text, this.messages()).subscribe({
      next: res => {
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: res.message,
          timestamp: new Date(),
        };
        this.messages.update(msgs => [...msgs, assistantMessage]);
        this.isLoading.set(false);
        this.scrollToBottom();
      },
      error: () => {
        this.errorMessage.set('Failed to connect to Nexa AI. Make sure the backend is running.');
        this.isLoading.set(false);
      },
    });
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const el = this.messagesContainer?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }, 50);
  }
}
