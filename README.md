# Taylr Dev Portfolio

A personal portfolio and developer showcase built with modern web technologies.

## 🚀 Tech Stack

- **Framework:** [Nuxt 4](https://nuxt.com) (Vue 3)
- **Styling:** SCSS / Sass
- **Database:** SQLite (via `better-sqlite3`)
- **Email:** Resend
- **Security:** Nuxt Security
- **Linting:** ESLint + Prettier

## Setup

1. Clone the repository.
2. Copy the environment template and add your API key:

```bash
cp .env.example .env
```

3. Edit `.env` and add your [Resend](https://resend.com) API key (required for the contact form).

4. Install dependencies:

```bash
npm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm run preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
