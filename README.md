# Boilerplate and Starter for React.js 18+, Tailwind CSS 3.4, and TypeScript.

🚀 Boilerplate and Starter for React.js, Tailwind CSS, and TypeScript ⚡️ Prioritizing developer experience first: React.js, TypeScript, ESLint, Prettier, Vite, VSCode, Tailwind CSS, Error Monitoring, Monitoring as Code, and more. Ready for React.js 18+.

Clone this project and use it to create your own React.js project. You can check out the live demo at React.js Boilerplate, which includes a working system.

## Tech Stack

**BASE**:

1. Vite
2. React
3. React Router
4. Redux
5. TailwindCSS
6. React Query
7. js-cookie
8. lodash.debounce
9. dayjs
10. class-variance-authority
11. tailwind-merge
12. axios
13. tanstack/react-query
14. tanstack/react-table
15. antd

**Additional**:

- AF:

1. jwt-decode
2. @microsoft/signalr
3. @ant-design/icons
4. chartjs-plugin-annotation
5. chartjs-plugin-datalabels

- HINO

1. @microsoft/signalr
2. @bipboys/react-countdown
3. mqtt, mqtt-react
4. react-timer-hook
5. use-scan-detection

- Landing Page:

1. Graphql
2. i18next
3. sitemap
4. sonner
5. swiper
6. vite-plugin-pages
7. react-intersection-observer
8. react-router-sitemap
9. react-share-kit,

## Install

This project uses [node](http://nodejs.org) and [npm](https://npmjs.com). Go check them out if you don't have them locally installed.

Run the following command on your local environment:

```sh
$ git clone https://gitlab.com/frontend-eid/react/boilerplate-react-eid.git
```

```sh
$ cd boilerplate-react-eid
```

```sh
$ npm install
```

For your information, all dependencies are updated every month.

Then, you can run the project locally in development mode with live reload by executing:

```sh
$ npm run dev
```

## Scripts

- npm run dev
- npm run build
- npm run preview

## Project Structure

```sh
src/
    ├── assets/         // Stores static assets
    │   ├── fonts/      // Stores font files
    │   └── icons/      // Stores icon files
    ├── core/           // Stores core elements of the application
    │   ├── constants/  // Global constants used throughout the application
    │   ├── hooks/      // Custom hooks used in various parts of the application
    │   ├── models/     // Models or data types used in the application
    │   ├── router/     // Application routing configuration
    │   ├── store/      // State management configuration or Redux store
    │   ├── style/      // Global styles or theme of the application
    │   ├── utils/      // Utility functions that assist common processes in the application
    │   └── variants/   // Variations of components or different UI elements
    ├── modules/        // Groups application features or modules
    └── shared/         // Elements shared across various modules
```

## Struktur ENV File

Sebelum menjalankan aplikasi pastikan membuat file environment variable mengikuti contoh pada file .env.example. Berikut spesifikai file env pada project ini

- `.env.development` → Digunakan saat mode development
- `.env.production` → Digunakan saat mode production
- `.env.example` → Contoh template untuk konfigurasi ENV

Bila ada kebutuhan lain dalam proses build yang memerlukan env yang berbeda, dapat membuat file baru mengikuti format seperti ini:

- `.env.{mode}` → Digunakan saat mode production yang lebih spesifik, contoh untuk mode production.ani1 -> .env.production.ani1

Untuk mem-build aplikasi menggunakan mode spesifik, dapat menambahkan script pada file package.json. Contoh untuk mode production.ani1 ( pastikan mode sesuai dengan nama file env )

```sh
 "build:ani1": "npm run build --mode production.ani1"
```

## License

© Electrindo Inti Dinamika
