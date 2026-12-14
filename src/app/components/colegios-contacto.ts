import {ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-colegios-contacto',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Section 04: Colegios y Patrocinadores -->
    <section id="colegios" class="mx-auto w-full max-w-[1680px] px-4 pb-16 sm:px-6 md:px-8 lg:px-10 lg:pb-20 xl:px-14">
      <div class="max-w-2xl space-y-3">
        <p class="font-mono-tech text-xs tracking-wide text-[#00D4FF]">
          04 · Colegios y Patrocinadores
        </p>
        <h2
          class="font-display font-extrabold tracking-tight"
          style="font-size: clamp(1.95rem, 3.6vw, 2.85rem); line-height: 1.12;"
        >
          <span class="block text-white">Infraestructura medible para</span>
          <span
            class="block bg-gradient-to-r from-[#00D4FF] via-[#60A5FA] to-[#EC4899] bg-clip-text text-transparent"
          >
            aulas y marcas con propósito
          </span>
        </h2>
        <p class="text-sm leading-relaxed text-[#E6F1FF]/80 sm:text-base">
          Conecta el aprendizaje de cada estudiante con retos grupales guiados por mentores y
          recompensas financiadas por mérito real.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        <!-- Card 1: Colegios y Mentores -->
        <article
          class="glass-panel flex flex-col justify-between rounded-2xl border border-sky-400/20 p-6 sm:p-8"
        >
          <div>
            <div class="flex items-center justify-between gap-4">
              <p class="font-mono-tech text-xs text-sky-200/70">Para Instituciones Educativas</p>
              <mat-icon class="text-[20px] text-[#00D4FF]">school</mat-icon>
            </div>

            <h3 class="mt-3 font-display text-2xl font-bold text-white">Colegios y Mentores</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-[#E6F1FF]/80">
              Supervisa el progreso real de secciones completas sin carga operativa extra,
              identificando fortalezas financieras y riesgos digitales a tiempo.
            </p>

            <ul class="mt-6 space-y-3 border-t border-sky-400/15 pt-5 text-sm text-[#E6F1FF]/85">
              <li class="flex items-start gap-2.5">
                <mat-icon class="mt-0.5 shrink-0 text-[18px] text-[#00D4FF]">check</mat-icon>
                <span>Seguimiento de progreso por aula, cohorte y evolución del AIK Score</span>
              </li>
              <li class="flex items-start gap-2.5">
                <mat-icon class="mt-0.5 shrink-0 text-[18px] text-[#00D4FF]">check</mat-icon>
                <span>Retos grupales semanales sobre ahorro, phishing e higiene digital</span>
              </li>
              <li class="flex items-start gap-2.5">
                <mat-icon class="mt-0.5 shrink-0 text-[18px] text-[#00D4FF]">check</mat-icon>
                <span>Reportes claros para coordinación académica y comités de padres</span>
              </li>
            </ul>
          </div>

          <div class="mt-8 border-t border-sky-400/15 pt-6">
            <button
              type="button"
              (click)="selectRoleAndScroll('Director / Docente de Colegio')"
              class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#3B82F6] to-[#EC4899] px-5 py-3 text-xs font-bold text-white whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5"
            >
              <span>Solicitar piloto para colegio</span>
              <mat-icon class="text-[16px]">arrow_forward</mat-icon>
            </button>
          </div>
        </article>

        <!-- Card 2: Patrocinadores -->
        <article
          class="glass-panel flex flex-col justify-between rounded-2xl border border-sky-400/20 p-6 sm:p-8"
        >
          <div>
            <div class="flex items-center justify-between gap-4">
              <p class="font-mono-tech text-xs text-sky-200/70">Para Banca, Fintech y RSE</p>
              <mat-icon class="text-[20px] text-[#EC4899]">workspace_premium</mat-icon>
            </div>

            <h3 class="mt-3 font-display text-2xl font-bold text-white">Patrocinadores</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-[#E6F1FF]/80">
              Financia misiones educativas y habilita recompensas reales en la Bóveda vinculadas
              exclusivamente al mérito verificable y al aprendizaje comprobado.
            </p>

            <ul class="mt-6 space-y-3 border-t border-sky-400/15 pt-5 text-sm text-[#E6F1FF]/85">
              <li class="flex items-start gap-2.5">
                <mat-icon class="mt-0.5 shrink-0 text-[18px] text-[#EC4899]">check</mat-icon>
                <span>Recompensas desbloqueadas únicamente por mérito y AIK Score validado</span>
              </li>
              <li class="flex items-start gap-2.5">
                <mat-icon class="mt-0.5 shrink-0 text-[18px] text-[#EC4899]">check</mat-icon>
                <span>Validación segura sin exponer datos sensibles de estudiantes</span>
              </li>
              <li class="flex items-start gap-2.5">
                <mat-icon class="mt-0.5 shrink-0 text-[18px] text-[#EC4899]">check</mat-icon>
                <span>Métricas auditables de impacto ESG, horas activas y prevención</span>
              </li>
            </ul>
          </div>

          <div class="mt-8 border-t border-sky-400/15 pt-6">
            <button
              type="button"
              (click)="selectRoleAndScroll('Representante RSE / Patrocinador')"
              class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#3B82F6] to-[#EC4899] px-5 py-3 text-xs font-bold text-white whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5"
            >
              <span>Patrocinar recompensas por mérito</span>
              <mat-icon class="text-[16px]">arrow_forward</mat-icon>
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- Section: Contacto Directo WhatsApp -->
    <section id="contacto" class="mx-auto w-full max-w-[1680px] px-4 pb-20 sm:px-6 md:px-8 lg:px-10 lg:pb-24 xl:px-14">
      <div
        class="glass-panel galactic-frame rounded-3xl border border-sky-400/25 p-5 sm:p-8 lg:p-10"
      >
        <div class="grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-10">
          <!-- Left Column: Institutional Details & WhatsApp -->
          <div class="space-y-6 md:col-span-5">
            <div class="space-y-3">
              <p class="flex items-center gap-2 font-mono-tech text-xs tracking-wide text-[#00D4FF]">
                <mat-icon class="text-[15px]">chat_bubble_outline</mat-icon>
                <span>Atención Directa · WhatsApp</span>
              </p>
              <h2
                class="font-display text-3xl font-extrabold bg-gradient-to-r from-[#00D4FF] via-[#60A5FA] to-[#EC4899] bg-clip-text text-transparent sm:text-4xl"
              >
                Contacto
              </h2>
              <p class="text-sm leading-relaxed text-[#E6F1FF]/80">
                Atención directa para Directores de Planteles, Comités de Padres, Representantes de
                RSE y Fundaciones de Impacto Educativo.
              </p>
            </div>

            <div class="space-y-4 pt-2 text-xs text-sky-100/80">
              <div class="flex items-center gap-3">
                <span
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10"
                >
                  <mat-icon class="text-[18px] text-[#00D4FF]">badge</mat-icon>
                </span>
                <span>
                  Desarrollado por <strong class="text-white">AIK SOLUCIONES ESTRATEGICAS, C.A.</strong>
                  RIF: J-50807601-0
                </span>
              </div>

              <div class="flex items-center gap-3">
                <span
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10"
                >
                  <mat-icon class="text-[18px] text-[#00D4FF]">location_on</mat-icon>
                </span>
                <span>Caracas, Venezuela · Cobertura Nacional</span>
              </div>

              <div class="flex items-center gap-3">
                <span
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10"
                >
                  <mat-icon class="text-[18px] text-[#00FF7F]">lock</mat-icon>
                </span>
                <span>Resguardo Estricto de Datos Estudiantiles (LOPNNA Compliant)</span>
              </div>
            </div>

            <div class="space-y-3">
              <a
                href="https://wa.me/584265425290"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-between gap-4 rounded-2xl border border-sky-400/25 bg-[#02081D]/80 px-5 py-4 transition-colors hover:border-[#00D4FF]/60 hover:bg-sky-400/10"
              >
                <div class="flex items-center gap-3">
                  <span
                    class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#00D4FF] to-[#EC4899]"
                  >
                    <mat-icon class="text-[20px] text-white">chat</mat-icon>
                  </span>
                  <div>
                    <p class="font-mono-tech text-[11px] text-sky-200/70">
                      Contáctanos · WhatsApp Oficial
                    </p>
                    <p class="font-mono-tech text-sm font-bold text-white">+58 426-5425290</p>
                  </div>
                </div>
                <mat-icon class="text-[18px] text-[#00D4FF]">arrow_forward</mat-icon>
              </a>

              <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href="https://aiksoluciones.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center justify-between gap-3 rounded-2xl border border-sky-400/25 bg-[#02081D]/80 px-4 py-3.5 transition-colors hover:border-[#00D4FF]/60 hover:bg-sky-400/10"
                >
                  <div class="flex min-w-0 items-center gap-2.5">
                    <span
                      class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10"
                    >
                      <mat-icon class="text-[18px] text-[#00D4FF]">language</mat-icon>
                    </span>
                    <div class="min-w-0">
                      <p class="font-mono-tech text-[10px] text-sky-200/70">Sitio Web · AIK</p>
                      <p class="truncate font-mono-tech text-xs font-bold text-white">
                        aiksoluciones.com
                      </p>
                    </div>
                  </div>
                  <mat-icon class="shrink-0 text-[16px] text-[#00D4FF]">open_in_new</mat-icon>
                </a>

                <a
                  href="https://akuri.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center justify-between gap-3 rounded-2xl border border-sky-400/25 bg-[#02081D]/80 px-4 py-3.5 transition-colors hover:border-[#EC4899]/60 hover:bg-sky-400/10"
                >
                  <div class="flex min-w-0 items-center gap-2.5">
                    <span
                      class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#EC4899]/30 bg-[#EC4899]/10"
                    >
                      <mat-icon class="text-[18px] text-[#EC4899]">public</mat-icon>
                    </span>
                    <div class="min-w-0">
                      <p class="font-mono-tech text-[10px] text-sky-200/70">Plataforma · Akuri</p>
                      <p class="truncate font-mono-tech text-xs font-bold text-white">akuri.io</p>
                    </div>
                  </div>
                  <mat-icon class="shrink-0 text-[16px] text-[#EC4899]">open_in_new</mat-icon>
                </a>
              </div>
            </div>
          </div>

          <!-- Right Column: Contact Form -->
          <div class="rounded-2xl border border-sky-400/20 bg-[#02081D]/85 p-5 sm:p-6 md:col-span-7">
            @if (submitted()) {
              <div class="space-y-4 py-8 text-center">
                <span
                  class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#00FF7F]/40 bg-[#00FF7F]/10"
                >
                  <mat-icon class="text-[24px] text-[#00FF7F]">check_circle</mat-icon>
                </span>
                <h3 class="font-display text-xl font-bold text-white">
                  Solicitud lista para WhatsApp
                </h3>
                <p class="mx-auto max-w-md text-sm leading-relaxed text-sky-100/80">
                  Preparamos los datos de <strong class="text-white">{{ lastInstitution() }}</strong>
                  ({{ lastRole() }}). Puedes abrir el chat directo para enviarla ahora.
                </p>
                <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    [href]="whatsappHref()"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#EC4899] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <mat-icon class="text-[16px]">send</mat-icon>
                    <span>Abrir WhatsApp (+58 426-5425290)</span>
                  </a>
                  <button
                    type="button"
                    (click)="resetForm()"
                    class="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-400/15"
                  >
                    <mat-icon class="text-[16px]">refresh</mat-icon>
                    <span>Nueva consulta</span>
                  </button>
                </div>
              </div>
            } @else {
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-4" novalidate>
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label for="contact-name" class="block text-xs font-semibold text-sky-100">
                      Nombre y Apellido *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      formControlName="fullName"
                      placeholder="Ej. Dra. María Rodríguez"
                      class="mt-1.5 w-full rounded-xl border border-sky-400/25 bg-[#07153D]/70 px-4 py-2.5 text-sm text-white placeholder:text-sky-200/40 focus:border-[#00D4FF] focus:outline-none"
                    />
                    @if (contactForm.controls.fullName.touched && contactForm.controls.fullName.invalid) {
                      <p class="mt-1 text-xs text-[#FF8C00]">Ingresa tu nombre y apellido.</p>
                    }
                  </div>

                  <div>
                    <label for="contact-role" class="block text-xs font-semibold text-sky-100">
                      Rol o Cargo *
                    </label>
                    <select
                      id="contact-role"
                      formControlName="role"
                      class="mt-1.5 w-full rounded-xl border border-sky-400/25 bg-[#07153D] px-4 py-2.5 text-sm text-white focus:border-[#00D4FF] focus:outline-none"
                    >
                      <option value="Director / Docente de Colegio">
                        Director / Docente de Colegio
                      </option>
                      <option value="Comité de Padres / Familia">
                        Comité de Padres / Familia
                      </option>
                      <option value="Representante RSE / Patrocinador">
                        Representante RSE / Patrocinador
                      </option>
                    </select>
                  </div>
                </div>

                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label for="contact-inst" class="block text-xs font-semibold text-sky-100">
                      Institución Educativa *
                    </label>
                    <input
                      id="contact-inst"
                      type="text"
                      formControlName="institution"
                      placeholder="Ej. U.E. Colegio San José"
                      class="mt-1.5 w-full rounded-xl border border-sky-400/25 bg-[#07153D]/70 px-4 py-2.5 text-sm text-white placeholder:text-sky-200/40 focus:border-[#00D4FF] focus:outline-none"
                    />
                    @if (contactForm.controls.institution.touched && contactForm.controls.institution.invalid) {
                      <p class="mt-1 text-xs text-[#FF8C00]">Ingresa el nombre de la institución.</p>
                    }
                  </div>

                  <div>
                    <label for="contact-email" class="block text-xs font-semibold text-sky-100">
                      Correo Electrónico *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      formControlName="email"
                      placeholder="contacto@colegio.edu.ve"
                      class="mt-1.5 w-full rounded-xl border border-sky-400/25 bg-[#07153D]/70 px-4 py-2.5 text-sm text-white placeholder:text-sky-200/40 focus:border-[#00D4FF] focus:outline-none"
                    />
                    @if (contactForm.controls.email.touched && contactForm.controls.email.invalid) {
                      <p class="mt-1 text-xs text-[#FF8C00]">Ingresa un correo válido.</p>
                    }
                  </div>
                </div>

                <div>
                  <label for="contact-msg" class="block text-xs font-semibold text-sky-100">
                    Mensaje o Requerimiento Específico
                  </label>
                  <textarea
                    id="contact-msg"
                    rows="3"
                    formControlName="message"
                    placeholder="Escribe aquí los detalles del plantel o plan de apadrinamiento de tu interés..."
                    class="mt-1.5 w-full rounded-xl border border-sky-400/25 bg-[#07153D]/70 px-4 py-2.5 text-sm text-white placeholder:text-sky-200/40 focus:border-[#00D4FF] focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  class="inline-flex w-full flex-wrap items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#3B82F6] to-[#EC4899] px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]"
                >
                  <mat-icon class="shrink-0 text-[16px]">send</mat-icon>
                  <span>Enviar Solicitud por WhatsApp (+58 426-5425290)</span>
                </button>

                <div class="pt-1 text-center">
                  <a
                    href="https://wa.me/584265425290"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-xs text-[#00D4FF] underline underline-offset-4 hover:text-sky-300"
                  >
                    <mat-icon class="text-[14px]">chat</mat-icon>
                    <span>O escribe directamente por WhatsApp: +58 426-5425290</span>
                  </a>
                </div>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ColegiosContactoSection {
  private readonly platformId = inject(PLATFORM_ID);

  readonly submitted = signal<boolean>(false);
  readonly lastInstitution = signal<string>('');
  readonly lastRole = signal<string>('');
  readonly whatsappHref = signal<string>('https://wa.me/584265425290');

  readonly contactForm = new FormGroup({
    fullName: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    role: new FormControl<string>('Director / Docente de Colegio', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    institution: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    email: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    message: new FormControl<string>('', {nonNullable: true}),
  });

  selectRoleAndScroll(roleValue: string): void {
    this.contactForm.patchValue({role: roleValue});
    this.submitted.set(false);
    if (isPlatformBrowser(this.platformId)) {
      const el = document.getElementById('contacto');
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    const raw = this.contactForm.getRawValue();
    this.lastInstitution.set(raw.institution);
    this.lastRole.set(raw.role);
    const text = `Hola CifraFlow, soy ${raw.fullName} (${raw.role}) de ${raw.institution}. Correo: ${raw.email}. ${raw.message}`.trim();
    this.whatsappHref.set(`https://wa.me/584265425290?text=${encodeURIComponent(text)}`);
    this.submitted.set(true);
  }

  resetForm(): void {
    this.contactForm.reset({
      fullName: '',
      role: 'Director / Docente de Colegio',
      institution: '',
      email: '',
      message: '',
    });
    this.submitted.set(false);
  }
}
