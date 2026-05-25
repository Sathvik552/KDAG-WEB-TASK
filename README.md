# BlogSphere — Blog & Resource Explorer

A clean, modern Blog & Resource Explorer built with **React.js** for the KDAG Web Team Selection 2026.

## Features

- **Blog Listing Page** — responsive card grid with title, author, date, domain, tags, and summary
- **Live Search** — filter posts instantly by title or author name
- **Multi-Filter** — filter by domain and tags simultaneously; active filters shown as removable pills
- **Blog Detail Page** — full post content with a lightweight Markdown renderer (headings, bold, code blocks, tables, lists)
- **Dark Mode** — persisted via `localStorage`
- **Responsive Design** — mobile-friendly with collapsible filter panel
- **Scroll-to-Top button** — appears after scrolling 300px
- **"No posts found"** empty state with reset option

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| CSS Variables | Theming (light/dark) |
| Google Fonts | Lora (display) + DM Sans (body) |
| `data.json` | Blog post data source |

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css
│   ├── BlogCard.jsx / .css
│   ├── FilterPanel.jsx / .css
│   └── ScrollToTop.jsx / .css
├── pages/
│   ├── Home.jsx / .css
│   └── BlogDetail.jsx / .css
├── data/
│   └── data.json
├── App.jsx
├── App.css
├── index.js
└── index.css
```

## Setup & Running Locally

### Prerequisites
- Node.js (v16 or higher)
- npm

### Steps

```bash
# 1. Clone or extract the project
cd blog-explorer

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

### Production Build

```bash
npm run build
```

This creates an optimized build in the `build/` folder ready for deployment.

## Adding Blog Posts

Edit `src/data/data.json`. Each post must have:

```json
{
  "id": "unique-string",
  "title": "Post Title",
  "author": "Author Name",
  "date": "YYYY-MM-DD",
  "domain": "Technology",
  "tags": ["Tag1", "Tag2"],
  "summary": "Short description shown on the card.",
  "content": "Full Markdown content shown on the detail page."
}
```

## Deployment

### Vercel (Recommended)
1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select the repository → Deploy (Vercel auto-detects Create React App)

### Netlify
1. Run `npm run build`
2. Drag the `build/` folder into [app.netlify.com/drop](https://app.netlify.com/drop)

---

Built with ♥ for KDAG Web Team Selection 2026
