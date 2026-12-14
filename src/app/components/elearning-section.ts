import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  computed,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';

export type MicroCategory = 'todas' | 'comercio' | 'creadores' | 'seguridad';

export interface MicroLesson {
  id: string;
  code: string;
  title: string;
  durationLabel: string;
  durationSeconds: number;
  category: Exclude<MicroCategory, 'todas'>;
  categoryLabel: string;
  formatLabel: 'Video' | 'Microclase';
  summary: string;
  videoSrc: string | null;
  posterSrc: string;
  keyPoints: string[];
  quickCheckQuestion: string;
  quickCheckOptions: {label: string; correct: boolean}[];
}

const MICRO_LESSONS: MicroLesson[] = [
  {
    id: 'mc-00',
    code: '01',
    title: 'Cómo frenar la estafa del justificante falso en ventas digitales',
    durationLabel: '1 min 03 s',
    durationSeconds: 63,
    category: 'comercio',
    categoryLabel: 'Comercio & Pagos',
    formatLabel: 'Video',
    summary:
      'Si vendes plantillas, archivos o servicios digitales por chat, aprende a detectar PDFs editados y exigir la acreditación real en tu saldo disponible.',
    videoSrc: '/assets/aistudio/C_mo_Frenar_la_Estafa_del_Justificante_Falso_4cdbee34.mp4',
    posterSrc: '/src/assets/images/cifra_track_adultos_1796816793862.jpg',
    keyPoints: [
      'Desconfía de capturas o comprobantes PDF enviados por chat con prisa urgente.',
      'Un editor altera nombre e importe exactos en segundos sin mover dinero real.',
      'Abre tu banca oficial directamente y entrega solo cuando aparezca en saldo disponible.',
    ],
    quickCheckQuestion:
      'Al vender un producto digital por chat y recibir un comprobante con prisa, ¿qué debes hacer?',
    quickCheckOptions: [
      {
        label: 'Abrir tu app bancaria oficial sin enlaces y verificar saldo disponible',
        correct: true,
      },
      {
        label: 'Enviar el archivo al momento si el PDF coincide con tu nombre e importe',
        correct: false,
      },
    ],
  },
  {
    id: 'mc-01',
    code: '02',
    title: 'Productos digitales y apps sin auditoría',
    durationLabel: '54 s',
    durationSeconds: 54,
    category: 'seguridad',
    categoryLabel: 'Seguridad Digital',
    formatLabel: 'Video',
    summary:
      'En economía digital, lanzar una app hecha con IA sin revisar sesiones, código ni permisos expone datos de clientes desde el primer día.',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_7.22.30_AM__1__dd3bd1a8.mp4',
    posterSrc: '/assets/aistudio/Gemini_Generated_Image_1ezei41ezei41eze_0c63ab99.jpeg',
    keyPoints: [
      'Audita autenticación y control de accesos antes de cobrar en línea.',
      'Nunca guardes credenciales o tokens de pasarelas de pago en texto plano.',
      'Prueba concurrencia y rutas críticas antes de escalar campañas.',
    ],
    quickCheckQuestion:
      '¿Qué protege primero la continuidad de un servicio digital recién lanzado?',
    quickCheckOptions: [
      {label: 'Validar permisos de usuarios, cifrado y pruebas antes de abrir tráfico', correct: true},
      {label: 'Publicar primero y revisar errores solo si hay reclamos', correct: false},
    ],
  },
  {
    id: 'mc-02',
    code: '03',
    title: 'Respaldos en la nube y continuidad digital',
    durationLabel: '1 min 10 s',
    durationSeconds: 70,
    category: 'seguridad',
    categoryLabel: 'Seguridad Digital',
    formatLabel: 'Video',
    summary:
      'Tu tienda, base de clientes y catálogo digital dependen de respaldos comprobados. Un correo automático no basta.',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_7.22.29_AM__1__f3d53171.mp4',
    posterSrc: '/assets/aistudio/Gemini_Generated_Image_1ezei41ezei41eze_0c63ab99.jpeg',
    keyPoints: [
      'Verifica el tamaño real y la integridad de tus copias en la nube.',
      'Aplica la regla 3-2-1 para proteger catálogos, facturación y bases de clientes.',
      'Simula una restauración real cada mes para evitar backups vacíos.',
    ],
    quickCheckQuestion: '¿Cómo sabes si el respaldo de tu negocio digital funciona de verdad?',
    quickCheckOptions: [
      {label: 'Mirando únicamente el asunto del correo automático nocturno', correct: false},
      {label: 'Verificando el peso del archivo y ejecutando pruebas de restauración', correct: true},
    ],
  },
  {
    id: 'mc-03',
    code: '04',
    title: 'Pagos digitales, billeteras y cobros bimonetarios',
    durationLabel: '1 min 03 s',
    durationSeconds: 63,
    category: 'comercio',
    categoryLabel: 'Comercio & Pagos',
    formatLabel: 'Video',
    summary:
      'Cómo evitar la trampa del justificante de transferencia falso, verificar el saldo disponible en tu banco y conciliar cobros bimonetarios sin pérdidas.',
    videoSrc: '/assets/aistudio/La_trampa_del_justificante_de_transferencia_falso_cbce8a22.mp4',
    posterSrc: '/src/assets/images/cifra_track_adultos_1796816793862.jpg',
    keyPoints: [
      'Ignora capturas de pantalla: una imagen nunca equivale a dinero acreditado.',
      'Abre tú mismo la app oficial del banco sin enlaces externos y exige "saldo disponible".',
      'No entregues mercancía mientras una transferencia figure "en proceso" por riesgo de cancelación.',
    ],
    quickCheckQuestion: '¿Qué evita fraudes al cobrar productos o servicios por WhatsApp o redes?',
    quickCheckOptions: [
      {label: 'Verificar el saldo disponible dentro de la app oficial antes de entregar', correct: true},
      {label: 'Aceptar capturas de pantalla si el cliente envía un comprobante rápido', correct: false},
    ],
  },
  {
    id: 'mc-04',
    code: '05',
    title: 'Embudo digital y conversión para creadores',
    durationLabel: '1 min 45 s',
    durationSeconds: 105,
    category: 'creadores',
    categoryLabel: 'Creadores & Marketing',
    formatLabel: 'Microclase',
    summary:
      'Convierte atención en valor sostenible: pasa de publicaciones aisladas a una oferta digital clara con retención propia.',
    videoSrc: null,
    posterSrc: '/src/assets/images/cifra_track_jovenes_1796816794051.jpg',
    keyPoints: [
      'Capta contactos propios (correo o comunidad) para no depender del algoritmo.',
      'Diseña una oferta inicial de bajo riesgo para validar demanda real.',
      'Mide el costo de adquisición frente al valor promedio de cada cliente.',
    ],
    quickCheckQuestion: '¿Por qué un creador digital debe construir un canal propio de audiencia?',
    quickCheckOptions: [
      {label: 'Para proteger sus ingresos aunque cambie el algoritmo de una red social', correct: true},
      {label: 'Para publicar únicamente enlaces sin aportar valor educativo', correct: false},
    ],
  },
  {
    id: 'mc-05',
    code: '06',
    title: 'Métricas reales vs. métricas de vanidad',
    durationLabel: '1 min 20 s',
    durationSeconds: 80,
    category: 'creadores',
    categoryLabel: 'Creadores & Marketing',
    formatLabel: 'Microclase',
    summary:
      'Miles de "me gusta" no pagan costos fijos. Aprende a leer retención, tasa de clics, conversión y retorno neto.',
    videoSrc: null,
    posterSrc: '/src/assets/images/cifra_track_ninos_1796816792845.jpg',
    keyPoints: [
      'Distingue alcance superficial de intención real de compra o suscripción.',
      'Evalúa la retención de tus piezas en los primeros 15 segundos.',
      'Prioriza la rentabilidad por campaña sobre el volumen bruto de vistas.',
    ],
    quickCheckQuestion: '¿Cuál de estas es una métrica accionable de economía digital?',
    quickCheckOptions: [
      {label: 'Tasa de conversión y margen neto por cliente adquirido', correct: true},
      {label: 'Número total de impresiones sin clics ni registros', correct: false},
    ],
  },
  {
    id: 'mc-06',
    code: '07',
    title: 'Comisiones de pasarelas y margen neto digital',
    durationLabel: '2 min 00 s',
    durationSeconds: 120,
    category: 'comercio',
    categoryLabel: 'Comercio & Pagos',
    formatLabel: 'Microclase',
    summary:
      'Calcula comisiones por procesamiento, suscripciones SaaS, anuncios y devoluciones para saber cuánto ganas realmente por cada venta online.',
    videoSrc: null,
    posterSrc: '/assets/aistudio/Gemini_Generated_Image_agw3d7agw3d7agw3_dcc00301.jpeg',
    keyPoints: [
      'Descuenta comisiones de pasarela (3%–5%) y pauta antes de fijar precio.',
      'Audita tus herramientas SaaS mensuales y elimina licencias duplicadas.',
      'Reserva un fondo operativo para devoluciones y variaciones cambiarias.',
    ],
    quickCheckQuestion: 'Al vender un producto digital en $20, ¿qué determina tu ganancia real?',
    quickCheckOptions: [
      {label: 'Lo que queda tras restar comisiones, publicidad, software y reposición', correct: true},
      {label: 'El monto bruto que aparece en la notificación de venta', correct: false},
    ],
  },
];

