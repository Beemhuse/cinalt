# CINALT Resources website

A multi-page Next.js App Router site for CINALT Resources Limited, built with TypeScript and designed around CINALT's brand palette, with an industrial layout system (inspired by the Axtira template), Archivo display type and Inter Tight body text.

## Requirements

- Node.js 22.x
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Pages

- `/` Home
- `/about-us` About CINALT
- `/our-products` Products
- `/our-services` Services
- `/facilities` Facility
- `/contact-us` Contact
- `/privacy-policy` Privacy policy

Contact requests open the visitor's email application with a prefilled message to `info@cinalt.com`; this project does not include a separate form-processing service.

The production deployment uses Vercel's Node.js runtime, Node 22.x. The Vercel project currently has its existing sign-in protection enabled.
