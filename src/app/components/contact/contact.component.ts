import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_CONFIG } from '../../config/contact.config';
import { RevealDirective } from '../../shared/reveal.directive';

type Estado = 'idle' | 'enviando' | 'ok' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  private readonly FORMSPREE_ENDPOINT = CONTACT_CONFIG.formspreeEndpoint;

  readonly email = CONTACT_CONFIG.email;
  readonly github = CONTACT_CONFIG.github;
  readonly linkedin = CONTACT_CONFIG.linkedin;

  estado = signal<Estado>('idle');

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    mensaje: ['', [Validators.required, Validators.minLength(10)]],
  });

  campoInvalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.estado.set('enviando');
    this.http.post(this.FORMSPREE_ENDPOINT, this.form.getRawValue(), {
      headers: { Accept: 'application/json' },
    }).subscribe({
      next: () => { this.estado.set('ok'); this.form.reset(); },
      error: () => this.estado.set('error'),
    });
  }
}
