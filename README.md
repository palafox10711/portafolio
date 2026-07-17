# Portafolio — Erick Maldonado Palafox

Portafolio personal en **Angular 19** con chat estilo Messenger integrado.
Diseño oscuro profesional, stack honesto con niveles, y dos vías de contacto
(formulario + chat), ambas gratis vía Formspree.

## Correr en local
```bash
npm install
npm start          # http://localhost:4200
```

## PASO OBLIGATORIO: activar los mensajes (5 minutos, gratis)

1. Crea una cuenta gratis en https://formspree.io
2. Crea un formulario → copia tu endpoint (ej. `https://formspree.io/f/abcd1234`)
3. Pégalo en `src/app/config/contact.config.ts` (campo `formspreeEndpoint`).
4. En el mismo archivo pon tu correo real en `email`.

Con eso, tanto el formulario como el chat te mandan los mensajes al correo.
Solo tú los ves. El plan gratis de Formspree da 50 envíos/mes — suficiente.

## El chat

- Burbuja flotante estilo Messenger (abajo a la derecha).
- Bot con respuestas predefinidas sobre ti (edítalas en `chat.component.ts`,
  arreglo `opciones`).
- Si el visitante quiere dejarte mensaje: pide su correo, luego el mensaje,
  y lo envía a tu email vía Formspree.
- 100% código tuyo — puedes explicarlo en entrevista.

## Tus proyectos

Edita `src/app/data/proyectos.ts`. Cada proyecto tiene `descripcion` (qué es)
y `aprendizaje` (qué aprendiste — lo que más le importa a un reclutador junior).

## Desplegar gratis

Vercel o Netlify: conecta tu repo de GitHub.
- Build command: `ng build`
- Output directory: `dist/portafolio/browser`
