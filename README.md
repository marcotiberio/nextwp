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
│   ├── BlockProjectGrid/       # Project portfolio grid
│   ├── BlockTeam/              # Team members
│   ├── BlockServices/          # Services listing
│   ├── BlockTestimonials/      # Client testimonials
│   ├── BlockContactInfo/       # Contact details + optional form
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
├── wordpress/                  # WordPress configuration
│   └── mu-plugins/
│       └── nextwp-acf-fields.php  # ACF field group auto-registration
```

## Getting Started

### Prerequisites

- **Node.js** 18.17+ (LTS recommended)
- **Local by Flywheel** — for local WordPress development

### WordPress Setup with Local by Flywheel

1. **Download and install [Local](https://localwp.com/)**

2. **Create a new site** in Local:
   - Click the **+** button to create a new site
   - Site name: `nextwp` (this gives you `nextwp.local` as the domain)
   - Choose **Preferred** environment (or customize: PHP 8.2+, MySQL 8, nginx)
   - Set your WordPress admin credentials

3. **Install required plugins** — In your WordPress admin (`nextwp.local/wp-admin`):

   | Plugin | Source | Required |
   | --- | --- | --- |
   | ACF Pro | [advancedcustomfields.com](https://www.advancedcustomfields.com/) | Yes |
   | WPGraphQL | WP plugin directory (search "WPGraphQL") | Yes |
   | WPGraphQL for ACF | [acf.wpgraphql.com](https://acf.wpgraphql.com/) | Yes |
   | Gravity Forms | [gravityforms.com](https://www.gravityforms.com/) | Optional (for forms) |

4. **Install the ACF field configuration** — Copy the mu-plugin to auto-register all field groups:

   ```bash
   # Find your Local site's path (right-click site in Local → "Open Site Shell")
   cp wordpress/mu-plugins/nextwp-acf-fields.php /path/to/nextwp/app/public/wp-content/mu-plugins/
   ```

   On macOS, the typical Local path is:
   ```
   ~/Local Sites/nextwp/app/public/wp-content/mu-plugins/
   ```

   On Windows:
   ```
   C:\Users\<you>\Local Sites\nextwp\app\public\wp-content\mu-plugins\
   ```

   This automatically creates all ACF Flexible Content layouts — no manual field setup needed.

5. **Configure WPGraphQL for ACF** — In WordPress admin:
   - Go to **GraphQL → Settings**
   - Ensure "Enable GraphQL" is checked
   - Go to **ACF → Field Groups** and verify that "Flexible Content" appears with "Show in GraphQL" enabled

6. **Create navigation menus**:
   - Go to **Appearance → Menus**
   - Create a menu called "Primary" and assign it to the **PRIMARY** location
   - Create a menu called "Footer" and assign it to the **FOOTER** location

7. **Set your homepage**:
   - Create a page (e.g., "Home") and build it using the Flexible Content fields
   - Go to **Settings → Reading** → set "Your homepage displays" to **A static page** → select your Home page

### Next.js Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   For a Local by Flywheel site named "nextwp", your `.env.local` should be:

   ```
   NEXT_PUBLIC_WP_URL=http://nextwp.local
   NEXT_PUBLIC_WP_HOSTNAME=nextwp.local
   WP_GRAPHQL_URL=http://nextwp.local/graphql
   ```

3. **Start the dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

## Components

### Core Components

| ACF Layout Name    | Component          | Description                        |
| ------------------ | ------------------ | ---------------------------------- |
| `heroImage`        | `HeroImage`        | Full-bleed hero with image overlay |
| `blockWysiwyg`     | `BlockWysiwyg`     | Rich text content                  |
| `blockImageText`   | `BlockImageText`   | Image + text (left/right layout)   |
| `blockAccordion`   | `BlockAccordion`   | Expandable FAQ/content sections    |
| `blockButtons`     | `BlockButtons`     | CTA button group                   |
| `blockSpacer`      | `BlockSpacer`      | Vertical spacing utility           |
| `blockVideoHeader` | `BlockVideoHeader` | Video hero with autoplay           |

### Portfolio Components

| ACF Layout Name     | Component           | Description                           |
| ------------------- | ------------------- | ------------------------------------- |
| `blockProjectGrid`  | `BlockProjectGrid`  | Project showcase grid (2 or 3 cols)   |
| `blockTeam`         | `BlockTeam`         | Team members with photos and bios     |
| `blockServices`     | `BlockServices`     | Services listing with icons           |
| `blockTestimonials` | `BlockTestimonials` | Client testimonial cards              |
| `blockContactInfo`  | `BlockContactInfo`  | Contact details + optional GF form    |

### Navigation & Utility

| Component         | Description                                    |
| ----------------- | ---------------------------------------------- |
| `NavigationMain`  | Fixed header with responsive mobile menu       |
| `NavigationFooter`| Footer with nav links and copyright            |
| `CookieConsent`   | GDPR-compliant cookie consent banner           |
| `FormContact`     | Renders Gravity Forms fields as React inputs   |

## Adding New Components

1. Create a new directory in `components/` (e.g., `components/BlockGallery/`)
2. Add an `index.tsx` with your component
3. Add the TypeScript interface to `lib/wordpress/types.ts`
4. Add the GraphQL fragment to `lib/wordpress/queries/pages.ts`
5. Register it in `components/FlexibleContent/index.tsx`:

   ```tsx
   import { BlockGallery } from "@/components/BlockGallery";

   const COMPONENT_MAP: Record<string, React.ComponentType<any>> = {
     // ...existing
     page_Flexiblecontent_Components_BlockGallery: BlockGallery,
   };
   ```

6. Add the ACF layout — either manually in WP admin or by adding to `wordpress/mu-plugins/nextwp-acf-fields.php`

## Gravity Forms Integration

Forms stay in WordPress. The architecture:

1. **Server-side**: GF form config is fetched from the WP REST API
2. **Client-side**: Fields render as React components (`FormContact`)
3. **Submission**: Posts through Next.js API route (`/api/forms/submit`) → WP REST API
4. **Credentials**: GF consumer key/secret stay server-side (never exposed to browser)

To enable: add `GF_CONSUMER_KEY` and `GF_CONSUMER_SECRET` to `.env.local` (generate them in WP admin → Forms → Settings → REST API).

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
