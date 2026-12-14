import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  selector: 'app-network-backdrop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <!-- Galactic Neon Blue cosmic nebula fields -->
      <div
        class="absolute -top-48 left-[-8%] h-[620px] w-[620px] rounded-full opacity-35 blur-[150px]"
        style="background: radial-gradient(circle, #00D4FF 0%, #0055FF 42%, transparent 72%);"
      ></div>
      <div
        class="absolute top-[22%] right-[-10%] h-[580px] w-[580px] rounded-full opacity-30 blur-[150px]"
        style="background: radial-gradient(circle, #1D4ED8 0%, #00B4FF 45%, transparent 72%);"
      ></div>
      <div
        class="absolute bottom-[-16%] left-[22%] h-[600px] w-[600px] rounded-full opacity-28 blur-[160px]"
        style="background: radial-gradient(circle, #0088FF 0%, #06B6D4 40%, transparent 74%);"
      ></div>

      <!-- Galactic starfield + geometric cyber lattice -->
      <svg
        class="h-full w-full opacity-[0.26]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
      >
        <defs>
          <linearGradient id="cf-galactic-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00D4FF" stop-opacity="0.75" />
            <stop offset="100%" stop-color="#3B82F6" stop-opacity="0.25" />
          </linearGradient>
          <linearGradient id="cf-galactic-b" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#2563EB" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.75" />
          </linearGradient>
        </defs>

        <!-- Fine galactic coordinate grid -->
        <g stroke="rgba(56, 189, 248, 0.10)" stroke-width="1">
          <line x1="0" y1="180" x2="1440" y2="180" />
          <line x1="0" y1="450" x2="1440" y2="450" />
          <line x1="0" y1="720" x2="1440" y2="720" />
          <line x1="240" y1="0" x2="240" y2="900" />
          <line x1="720" y1="0" x2="720" y2="900" />
          <line x1="1200" y1="0" x2="1200" y2="900" />
        </g>

        <!-- Starfield specks -->
        <g fill="#BAE6FD">
          <circle cx="84" cy="92" r="1.1" opacity="0.65" />
          <circle cx="210" cy="310" r="1.4" opacity="0.55" />
          <circle cx="342" cy="76" r="1" opacity="0.7" />
          <circle cx="520" cy="224" r="1.5" opacity="0.45" />
          <circle cx="670" cy="118" r="1.2" opacity="0.8" />
          <circle cx="890" cy="84" r="1.1" opacity="0.5" />
          <circle cx="1015" cy="340" r="1.6" opacity="0.6" />
          <circle cx="1180" cy="122" r="1.2" opacity="0.75" />
          <circle cx="1370" cy="214" r="1.3" opacity="0.55" />
          <circle cx="145" cy="780" r="1.3" opacity="0.6" />
          <circle cx="430" cy="695" r="1.1" opacity="0.5" />
          <circle cx="615" cy="812" r="1.5" opacity="0.65" />
          <circle cx="965" cy="740" r="1.2" opacity="0.7" />
          <circle cx="1285" cy="790" r="1.4" opacity="0.55" />
        </g>

        <!-- Galactic blue node pathways -->
        <g fill="none" stroke-width="1.2">
          <path d="M120,210 L410,140 L720,260 L1080,170 L1320,290" stroke="url(#cf-galactic-a)" />
          <path d="M180,620 L490,510 L830,610 L1140,470 L1360,580" stroke="url(#cf-galactic-b)" />
          <path d="M410,140 L490,510" stroke="rgba(0,212,255,0.28)" stroke-dasharray="4 6" />
          <path d="M720,260 L830,610" stroke="rgba(56,189,248,0.28)" stroke-dasharray="4 6" />
          <path d="M1080,170 L1140,470" stroke="rgba(59,130,246,0.32)" stroke-dasharray="4 6" />
        </g>

        <!-- Luminous galactic node anchors -->
        <g>
          <circle cx="120" cy="210" r="3" fill="#00D4FF" />
          <circle cx="410" cy="140" r="3.5" fill="#38BDF8" />
          <circle cx="720" cy="260" r="3" fill="#00D4FF" />
          <circle cx="1080" cy="170" r="3.5" fill="#60A5FA" />
          <circle cx="1320" cy="290" r="3" fill="#00D4FF" />
          <circle cx="180" cy="620" r="3" fill="#38BDF8" />
          <circle cx="490" cy="510" r="3.5" fill="#00D4FF" />
          <circle cx="830" cy="610" r="3" fill="#60A5FA" />
          <circle cx="1140" cy="470" r="3.5" fill="#00D4FF" />
          <circle cx="1360" cy="580" r="3" fill="#38BDF8" />
        </g>
      </svg>
    </div>
  `,
})
export class NetworkBackdrop {}
