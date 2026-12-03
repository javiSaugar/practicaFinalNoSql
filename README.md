# Portal de empleo con Firebase · Práctica final NoSQL

Aplicación web con autenticación y base de datos NoSQL en **Firebase**: los usuarios crean su cuenta, inician sesión y envían su CV a ofertas guardadas en **Cloud Firestore**.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

## Funcionalidades

- **Autenticación (Firebase Auth):** registro e inicio de sesión con email y contraseña, e inicio de sesión con proveedor externo (popup).
- **Sesión:** control de acceso con `onAuthStateChanged`.
- **Firestore:** colecciones `ofertas` y `candidatos`; lectura de ofertas y alta de candidaturas desde un formulario de CV.

## Estructura

```
LoginAuthJava/
├── index.html · login.html · crearUser.html · formularioCv.html
├── src/   login.js, crearUsu.js, menu.js, style.css
└── package.json
```

## Ejecutarlo en local

Requisitos: Node.js 18+.

```bash
cd LoginAuthJava
npm install
npm run dev
```

> La configuración de Firebase está en los archivos de `src/`. Para usar tu propio proyecto, sustitúyela por la de tu consola de Firebase y revisa las reglas de seguridad de Firestore.

## Autor

**Javier Saugar** · [LinkedIn](https://www.linkedin.com/in/javiersaugar12/) · [GitHub](https://github.com/javiSaugar)
