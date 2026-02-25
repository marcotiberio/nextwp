# Next WP Boilerplate

A headless WordPress boilerplate built with **Next.js 15**, **React 19**, and **TypeScript**. Uses the WordPress GraphQL API for content and keeps a modular, component-based architecture inspired by the Flynt boilerplate.

## Tech Stack

- **Next.js 15** — App Router, Server Components, ISR
- **React 19** — with TypeScript
- **Tailwind CSS 3.4** — utility-first styling with custom design tokens
- **WPGraphQL** — content fetching via GraphQL
- **Gravity Forms** — form handling through WP REST API
- **GSAP** — animation library
- **Turbopack** — fast dev server

## Project Structure

```
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (header, footer, cookies)
│   ├── page.tsx                # Homepage (WP front page)
│   ├── globals.css             # Tailwind + design tokens
│   ├── [slug]/page.tsx         # Dynamic WP pages
│   ├── blog/page.tsx           # Blog archive
│   ├── blog/[slug]/page.tsx    # Single post
│   └── api/forms/submit/       # Gravity Forms proxy endpoint
├── components/                 # React components
│   ├── FlexibleContent/        # ACF Flexible Content → component mapper
│   ├── NavigationMain/         # Header navigation
│   ├── NavigationFooter/       # Footer navigation
│   ├── HeroImage/              # Full-bleed hero
│   ├── BlockWysiwyg/           # WYSIWYG content
│   ├── BlockImageText/         # Image + text section
│   ├── BlockAccordion/         # Expandable sections
│   ├── BlockButtons/           # CTA buttons
│   ├── BlockSpacer/            # Vertical spacing
│   ├── BlockVideoHeader/       # Video hero
│   ├── CookieConsent/          # GDPR cookie banner
│   └── FormContact/            # Gravity Forms renderer
├── hooks/                      # Custom React hooks
│   ├── useGravityForm.ts       # Form submission state
│   └── useCookieConsent.ts     # Cookie consent state
├── lib/                        # Utilities & data fetching
│   ├── wordpress/
│   │   ├── client.ts           # GraphQL client
│   │   ├── types.ts            # TypeScript interfaces
│   │   └── queries/            # GraphQL queries (pages, posts, menus, forms)
│   └── cookies/
│       └── consent.ts          # Cookie consent utilities
```

## Getting Started

### Prerequisites

- **Node.js** 18.17+ (LTS recommended)
- A **WordPress** instance with these plugins:
  - [WPGraphQL](https://www.wpgraphql.com/)
  - [WPGraphQL for ACF](https://www.wpgraphql.com/acf) — exposes ACF Flexible Content fields
  - [Gravity Forms](https://www.gravityforms.com/) — with REST API v2 enabled (optional, for forms)

### Setup

1. **Clone the repo**

   ```bash
   git clone <your-repo-url>
   cd next-wp-boilerplate
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your WordPress URL and credentials:

   ```
   NEXT_PUBLIC_WP_URL=https://your-wordpress-site.com
   NEXT_PUBLIC_WP_HOSTNAME=your-wordpress-site.com
   WP_GRAPHQL_URL=https://your-wordpress-site.com/graphql
   GF_CONSUMER_KEY=your_key
   GF_CONSUMER_SECRET=your_secret
   ```

4. **Start the dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

## WordPress Setup

### ACF Flexible Content

The boilerplate uses ACF Flexible Content for page building. Create a field group called `flexibleContent` on your pages with layouts matching the component names:

| ACF Layout Name   | Component            |
| ----------------- | -------------------- |
| `heroImage`       | `HeroImage`          |
| `blockWysiwyg`    | `BlockWysiwyg`       |
| `blockImageText`  | `BlockImageText`     |
| `blockAccordion`  | `BlockAccordion`     |
| `blockButtons`    | `BlockButtons`       |
| `blockSpacer`     | `BlockSpacer`        |
| `blockVideoHeader`| `BlockVideoHeader`   |

### Navigation Menus

Create two menus in WordPress and assign them to these locations:

- **PRIMARY** — header navigation
- **FOOTER** — footer navigation

### Gravity Forms

Forms are fetched server-side from the GF REST API and rendered as React components. Submissions go through a Next.js API route (`/api/forms/submit`) which proxies to WordPress, keeping your GF credentials server-side.

## Adding New Components

1. Create a new directory in `components/` (e.g., `components/BlockGallery/`)
2. Add an `index.tsx` with your component
3. Register it in `components/FlexibleContent/index.tsx`:

   ```tsx
   import { BlockGallery } from "@/components/BlockGallery";

   const componentMap: Record<string, React.ComponentType<any>> = {
     // ...existing components
     blockGallery: BlockGallery,
   };
   ```

4. Add the matching ACF layout in WordPress

## Design Tokens

Colors, spacing, breakpoints, and border radii are configured in `tailwind.config.ts`. Update these per project:

```ts
colors: {
  blue: "#3d6bff",
  blueDark: "#1545de",
  orange: "#fd4e04",
  beige: "#fef7ca",
}
```

Custom spacing scale: `min` (5px), `xs` (15px), `sm` (30px), `md` (50px), `lg` (75px), `xl` (100px), `xxl` (120px), `max` (160px).

Breakpoints: `mobile` (640px), `tablet` (780px), `desktop` (1180px).

## Fonts

The boilerplate uses a system font stack by default (`Inter, Arial, sans-serif` via Tailwind). To use a custom font:

1. Add your `.woff2` file to `public/fonts/`
2. Use `next/font/local` in `app/layout.tsx`:

   ```tsx
   import localFont from "next/font/local";

   const myFont = localFont({
     src: "../public/fonts/YourFont.woff2",
     variable: "--font-custom",
   });
   ```

3. Update `fontFamily.sans` in `tailwind.config.ts`

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start dev server with Turbopack    |
| `npm run build`   | Production build                   |
| `npm start`       | Start production server            |
| `npm run lint`    | Run ESLint                         |

## License

MIT
