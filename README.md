# FlowSphere AI - Enterprise SaaS Platform

FlowSphere AI is an advanced, AI-powered workflow and project management system tailored for high-growth startups and modern enterprises. It provides a visual landing page, a dashboard preview, real-time analytics, dynamic blogs, interactive pricing, and an accessible contact form.

## Tech Stack
- **Structure**: Semantic HTML5 with ARIA landmark attributes
- **Styling**: Vanilla CSS3 with premium CSS variables, glassmorphism design language, CSS Grid, and Flexbox layouts
- **Logic**: Vanilla ES6 JavaScript modular design (theme, charts, blog fetch, forms)
- **Charts**: Chart.js loaded securely via CDN

## Key Features
- **Premium Hero Section**: Modern enterprise navbar, glowing call-to-actions, and statistics counter.
- **Interactive Project Dashboard**: Tab-controlled metrics and live Chart.js graphs displaying task productivity and progress.
- **AI Features Spotlight**: 6 sleek CSS-animated cards detailing enterprise-grade AI modules.
- **Dynamic Pricing**: Toggle between monthly and yearly subscriptions with seamless scaling adjustments.
- **Blog Section**: Simulates network requests with loading skeleton UI states and custom error toggling.
- **Accessible Contact Form**: Real-time form validation with accessibility-friendly announcement systems (`aria-live`).
- **Smooth Theme Switcher**: Persisted light/dark mode transitions matching system theme states.

## Folder Structure
```text
flowsphere-ai/
├── index.html          # Core markup page
├── README.md           # Documentation
├── .gitignore          # Version control ignore list
└── assets/
    ├── css/
    │   └── style.css   # Main design system & component styles
    ├── js/
    │   ├── main.js      # Global page interactions (counters, toggles)
    │   ├── theme.js     # Light/Dark mode state management
    │   ├── dashboard.js # Chart.js integrations & list management
    │   ├── blog.js      # Blog dynamic loader, errors, and skeletons
    │   └── form.js      # Interactive form validation & notifications
    ├── data/
    │   └── blogs.json   # Mock JSON data structure
    └── images/
        └── hero-dashboard.png  # High fidelity product asset
```

## Running the Application
To run the project, serve the folder locally. You can use any static server, e.g.:
```bash
npx serve .
# Or use Python's server
python3 -m http.server 8000
```
Then navigate to `http://localhost:8000/flowsphere-ai/` or matching port.
# FLOWSPHERE
