import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatRequest, ChatResponse, Message } from '../models/message.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private http = inject(HttpClient);

  sendMessage(content: string, history: Message[]): Observable<ChatResponse> {
    const payload: ChatRequest = {
      message: content,
      history: history.map(m => ({ role: m.role, content: m.content })),
    };
    return this.http.post<ChatResponse>(`${environment.apiUrl}/chat`, payload);
  }
}
