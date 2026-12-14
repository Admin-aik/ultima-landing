import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {animate} from 'motion';
import {
  AGE_TRACKS,
  AGE_TRACK_ORDER,
  AgeTrackId,
  NODE_ORDER,
  NodeKind,
} from './data/age-tracks.data';
import {NetworkBackdrop} from './components/network-backdrop';
import {NodePracticeDrawer} from './components/node-practice-drawer';
import {AikProgression} from './components/aik-progression';
import {DemosShowcase} from './components/demos-showcase';
import {ColegiosContactoSection} from './components/colegios-contacto';
import {ElearningSection} from './components/elearning-section';

export interface TerrorStoryTab {
  code: string;
  shortTitle: string;
  defaultDuration: string;
  videoSrc: string | null;
  posterSrc: string;
  targetTrack: AgeTrackId;
  targetNode: NodeKind;
}

const TERROR_STORIES: TerrorStoryTab[] = [
  {
    code: '01',
    shortTitle: '01 · App en demo',
    defaultDuration: '00:54',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_7.22.30_AM__1__dd3bd1a8.mp4',
    posterSrc: '/assets/aistudio/Gemini_Generated_Image_1ezei41ezei41eze_0c63ab99.jpeg',
    targetTrack: 'jovenes',
    targetNode: 'aprender',
  },
  {
    code: '02',
    shortTitle: '02 · Respaldo IT',
    defaultDuration: '00:54',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_7.22.29_AM__1__f3d53171.mp4',
    posterSrc: '/assets/aistudio/Gemini_Generated_Image_1ezei41ezei41eze_0c63ab99.jpeg',
    targetTrack: 'adultos',
    targetNode: 'aprender',
  },
  {
    code: '03',
    shortTitle: '03 · Cuento Visual',
    defaultDuration: '00:45',
    videoSrc: null,
    posterSrc: '/assets/aistudio/Gemini_Generated_Image_1ezei41ezei41eze_0c63ab99.jpeg',
    targetTrack: 'jovenes',
    targetNode: 'superar',
  },
];

