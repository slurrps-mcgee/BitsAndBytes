<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Bits and Bytes Cafe Website - Development Guidelines

This is a modern Internet Gaming Cafe website built with Astro and Tailwind CSS.

## Project Overview

- **Framework**: Astro 6.4.7
- **Styling**: Tailwind CSS 4.3.1
- **Content**: Markdown-based (events, blog posts)
- **Theme**: Dark gaming aesthetic with purple and cyan accents

## Key Features

1. **Pages**:
   - Home page (index.astro) - Hero with CTA
   - Pricing page - Gaming plans and packages
   - Menu page - Cafe items with prices
   - Events page - List of upcoming events
   - Events detail pages - Dynamic routing with [slug].astro
   - Blog page - List of blog posts
   - Blog post pages - Dynamic routing with [slug].astro

2. **Content Structure**:
   - Events: `src/content/events/*.md`
   - Blog posts: `src/content/blog/*.md`
   - Both use frontmatter for metadata

3. **Styling**:
   - Global styles: `src/styles/global.css`
   - Tailwind configuration: `tailwind.config.js`
   - PostCSS: `postcss.config.mjs`

## Development Guidelines

### Adding Blog Posts

1. Create a new `.md` file in `src/content/blog/`
2. Use this frontmatter template:
   ```yaml
   ---
   title: "Post Title"
   author: "Author Name"
   date: "YYYY-MM-DD"
   description: "Brief description"
   ---
   ```
3. Write content using markdown syntax
4. Post automatically appears on `/blog` page with its own page at `/blog/[slug]`

### Adding Events

1. Create a new `.md` file in `src/content/events/`
2. Use this frontmatter template:
   ```yaml
   ---
   title: "Event Name"
   date: "YYYY-MM-DD"
   time: "HH:MM AM/PM - HH:MM AM/PM"
   description: "Brief description"
   image: "Emoji icon"
   prizePool: "$Amount"
   participants: "Number or description"
   ---
   ```
3. Write event details using markdown
4. Event automatically appears on `/events` page with its own detail page at `/events/[slug]`

### Modifying Pages

- **Navigation**: Edit `src/layouts/Layout.astro`
- **Colors**: Update `theme.extend.colors` in `tailwind.config.js`
- **Pricing**: Edit `src/pages/pricing.astro`
- **Menu**: Edit `src/pages/menu.astro`

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## File Naming Conventions

- Pages: PascalCase or lowercase with hyphens
- Markdown files: lowercase with hyphens (e.g., `my-event.md`)
- CSS classes: lowercase with hyphens

## CSS Class Naming

Pre-defined utility classes in `src/styles/global.css`:
- `.btn-primary` - Primary action buttons
- `.btn-secondary` - Secondary action buttons
- `.card` - Content cards
- `.section-title` - Section headings
- `.section-subtitle` - Section subheadings

## Performance Tips

- Images: Use modern formats (WebP)
- Keep markdown files clean and well-structured
- Use Astro's static site generation for optimal performance
- Leverage Tailwind's purge to minimize CSS

## Deployment

- Build: `npm run build`
- Deploy the `dist/` folder
- Recommended: Vercel, Netlify, or any static host

## Troubleshooting

- **Build errors**: Clear `node_modules` and reinstall with `npm install`
- **Cache issues**: Delete `.astro` folder and rebuild
- **Styles not applying**: Ensure Tailwind paths in config include all template files
