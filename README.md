# Bits and Bytes Cafe - Internet Gaming Cafe Website

A modern, fast, and responsive website for an Internet Gaming Cafe built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## 🚀 Features

- **Home Page**: Eye-catching hero section with call-to-action buttons
- **Pricing Page**: Multiple gaming plans and special packages
- **Menu Page**: Complete cafe menu with beverages, snacks, and main dishes
- **Events Page**: Display upcoming gaming events from markdown files
- **Individual Event Pages**: Dynamic event detail pages with full information
- **Blog**: Write and publish gaming articles with dynamic routing
- **Individual Blog Posts**: Full-featured blog post pages with related articles
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Theme**: Modern gaming aesthetic with purple and cyan accents
- **Performance**: Built with Astro for optimal performance

## 📁 Project Structure

```text
/
├── src/
│   ├── content/
│   │   ├── blog/              # Blog posts in markdown
│   │   └── events/            # Events in markdown
│   ├── layouts/
│   │   └── Layout.astro       # Main layout component
│   ├── pages/
│   │   ├── index.astro        # Home page
│   │   ├── pricing.astro      # Pricing page
│   │   ├── menu.astro         # Menu page
│   │   ├── events/
            ├── index.astro    # Events listing
│   │   │   └── [slug].astro   # Event detail page (dynamic)
│   │   ├── blog/
│   │   │   ├── index.astro    # Blog listing
│   │   │   └── [slug].astro   # Blog post page (dynamic)
│   └── styles/
│       └── global.css         # Global styles with Tailwind
├── public/                    # Static assets
├── astro.config.mjs          # Astro configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── package.json
```

## 🧞 Commands

All commands are run from the root of the project:

| Command                | Action                                      |
| :--------------------- | :------------------------------------------ |
| `npm install`          | Install dependencies                       |
| `npm run dev`          | Start local dev server at `localhost:4321` |
| `npm run build`        | Build your production site to `./dist/`    |
| `npm run preview`      | Preview your build locally                 |

## 📝 Adding Content

### Add a New Blog Post

Create a new file in `src/content/blog/` with the `.md` extension:

```markdown
---
title: "Your Blog Title"
author: "Author Name"
date: "2024-06-21"
description: "Brief description of the post"
---

## Your Content Here

Write your blog post using markdown syntax.
```

### Add a New Event

Create a new file in `src/content/events/` with the `.md` extension:

```markdown
---
title: "Event Name"
date: "2024-06-28"
time: "7:00 PM - 11:00 PM"
description: "Event description"
image: "🎮"
prizePool: "$500"
participants: "32 teams"
---

## Event Details

Write your event details using markdown syntax.
```

## 🎨 Customization

### Update Site Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: '#1f2937',
  secondary: '#7c3aed',    // Purple
  accent: '#06b6d4',       // Cyan
}
```

### Update Navigation

Edit the `src/layouts/Layout.astro` file to modify the navigation menu and footer.

### Update Pricing Plans

Edit the pricing content in `src/pages/pricing.astro` to add or modify pricing tiers.

## 🚀 Deployment

### Vercel

1. Push your repository to GitHub
2. Connect your GitHub repo to Vercel
3. Vercel will automatically detect Astro and deploy

### Netlify

1. Push your repository to GitHub
2. Connect your GitHub repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Static Hosting

Build the project and deploy the `dist/` folder to any static hosting service:

```bash
npm run build
# Deploy the dist/ folder
```

## 📚 Learn More

- [Astro Documentation](https://docs.astro.build)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Astro Integrations](https://astro.build/integrations/)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

Built with ❤️ by your gaming community