@Component({
  selector: 'app-root',
  imports: [
    MatIconModule,
    NetworkBackdrop,
    NodePracticeDrawer,
    AikProgression,
    DemosShowcase,
    ColegiosContactoSection,
    ElearningSection,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly trackPanel = viewChild<ElementRef<HTMLElement>>('trackPanel');
  private readonly storyVideo = viewChild<ElementRef<HTMLVideoElement>>('storyVideo');
  private readonly trackVideo = viewChild<ElementRef<HTMLVideoElement>>('trackVideo');

  readonly ageOrder = AGE_TRACK_ORDER;
  readonly nodeOrder = NODE_ORDER;
  readonly tracksMap = AGE_TRACKS;
  readonly terrorStories = TERROR_STORIES;

  readonly selectedAge = signal<AgeTrackId>('ninos');
  readonly activeTrack = computed(() => this.tracksMap[this.selectedAge()]);

  readonly activeStoryIndex = signal<number>(0);
  readonly activeStory = computed(() => this.terrorStories[this.activeStoryIndex()]);
  readonly storyPlaying = signal<boolean>(false);
  readonly storyAudioEnabled = signal<boolean>(false);
  readonly currentTimeLabel = signal<string>('00:00');
  readonly totalTimeLabel = signal<string>('00:54');
  readonly trackVideoStarted = signal<boolean>(false);

  readonly drawerOpen = signal<boolean>(false);
  readonly drawerNodeKind = signal<NodeKind>('aprender');
  readonly inlineReadingNode = signal<NodeKind>('aprender');
  readonly inlineChosenMap = signal<Record<string, {id: string; isCorrect: boolean; feedback: string}>>({});
  readonly inlineRewardedQuestionIds = signal<string[]>([]);
  readonly activeInlineNode = computed(() => this.activeTrack().nodes[this.inlineReadingNode()]);
  readonly inlineCorrectCount = computed(() => {
    const questions = this.activeInlineNode().readingQuestions;
    const chosen = this.inlineChosenMap();
    return questions.filter((q) => chosen[q.id]?.isCorrect).length;
  });

  readonly bonusAikScore = signal<number>(0);
  readonly heroVisualError = signal<boolean>(false);
  readonly imageErrored = signal<Record<AgeTrackId, boolean>>({
    ninos: false,
    jovenes: false,
    adultos: false,
  });

  selectStory(index: number): void {
    this.activeStoryIndex.set(index);
    this.storyPlaying.set(false);
    this.currentTimeLabel.set('00:00');
    this.totalTimeLabel.set(this.terrorStories[index].defaultDuration);
    const videoEl = this.storyVideo()?.nativeElement;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  }

  toggleStoryPlay(): void {
    const story = this.activeStory();
    if (!story.videoSrc) {
      this.launchActiveStory();
      return;
    }
    const videoEl = this.storyVideo()?.nativeElement;
    if (!videoEl) {
      return;
    }
    if (videoEl.paused) {
      void videoEl.play();
      this.storyPlaying.set(true);
    } else {
      videoEl.pause();
      this.storyPlaying.set(false);
    }
  }

  toggleStoryAudio(): void {
    this.storyAudioEnabled.update((v) => !v);
    const videoEl = this.storyVideo()?.nativeElement;
    if (videoEl) {
      videoEl.muted = !this.storyAudioEnabled();
    }
  }

  resetStoryPreview(): void {
    this.currentTimeLabel.set('00:00');
    const videoEl = this.storyVideo()?.nativeElement;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
    this.storyPlaying.set(false);
  }

  onVideoTimeUpdate(): void {
    const videoEl = this.storyVideo()?.nativeElement;
    if (!videoEl) {
      return;
    }
    this.currentTimeLabel.set(this.formatSeconds(videoEl.currentTime));
  }

  onVideoLoadedMetadata(): void {
    const videoEl = this.storyVideo()?.nativeElement;
    if (videoEl && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
      this.totalTimeLabel.set(this.formatSeconds(videoEl.duration));
    }
  }

  onVideoEnded(): void {
    this.storyPlaying.set(false);
  }

  launchActiveStory(): void {
    const story = this.activeStory();
    this.openNodePractice(story.targetNode, story.targetTrack);
  }

  startTrackVideo(): void {
    this.trackVideoStarted.set(true);
    const videoEl = this.trackVideo()?.nativeElement;
    if (videoEl) {
      videoEl.muted = false;
      void videoEl.play();
    }
  }

  selectAge(age: AgeTrackId): void {
    if (this.selectedAge() === age) {
      return;
    }
    const trackVideoEl = this.trackVideo()?.nativeElement;
    if (trackVideoEl) {
      trackVideoEl.pause();
      trackVideoEl.currentTime = 0;
    }
    this.trackVideoStarted.set(false);
    this.selectedAge.set(age);
    this.animateTrackSwap();
  }

  selectInlineReadingNode(kind: NodeKind, scrollToGame = false): void {
    this.inlineReadingNode.set(kind);
    if (scrollToGame) {
      this.scrollToSection('nodos-juego-lectura');
    }
  }

  chooseInlineReadingOption(
    questionId: string,
    reward: number,
    option: {id: string; isCorrect: boolean; feedback: string},
  ): void {
    this.inlineChosenMap.update((map) => ({...map, [questionId]: option}));
    if (option.isCorrect && !this.inlineRewardedQuestionIds().includes(questionId)) {
      this.inlineRewardedQuestionIds.update((list) => [...list, questionId]);
      this.onAikEarned(reward);
    }
  }

  resetInlineReading(): void {
    const ids = this.activeInlineNode().readingQuestions.map((q) => q.id);
    this.inlineChosenMap.update((map) => {
      const next = {...map};
      for (const id of ids) {
        delete next[id];
      }
      return next;
    });
  }

  openNodePractice(kind: NodeKind, age?: AgeTrackId): void {
    if (age && this.selectedAge() !== age) {
      this.selectedAge.set(age);
    }
    this.inlineReadingNode.set(kind);
    this.drawerNodeKind.set(kind);
    this.drawerOpen.set(true);
  }

  onDemoLaunch(payload: {track: AgeTrackId; node: NodeKind}): void {
    this.openNodePractice(payload.node, payload.track);
  }

  onDrawerNodeChange(kind: NodeKind): void {
    this.drawerNodeKind.set(kind);
  }

  onDrawerClosed(): void {
    this.drawerOpen.set(false);
  }

  onAikEarned(delta: number): void {
    this.bonusAikScore.update((current) => Math.max(0, Math.min(250, current + delta)));
  }

  onImageError(age: AgeTrackId): void {
    this.imageErrored.update((state) => ({...state, [age]: true}));
  }

  scrollToSection(sectionId: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  private formatSeconds(sec: number): string {
    const whole = Math.max(0, Math.floor(sec));
    const mins = Math.floor(whole / 60);
    const rem = whole % 60;
    const mm = mins < 10 ? `0${mins}` : `${mins}`;
    const ss = rem < 10 ? `0${rem}` : `${rem}`;
    return `${mm}:${ss}`;
  }

  private animateTrackSwap(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const panel = this.trackPanel()?.nativeElement;
    if (prefersReduced || !panel) {
      return;
    }
    animate(
      panel,
      {opacity: [0.65, 1], transform: ['translateY(8px)', 'translateY(0px)']},
      {duration: 0.2, ease: 'easeOut'},
    );
  }
}
