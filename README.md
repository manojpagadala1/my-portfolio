# Pagadala Manoj — 3D Animated Developer Portfolio

Interactive 3D developer portfolio built with **React.js**, **Vite**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, and **Tailwind CSS**.

## Project Structure

```
mipo/
├── public/
│   ├── manoj-original-photo.jpg   # Original profile photograph (preserved unmodified)
│   ├── resume.pdf                 # Resume PDF served for View / Download
│   └── projects/                  # Custom project cover artwork
├── src/
│   ├── config/
│   │   └── portfolioConfig.js     # Central place to add GitHub, LinkedIn, Drive resume, project links, EmailJS
│   ├── data/
│   │   └── portfolioData.js       # Verified resume content, education timeline, skills, projects, credentials
│   ├── components/                # 3D canvas, Navbar, TiltCard, Cursor, ScrollProgress, Footer
│   ├── sections/                  # Hero, About, Skills, Projects, GitHub, Credentials, Contact
│   └── styles/index.css           # Tailwind & custom cyber-glassmorphism theme
├── index.html
└── package.json
```

## Quick Configuration (`src/config/portfolioConfig.js`)

Before deploying, open `src/config/portfolioConfig.js` and fill in your personal URLs:
1. `githubUsername` and `githubProfileUrl` — powers the live GitHub Stats, repositories, and contribution calendar.
2. `linkedinProfileUrl` — powers the LinkedIn link in Contact & Footer.
3. `googleDriveResumeUrl` — paste your Google Drive share link so **View Resume** opens Google Drive in a new tab (`Download Resume` already downloads `/resume.pdf`).
4. `projectLinks` — paste your real GitHub repository URLs and Live Demo / Video links for each project.
5. `emailjs` or `formspreeEndpoint` — optional email delivery credentials for the Contact form.

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project folder to a GitHub repository (e.g., `pagadala-manoj-portfolio`).
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Keep the default Vite settings (`Build Command: npm run build`, `Output Directory: dist`) and click **Deploy**.
4. Set your project name to `pagadala-manoj-portfolio` so your live URL looks professional (e.g., `https://pagadala-manoj-portfolio.vercel.app`).
