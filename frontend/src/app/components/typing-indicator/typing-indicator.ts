import { Component } from '@angular/core';

@Component({
  selector: 'app-typing-indicator',
  standalone: true,
  template: `
    <div class="flex items-end gap-3 animate-slide-up">
      <div class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-lg shadow-indigo-900/40">
        N
      </div>
      <div class="bg-[#14142a] border border-white/[0.07] px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
        <div class="flex gap-1.5 items-center h-4">
          <span class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce-dot" style="animation-delay: 0ms"></span>
          <span class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce-dot" style="animation-delay: 160ms"></span>
          <span class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce-dot" style="animation-delay: 320ms"></span>
        </div>
      </div>
    </div>
  `,
})
export class TypingIndicatorComponent {}
