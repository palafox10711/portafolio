import { Component, inject, signal, effect, ElementRef, viewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CONTACT_CONFIG } from '../../config/contact.config';

interface Mensaje {
  de: 'bot' | 'visitante';
  texto: string;
}

interface OpcionRapida {
  etiqueta: string;
  respuesta: string;
}

type FaseChat = 'bot' | 'pidiendo-contacto' | 'escribiendo-mensaje' | 'enviado';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
})
export class ChatComponent {
  private http = inject(HttpClient);

  private readonly FORMSPREE_ENDPOINT = CONTACT_CONFIG.formspreeEndpoint;

  private scrollArea = viewChild<ElementRef<HTMLElement>>('scrollArea');

  abierto = signal(false);
  fase = signal<FaseChat>('bot');
  mensajes = signal<Mensaje[]>([
    {
      de: 'bot',
      texto: '¡Hola! 👋 Soy el asistente de Erick. Puedo contarte sobre él, o si prefieres, déjale un mensaje directo y le llega a su correo.',
    },
  ]);
  escribiendo = signal(false);
  enviando = signal(false);

  contactoEmail = '';
  textoMensaje = '';

  opciones: OpcionRapida[] = [
    {
      etiqueta: '¿Qué tecnologías maneja?',
      respuesta:
        'Su fuerte es C# con ASP.NET Core y SQL Server. También maneja TypeScript/Node.js y tiene bases de Angular, Python y React. En su sección de stack marca el nivel real de cada una — sin inflar.',
    },
    {
      etiqueta: '¿Está disponible?',
      respuesta:
        `Sí — busca su primer rol como desarrollador backend junior, ${CONTACT_CONFIG.modalidad}. Está en 8º semestre en la UVM y disponible para empezar.`,
    },
    {
      etiqueta: '¿Qué proyectos tiene?',
      respuesta:
        'Su proyecto insignia es un sistema bancario que construyó dos veces: en C# + SQL Server y en TypeScript + PostgreSQL. También tiene simuladores de máquinas de estado en C#. Todo el código está en su GitHub.',
    },
    {
      etiqueta: 'Quiero dejarle un mensaje',
      respuesta: '',
    },
  ];

  constructor() {
    effect(() => {
      this.mensajes();
      this.escribiendo();
      queueMicrotask(() => this.bajarScroll());
    });
  }

  toggle(): void {
    this.abierto.update((v) => !v);
  }

  elegir(opcion: OpcionRapida): void {
    this.agregarMensaje('visitante', opcion.etiqueta);

    if (opcion.respuesta === '') {
      this.fase.set('pidiendo-contacto');
      this.responderBot('¡Perfecto! ¿A qué correo te puede responder Erick?');
      return;
    }
    this.responderBot(opcion.respuesta);
  }

  confirmarContacto(): void {
    const email = this.contactoEmail.trim();
    if (!email || !email.includes('@')) return;
    this.agregarMensaje('visitante', email);
    this.fase.set('escribiendo-mensaje');
    this.responderBot('¡Gracias! Ahora escribe tu mensaje y se lo hago llegar directo. 📨');
  }

  enviarMensajeDirecto(): void {
    const texto = this.textoMensaje.trim();
    if (!texto || this.enviando()) return;

    this.agregarMensaje('visitante', texto);
    this.enviando.set(true);

    this.http.post(this.FORMSPREE_ENDPOINT, {
      origen: 'Chat del portafolio',
      email: this.contactoEmail,
      mensaje: texto,
    }, { headers: { Accept: 'application/json' } }).subscribe({
      next: () => {
        this.enviando.set(false);
        this.fase.set('enviado');
        this.responderBot('¡Listo, tu mensaje ya está en su correo! Erick te responderá pronto. Gracias por escribir 🙌');
      },
      error: () => {
        this.enviando.set(false);
        this.responderBot('Ups, algo falló al enviar. ¿Intentas de nuevo o le escribes directo por el formulario de contacto?');
      },
    });
    this.textoMensaje = '';
  }

  reiniciar(): void {
    this.fase.set('bot');
    this.contactoEmail = '';
    this.textoMensaje = '';
    this.responderBot('¿Te ayudo con algo más?');
  }

  private agregarMensaje(de: Mensaje['de'], texto: string): void {
    this.mensajes.update((m) => [...m, { de, texto }]);
  }

  private responderBot(texto: string): void {
    this.escribiendo.set(true);
    setTimeout(() => {
      this.escribiendo.set(false);
      this.agregarMensaje('bot', texto);
    }, 650);
  }

  private bajarScroll(): void {
    const el = this.scrollArea()?.nativeElement;
    if (el) el.scrollTop = el.scrollHeight;
  }
}
