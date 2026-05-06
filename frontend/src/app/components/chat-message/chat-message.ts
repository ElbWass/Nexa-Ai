import { Component, Input } from '@angular/core';
import { Message } from '../../models/message.model';

@Component({
  selector: 'app-chat-message',
  standalone: true,
  template: `
    @if (message.role === 'assistant') {
      <div class="flex items-end gap-3 animate-slide-up">
        <div class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-lg shadow-indigo-900/40">
          N
        </div>
        <div class="max-w-[75%] bg-[#14142a] border border-white/[0.07] text-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm text-sm leading-relaxed whitespace-pre-wrap shadow-sm">
          {{ message.content }}
        </div>
      </div>
    } @else {
      <div class="flex items-end gap-3 justify-end animate-slide-up">
        <div class="max-w-[75%] bg-gradient-to-br from-indigo-600 to-violet-600 text-white px-4 py-3 rounded-2xl rounded-br-sm text-sm leading-relaxed whitespace-pre-wrap shadow-lg shadow-indigo-900/30">
          {{ message.content }}
        </div>
        <div class="w-8 h-8 rounded-full bg-[#2a2a42] border border-white/10 flex items-center justify-center text-gray-300 text-xs font-bold flex-shrink-0">
          U
        </div>
      </div>
    }
  `,
})
export class ChatMessageComponent {
  @Input() message!: Message;
}
