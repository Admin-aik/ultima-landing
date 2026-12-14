import {ChangeDetectionStrategy, Component, computed, input, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  AgeTrack,
  NODE_ORDER,
  NodeKind,
  ReadingOption,
} from '../data/age-tracks.data';

@Component({
  selector: 'app-node-practice-drawer',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closePanel()',
  },
  template: `
    @if (isOpen()) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-4 lg:p-6 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="'Juego de comprensión lectora: ' + activeNode().title"
        (click)="onBackdropClick($event)"
        (keydown.escape)="closePanel()"
      >
        <div
          class="glass-panel-elevated galactic-frame relative max-h-[94dvh] w-full max-w-[1400px] overflow-y-auto rounded-2xl sm:rounded-3xl border border-sky-400/30 p-4 shadow-2xl sm:p-6 lg:p-8"
        >
          <!-- Header row -->
          <div class="flex items-start justify-between gap-4 border-b border-sky-400/20 pb-4">
            <div>
              <p class="font-mono-tech text-xs tracking-wide text-[#00D4FF]">
                {{ track().shortLabel }} · {{ activeNode().nodeLabel }} · Comprensión Lectora
              </p>
              <h3 class="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                {{ activeNode().title }}
              </h3>
            </div>
            <button
              type="button"
              (click)="closePanel()"
              aria-label="Cerrar juego de comprensión lectora"
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-[#E6F1FF] transition-colors hover:bg-sky-400/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]"
            >
              <mat-icon class="text-[20px]">close</mat-icon>
            </button>
          </div>

          <!-- Node switcher inside dialog -->
          <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap gap-2" role="tablist" aria-label="Nodos del tramo">
              @for (kind of nodeOrder; track kind) {
                @let node = track().nodes[kind];
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="selectedNodeKind() === kind"
                  (click)="selectNode(kind)"
                  class="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors"
                  [style.border-color]="
                    selectedNodeKind() === kind ? node.accentHex : 'rgba(56,189,248,0.22)'
                  "
                  [style.background-color]="
                    selectedNodeKind() === kind ? 'rgba(0,212,255,0.12)' : 'transparent'
                  "
                  [style.color]="selectedNodeKind() === kind ? '#FFFFFF' : '#BAE6FD'"
                >
                  <mat-icon class="text-[15px]" [style.color]="node.accentHex">{{
                    node.icon
                  }}</mat-icon>
                  <span>{{ node.nodeLabel }}</span>
                </button>
              }
            </div>

            <span class="font-mono-tech text-xs text-[#00FF7F]">
              Aciertos: {{ correctCount() }} / {{ activeNode().readingQuestions.length }}
            </span>
          </div>

          <!-- 2-Column Reading Comprehension Layout: Texto Base + Preguntas sobre el texto -->
          <div class="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <!-- Left: Texto Base -->
            <article
              class="rounded-2xl border border-sky-400/20 bg-[#02081D]/90 p-5 md:col-span-6"
            >
              <div class="flex items-center gap-2 font-mono-tech text-xs text-[#00D4FF]">
                <mat-icon class="text-[16px]">menu_book</mat-icon>
                <span>Lectura base</span>
              </div>
              <h4 class="mt-2 font-display text-base font-bold text-white">
                {{ activeNode().readingTitle }}
              </h4>
              <div class="mt-3 space-y-3 text-sm leading-relaxed text-[#E6F1FF]/90">
                @for (paragraph of activeNode().readingBaseText; track paragraph) {
                  <p>{{ paragraph }}</p>
                }
              </div>
            </article>

            <!-- Right: Questions over the Base Text -->
            <div class="space-y-4 md:col-span-6">
              @for (q of activeNode().readingQuestions; track q.id; let qIdx = $index) {
                @let chosen = chosenMap()[q.id];
                <div class="rounded-2xl border border-sky-400/20 bg-[#051238]/65 p-4">
                  <div class="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                    <span class="text-[#00D4FF]">
                      Pregunta {{ qIdx + 1 }} · {{ q.levelLabel }}
                    </span>
                    <span class="text-[#00FF7F]">+{{ q.aikReward }} AIK</span>
                  </div>
                  <p class="mt-1.5 text-sm font-semibold text-white">{{ q.prompt }}</p>

                  <div class="mt-3 space-y-2">
                    @for (opt of q.options; track opt.id) {
                      @let isSelected = chosen?.id === opt.id;
                      <button
                        type="button"
                        (click)="chooseOption(q.id, q.aikReward, opt)"
                        class="flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors"
                        [style.border-color]="
                          isSelected
                            ? opt.isCorrect
                              ? '#00FF7F'
                              : '#FF8C00'
                            : 'rgba(56,189,248,0.2)'
                        "
                        [style.background-color]="
                          isSelected ? 'rgba(0,212,255,0.12)' : 'rgba(2,8,29,0.65)'
                        "
                      >
                        <span class="font-medium text-white">{{ opt.label }}</span>
                        @if (isSelected) {
                          <mat-icon
                            class="shrink-0 text-[16px]"
                            [style.color]="opt.isCorrect ? '#00FF7F' : '#FF8C00'"
                          >
                            {{ opt.isCorrect ? 'check_circle' : 'error' }}
                          </mat-icon>
                        }
                      </button>
                    }
                  </div>

                  @if (chosen) {
                    <p
                      class="mt-2.5 text-xs leading-relaxed"
                      [style.color]="chosen.isCorrect ? '#00FF7F' : '#FFB347'"
                    >
                      {{ chosen.feedback }}
                    </p>
                  }
                </div>
              }
            </div>
          </div>

          <!-- Footer actions -->
          <div
            class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sky-400/20 pt-4"
          >
            <span class="font-mono-tech text-xs text-sky-200/65">
              Comprensión lectora aplicada · Sin dinero ni riesgo real
            </span>
            <div class="flex flex-wrap items-center gap-3">
              <button
                type="button"
                (click)="resetAnswers()"
                class="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/25 px-4 py-2 text-xs font-medium text-[#E6F1FF] whitespace-nowrap transition-colors hover:bg-sky-400/15"
              >
                <mat-icon class="text-[16px]">refresh</mat-icon>
                <span>Reiniciar lectura</span>
              </button>
              <a
                [href]="activeNode().directGameUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 rounded-xl bg-[#00FF7F] px-4 py-2 text-xs font-bold text-[#02081D] whitespace-nowrap transition-opacity hover:opacity-95"
              >
                <span>Abrir {{ activeNode().directGameTitle }}</span>
                <mat-icon class="text-[16px]">open_in_new</mat-icon>
              </a>
              <button
                type="button"
                (click)="closePanel()"
                class="inline-flex items-center gap-1.5 rounded-xl bg-[#00D4FF] px-5 py-2 text-xs font-bold text-[#02081D] whitespace-nowrap transition-colors hover:bg-sky-300"
              >
                <mat-icon class="text-[16px]">done</mat-icon>
                <span>Volver a los nodos</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class NodePracticeDrawer {
  readonly isOpen = input.required<boolean>();
  readonly track = input.required<AgeTrack>();
  readonly selectedNodeKind = input.required<NodeKind>();

  readonly closed = output<void>();
  readonly nodeKindChanged = output<NodeKind>();
  readonly aikEarned = output<number>();

  readonly nodeOrder = NODE_ORDER;
  readonly chosenMap = signal<Record<string, ReadingOption>>({});
  readonly rewardedQuestionIds = signal<string[]>([]);

  readonly activeNode = computed(() => this.track().nodes[this.selectedNodeKind()]);

  readonly correctCount = computed(() => {
    const questions = this.activeNode().readingQuestions;
    const map = this.chosenMap();
    return questions.filter((q) => map[q.id]?.isCorrect).length;
  });

  selectNode(kind: NodeKind): void {
    this.nodeKindChanged.emit(kind);
  }

  chooseOption(questionId: string, reward: number, option: ReadingOption): void {
    this.chosenMap.update((map) => ({...map, [questionId]: option}));
    if (option.isCorrect && !this.rewardedQuestionIds().includes(questionId)) {
      this.rewardedQuestionIds.update((list) => [...list, questionId]);
      this.aikEarned.emit(reward);
    }
  }

  resetAnswers(): void {
    this.chosenMap.set({});
  }

  closePanel(): void {
    if (!this.isOpen()) {
      return;
    }
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closePanel();
    }
  }
}
