import {ChangeDetectionStrategy, Component, computed, input, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AgeTrack} from '../data/age-tracks.data';

@Component({
  selector: 'app-aik-progression',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="glass-panel rounded-2xl border border-sky-400/20 p-5 sm:p-7 lg:p-10"
      aria-labelledby="aik-heading"
    >
      <div class="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:gap-10">
        <!-- Left column: Explanation & Interactive inputs -->
        <div class="space-y-6 md:col-span-7">
          <div class="space-y-2">
            <p class="font-mono-tech text-xs tracking-wide text-[#00FF7F]">
              Indicador AIK Score (0–1000) · Progresión por mérito
            </p>
            <h3 id="aik-heading" class="font-display text-2xl font-bold text-white sm:text-[28px]">
              Aprender y Superar alimentan tu AIK Score
            </h3>
            <p class="max-w-2xl text-sm leading-relaxed text-[#E6F1FF]/85 sm:text-base">
              En <strong class="font-semibold text-white">{{ track().shortLabel }}</strong>, cada
              misión teórica superada en <span class="text-[#C49BFF]">Aprender</span> y cada
              decisión prudente en <span class="text-[#FFB347]">Superar</span> suman puntaje
              verificable para desbloquear rangos y beneficios en
              <span class="text-[#00FF7F]">Desbloquear</span>.
            </p>
          </div>

          <!-- Two interactive sliders matching the 2 input nodes -->
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div class="rounded-xl border border-sky-400/20 bg-[#02081D]/70 p-4">
              <div class="flex items-center justify-between gap-2">
                <label
                  for="slider-aprender"
                  class="flex items-center gap-2 text-xs font-semibold text-white"
                >
                  <mat-icon class="text-[16px] text-[#8A2BE2]">school</mat-icon>
                  <span>Avance en Aprender</span>
                </label>
                <span class="font-mono-tech text-xs font-semibold text-[#C49BFF]">
                  {{ learnPct() }}% · {{ learnPoints() }} pts
                </span>
              </div>
              <input
                id="slider-aprender"
                type="range"
                min="0"
                max="100"
                step="5"
                [value]="learnPct()"
                (input)="onLearnInput($event)"
                class="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-sky-400/15 accent-[#8A2BE2]"
              />
              <p class="mt-2 font-mono-tech text-[11px] text-sky-200/60">
                Boss Quizzes, ciberseguridad y criterio
              </p>
            </div>

            <div class="rounded-xl border border-sky-400/20 bg-[#02081D]/70 p-4">
              <div class="flex items-center justify-between gap-2">
                <label
                  for="slider-superar"
                  class="flex items-center gap-2 text-xs font-semibold text-white"
                >
                  <mat-icon class="text-[16px] text-[#FF8C00]">tune</mat-icon>
                  <span>Avance en Superar</span>
                </label>
                <span class="font-mono-tech text-xs font-semibold text-[#FFB347]">
                  {{ overcomePct() }}% · {{ overcomePoints() }} pts
                </span>
              </div>
              <input
                id="slider-superar"
                type="range"
                min="0"
                max="100"
                step="5"
                [value]="overcomePct()"
                (input)="onOvercomeInput($event)"
                class="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-sky-400/15 accent-[#FF8C00]"
              />
              <p class="mt-2 font-mono-tech text-[11px] text-sky-200/60">
                Simulador sin capital real y gestión de riesgo
              </p>
            </div>
          </div>
        </div>

        <!-- Right column: Live AIK Score & Rank Ladder -->
        <div class="rounded-2xl border border-sky-400/25 bg-[#02081D]/85 p-5 sm:p-6 md:col-span-5">
          <div class="flex items-baseline justify-between gap-4">
            <div>
              <p class="font-mono-tech text-xs text-sky-200/65">AIK Score proyectado</p>
              <div class="mt-1 flex items-baseline gap-2">
                <span class="font-mono-tech text-4xl font-bold tracking-tight text-white">
                  {{ totalScore() }}
                </span>
                <span class="font-mono-tech text-sm text-sky-200/55">/ 1000</span>
              </div>
            </div>
            <div class="text-right">
              <p class="font-mono-tech text-xs text-sky-200/65">Rango actual</p>
              <p class="mt-1 font-display text-base font-bold text-[#00FF7F]">
                {{ activeRank().name }}
              </p>
            </div>
          </div>

          <!-- Segmented 3-node contribution bar -->
          <div class="mt-5">
            <div class="flex h-3 w-full overflow-hidden rounded-full bg-sky-400/15">
              <div
                class="h-full transition-all duration-200"
                style="background-color: #8A2BE2;"
                [style.width.%]="learnBarWidth()"
              ></div>
              <div
                class="h-full transition-all duration-200"
                style="background-color: #FF8C00;"
                [style.width.%]="overcomeBarWidth()"
              ></div>
              <div
                class="h-full transition-all duration-200"
                style="background-color: #00FF7F;"
                [style.width.%]="bonusBarWidth()"
              ></div>
            </div>
            <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-white/65">
              <span>Aprender: +{{ learnPoints() }}</span>
              <span>Superar: +{{ overcomePoints() }}</span>
              <span>Práctica: +{{ bonusScore() }}</span>
            </div>
          </div>

          <!-- Rank tiers for the active age track -->
          <div class="mt-6 space-y-2.5 border-t border-white/10 pt-4">
            @for (rank of track().ranks; track rank.name) {
              @let unlocked = totalScore() >= rank.minScore;
              <div
                class="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs transition-colors"
                [style.background-color]="
                  activeRank().name === rank.name ? 'rgba(0,255,127,0.09)' : 'transparent'
                "
              >
                <div class="flex items-center gap-2.5 min-w-0">
                  <mat-icon
                    class="text-[16px] shrink-0"
                    [style.color]="unlocked ? '#00FF7F' : 'rgba(255,255,255,0.35)'"
                  >
                    {{ unlocked ? 'verified' : 'lock' }}
                  </mat-icon>
                  <div class="min-w-0">
                    <span
                      class="font-semibold"
                      [class.text-white]="unlocked"
                      [class.text-white/50]="!unlocked"
                    >
                      {{ rank.name }}
                    </span>
                    <p class="truncate text-[11px] text-white/55">{{ rank.unlockNote }}</p>
                  </div>
                </div>
                <span class="font-mono-tech shrink-0 text-[11px] text-white/60">
                  {{ rank.minScore }}–{{ rank.maxScore }}
                </span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AikProgression {
  readonly track = input.required<AgeTrack>();
  readonly bonusScore = input<number>(0);

  readonly learnPct = signal<number>(65);
  readonly overcomePct = signal<number>(55);

  readonly learnPoints = computed(() => Math.round((this.learnPct() / 100) * 450));
  readonly overcomePoints = computed(() => Math.round((this.overcomePct() / 100) * 450));

  readonly totalScore = computed(() => {
    const raw = this.learnPoints() + this.overcomePoints() + this.bonusScore();
    return Math.min(1000, Math.max(0, raw));
  });

  readonly learnBarWidth = computed(() => Math.min(100, (this.learnPoints() / 1000) * 100));
  readonly overcomeBarWidth = computed(() => Math.min(100, (this.overcomePoints() / 1000) * 100));
  readonly bonusBarWidth = computed(() => {
    const remaining = Math.max(0, 100 - this.learnBarWidth() - this.overcomeBarWidth());
    return Math.min(remaining, (this.bonusScore() / 1000) * 100);
  });

  readonly activeRank = computed(() => {
    const score = this.totalScore();
    const ranks = this.track().ranks;
    let current = ranks[0];
    for (const rank of ranks) {
      if (score >= rank.minScore) {
        current = rank;
      }
    }
    return current;
  });

  onLearnInput(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    this.learnPct.set(Number(inputEl.value));
  }

  onOvercomeInput(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    this.overcomePct.set(Number(inputEl.value));
  }
}