@Component({
  selector: 'app-elearning-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="elearning" class="mx-auto w-full max-w-[1680px] px-4 pb-16 sm:px-6 md:px-8 lg:px-10 lg:pb-20 xl:px-14">
      <!-- Header & Category Filter Tabs -->
      <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl space-y-2.5">
          <p class="font-mono-tech text-xs tracking-wide text-[#00D4FF]">
            E-Learning en Economía Digital · Microclases de 1 a 2 minutos
          </p>
          <h2
            class="font-display font-extrabold tracking-tight"
            style="font-size: clamp(1.95rem, 3.6vw, 2.85rem); line-height: 1.12;"
          >
            <span class="text-white">Domina la economía digital en </span>
            <span
              class="bg-gradient-to-r from-[#00D4FF] via-[#60A5FA] to-[#EC4899] bg-clip-text text-transparent"
            >
              cápsulas de 1 a 2 minutos
            </span>
          </h2>
        </div>

        <!-- Category Filters -->
        <div
          class="glass-panel flex w-full flex-wrap items-center gap-1 rounded-xl border border-sky-400/25 p-1 lg:inline-flex lg:w-auto"
          role="tablist"
          aria-label="Filtrar microclases de economía digital"
        >
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="categoryFilter() === 'todas'"
            (click)="setCategory('todas')"
            class="rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors"
            [class.bg-[#00D4FF]]="categoryFilter() === 'todas'"
            [class.text-[#02081D]]="categoryFilter() === 'todas'"
            [class.text-[#E6F1FF]]="categoryFilter() !== 'todas'"
            [class.hover:bg-sky-400/10]="categoryFilter() !== 'todas'"
          >
            Todas ({{ totalLessons }})
          </button>
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="categoryFilter() === 'comercio'"
            (click)="setCategory('comercio')"
            class="rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors"
            [class.bg-[#00D4FF]]="categoryFilter() === 'comercio'"
            [class.text-[#02081D]]="categoryFilter() === 'comercio'"
            [class.text-[#E6F1FF]]="categoryFilter() !== 'comercio'"
            [class.hover:bg-sky-400/10]="categoryFilter() !== 'comercio'"
          >
            Comercio & Pagos
          </button>
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="categoryFilter() === 'creadores'"
            (click)="setCategory('creadores')"
            class="rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors"
            [class.bg-[#00D4FF]]="categoryFilter() === 'creadores'"
            [class.text-[#02081D]]="categoryFilter() === 'creadores'"
            [class.text-[#E6F1FF]]="categoryFilter() !== 'creadores'"
            [class.hover:bg-sky-400/10]="categoryFilter() !== 'creadores'"
          >
            Creadores & Marketing
          </button>
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="categoryFilter() === 'seguridad'"
            (click)="setCategory('seguridad')"
            class="rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors"
            [class.bg-[#00D4FF]]="categoryFilter() === 'seguridad'"
            [class.text-[#02081D]]="categoryFilter() === 'seguridad'"
            [class.text-[#E6F1FF]]="categoryFilter() !== 'seguridad'"
            [class.hover:bg-sky-400/10]="categoryFilter() !== 'seguridad'"
          >
            Seguridad Digital
          </button>
        </div>
      </div>

      <!-- Main E-Learning 2-Column Stage -->
      @let lesson = activeLesson();
      <div class="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 lg:gap-8">
        <!-- Left Column: Active Video or Interactive Microclass Player -->
        <div
          class="glass-panel galactic-frame flex flex-col justify-between rounded-2xl border border-sky-400/25 p-4 sm:p-6 md:col-span-7"
        >
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 pb-4">
              <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-xs text-sky-200/75">
                <span class="text-[#00D4FF]">Microclase {{ lesson.code }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ lesson.durationLabel }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ lesson.categoryLabel }}</span>
              </div>
              <span class="font-mono-tech text-xs text-[#00FF7F]">
                {{ completedIds().includes(lesson.id) ? 'Completada (+25 AIK)' : lesson.formatLabel }}
              </span>
            </div>

            @if (lesson.videoSrc; as videoUrl) {
              @for (srcUrl of [videoUrl]; track srcUrl) {
                <div class="relative overflow-hidden rounded-2xl border border-sky-400/25 bg-[#02081D]">
                  <video
                    #microVideo
                    [src]="srcUrl"
                    [poster]="lesson.posterSrc"
                    controls
                    playsinline
                    preload="metadata"
                    class="aspect-video max-h-[62dvh] w-full bg-black object-contain"
                  ></video>
                </div>
              }
            } @else {
              <div
                class="relative overflow-hidden rounded-2xl border border-sky-400/25 bg-[#02081D]"
              >
                <div class="relative aspect-video w-full overflow-hidden">
                  <img
                    [src]="lesson.posterSrc"
                    [alt]="lesson.title"
                    referrerpolicy="no-referrer"
                    class="h-full w-full object-cover opacity-45"
                  />
                  <div
                    class="absolute inset-0 bg-gradient-to-t from-[#02081D] via-[#02081D]/75 to-[#02081D]/45 p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div class="flex items-center justify-between gap-3">
                      <span class="font-mono-tech text-xs text-[#00D4FF]">
                        Punto {{ activeSlideIndex() + 1 }} de {{ lesson.keyPoints.length }}
                      </span>
                      <button
                        type="button"
                        (click)="toggleAutoTimer()"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-[#051238]/90 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-sky-400/20"
                      >
                        <mat-icon class="text-[15px] text-[#00D4FF]">
                          {{ slideTimerRunning() ? 'pause' : 'play_arrow' }}
                        </mat-icon>
                        <span>{{ slideTimerRunning() ? 'Pausar guía' : 'Reproducir guía' }}</span>
                      </button>
                    </div>

                    <div class="my-auto max-w-xl">
                      <p class="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                        {{ lesson.keyPoints[activeSlideIndex()] }}
                      </p>
                    </div>

                    <div class="flex items-center gap-2">
                      @for (pt of lesson.keyPoints; track pt; let sIdx = $index) {
                        <button
                          type="button"
                          (click)="selectSlide(sIdx)"
                          [attr.aria-label]="'Ir al punto ' + (sIdx + 1)"
                          class="h-2 flex-1 rounded-full transition-colors"
                          [class.bg-[#00D4FF]]="activeSlideIndex() === sIdx"
                          [class.bg-sky-400/25]="activeSlideIndex() !== sIdx"
                        ></button>
                      }
                    </div>
                  </div>
                </div>
              </div>
            }

            <div class="mt-5 space-y-3">
              <h3 class="font-display text-xl font-bold text-white sm:text-2xl">
                {{ lesson.title }}
              </h3>
              <p class="text-sm leading-relaxed text-[#E6F1FF]/85">
                {{ lesson.summary }}
              </p>

              <ul class="space-y-2 border-t border-sky-400/15 pt-3.5 text-xs text-sky-100/85">
                @for (point of lesson.keyPoints; track point) {
                  <li class="flex items-start gap-2">
                    <mat-icon class="mt-0.5 shrink-0 text-[15px] text-[#00D4FF]">
                      check_circle_outline
                    </mat-icon>
                    <span>{{ point }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>

          <div class="mt-5 rounded-xl border border-sky-400/20 bg-[#02081D]/85 p-4">
            <p class="font-mono-tech text-[11px] text-[#00FF7F]">
              Comprobación rápida · +25 AIK Score
            </p>
            <p class="mt-1 text-xs font-semibold text-white sm:text-sm">
              {{ lesson.quickCheckQuestion }}
            </p>
            <div class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              @for (opt of lesson.quickCheckOptions; track opt.label) {
                <button
                  type="button"
                  (click)="answerQuickCheck(lesson.id, opt.correct)"
                  class="rounded-xl border px-3 py-2.5 text-left text-xs text-white transition-colors"
                  [style.border-color]="
                    selectedAnswers()[lesson.id] === opt.label
                      ? opt.correct
                        ? '#00FF7F'
                        : '#FF8C00'
                      : 'rgba(56, 189, 248, 0.22)'
                  "
                  [style.background-color]="
                    selectedAnswers()[lesson.id] === opt.label
                      ? 'rgba(0, 212, 255, 0.12)'
                      : 'rgba(5, 16, 48, 0.55)'
                  "
                >
                  {{ opt.label }}
                </button>
              }
            </div>
            @if (feedbackMap()[lesson.id]; as msg) {
              <p class="mt-2.5 font-mono-tech text-xs text-[#00FF7F]">
                {{ msg }}
              </p>
            }
          </div>
        </div>

        <!-- Right Column: Playlist of 1-2 Min Microclasses -->
        <div
          class="glass-panel flex flex-col justify-between rounded-2xl border border-sky-400/20 p-4 sm:p-5 md:col-span-5"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between border-b border-sky-400/15 pb-3">
              <p class="font-mono-tech text-xs font-semibold text-white">
                Microclases de Economía Digital ({{ filteredLessons().length }})
              </p>
              <span class="font-mono-tech text-[11px] text-[#00FF7F]">
                {{ completedIds().length }} / {{ totalLessons }} completadas
              </span>
            </div>

            <div class="space-y-2.5">
              @for (item of filteredLessons(); track item.id) {
                @let isActive = activeLesson().id === item.id;
                @let isDone = completedIds().includes(item.id);
                <button
                  type="button"
                  (click)="selectLesson(item.id)"
                  class="flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all"
                  [style.border-color]="isActive ? '#00D4FF' : 'rgba(56, 189, 248, 0.16)'"
                  [style.background-color]="
                    isActive ? 'rgba(0, 212, 255, 0.12)' : 'rgba(2, 8, 29, 0.55)'
                  "
                >
                  <div class="min-w-0 space-y-1">
                    <div class="flex flex-wrap items-center gap-x-2 font-mono-tech text-[11px] text-sky-200/70">
                      <span class="text-[#00D4FF]">{{ item.code }}</span>
                      <span aria-hidden="true">·</span>
                      <span>{{ item.durationLabel }}</span>
                      <span aria-hidden="true">·</span>
                      <span>{{ item.formatLabel }}</span>
                    </div>
                    <p class="font-display text-sm font-bold text-white">{{ item.title }}</p>
                    <p class="text-xs text-sky-100/65">{{ item.categoryLabel }}</p>
                  </div>

                  <mat-icon
                    class="mt-1 shrink-0 text-[18px]"
                    [style.color]="isDone ? '#00FF7F' : isActive ? '#00D4FF' : 'rgba(186,230,253,0.45)'"
                  >
                    {{ isDone ? 'check_circle' : item.videoSrc ? 'play_circle' : 'menu_book' }}
                  </mat-icon>
                </button>
              }
            </div>
          </div>

          <div class="mt-5 border-t border-sky-400/15 pt-4">
            <p class="font-mono-tech text-[11px] leading-relaxed text-sky-200/65">
              Cápsulas de 1 a 2 minutos enfocadas en economía digital, pagos electrónicos y
              monetización segura.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ElearningSection implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly microVideo = viewChild<ElementRef<HTMLVideoElement>>('microVideo');

  readonly microAikEarned = output<number>();

  readonly totalLessons = MICRO_LESSONS.length;
  readonly categoryFilter = signal<MicroCategory>('todas');
  readonly activeLessonId = signal<string>(MICRO_LESSONS[0].id);
  readonly activeSlideIndex = signal<number>(0);
  readonly slideTimerRunning = signal<boolean>(false);
  readonly completedIds = signal<string[]>([]);
  readonly selectedAnswers = signal<Record<string, string>>({});
  readonly feedbackMap = signal<Record<string, string>>({});

  private slideInterval: ReturnType<typeof setInterval> | null = null;

  readonly filteredLessons = computed(() => {
    const cat = this.categoryFilter();
    if (cat === 'todas') {
      return MICRO_LESSONS;
    }
    return MICRO_LESSONS.filter((l) => l.category === cat);
  });

  readonly activeLesson = computed(() => {
    const current = MICRO_LESSONS.find((l) => l.id === this.activeLessonId());
    if (current) {
      return current;
    }
    return this.filteredLessons()[0] ?? MICRO_LESSONS[0];
  });

  ngOnDestroy(): void {
    this.stopTimer();
  }

  setCategory(cat: MicroCategory): void {
    this.categoryFilter.set(cat);
    const list = this.filteredLessons();
    if (list.length > 0 && !list.some((l) => l.id === this.activeLessonId())) {
      this.selectLesson(list[0].id);
    }
  }

  selectLesson(id: string): void {
    this.stopTimer();
    this.activeLessonId.set(id);
    this.activeSlideIndex.set(0);
    const videoEl = this.microVideo()?.nativeElement;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  }

  selectSlide(index: number): void {
    this.activeSlideIndex.set(index);
  }

  toggleAutoTimer(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (this.slideTimerRunning()) {
      this.stopTimer();
      return;
    }
    this.slideTimerRunning.set(true);
    this.slideInterval = setInterval(() => {
      const len = this.activeLesson().keyPoints.length;
      this.activeSlideIndex.update((i) => (i + 1) % len);
    }, 3500);
  }

  answerQuickCheck(lessonId: string, isCorrect: boolean): void {
    const lesson = MICRO_LESSONS.find((l) => l.id === lessonId);
    if (!lesson) {
      return;
    }
    const chosen = lesson.quickCheckOptions.find((o) => o.correct === isCorrect);
    if (chosen) {
      this.selectedAnswers.update((map) => ({...map, [lessonId]: chosen.label}));
    }

    if (isCorrect) {
      const alreadyDone = this.completedIds().includes(lessonId);
      if (!alreadyDone) {
        this.completedIds.update((list) => [...list, lessonId]);
        this.microAikEarned.emit(25);
      }
      this.feedbackMap.update((map) => ({
        ...map,
        [lessonId]: alreadyDone
          ? 'Concepto validado correctamente.'
          : 'Concepto validado · +25 AIK Score sumados.',
      }));
    } else {
      this.feedbackMap.update((map) => ({
        ...map,
        [lessonId]: 'Revisa los puntos clave de la microclase e inténtalo de nuevo.',
      }));
    }
  }

  private stopTimer(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
      this.slideInterval = null;
    }
    this.slideTimerRunning.set(false);
  }
}
